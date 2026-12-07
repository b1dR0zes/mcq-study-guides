/* 4.5 Dry fruits. Source: Fruits slides 49 (indehiscent table), 50 (Nut or Not), 51–56 (examples; 54 oak), 57 (dehiscent table), 58–66 (examples; 62 okra), 67 ("In botany…"). */
import { ICON } from '../../../../lib/figures-bot.mjs';

export default {
  slug: 'dry-fruits',
  number: '4.5',
  title: 'Dry fruits',
  pages: [49, 67],
  intro: { html: 'Dry fruits split two ways. <b>Indehiscent</b> fruits stay closed: achene, samara, nut, caryopsis. <b>Dehiscent</b> fruits split open: legume, follicle, capsule.', page: [49, 57] },
  quick: [
    {
      type: 'figureGrid',
      id: 'indehiscent-icons',
      title: 'Indehiscent (stay closed)',
      page: 49,
      big: true,
      cols: 4,
      items: [
        { svg: ICON.dAchene, label: 'Achene', value: 'Seed attached at one point' },
        { svg: ICON.dSamara, label: 'Samara', value: 'Winged achene' },
        { svg: ICON.dNut, label: 'Nut', value: 'Hard, woody pericarp' },
        { svg: ICON.dCaryopsis, label: 'Caryopsis', value: 'Seed coat fused to pericarp' }
      ],
      caption: 'Simplified drawings.'
    },
    {
      type: 'table',
      id: 'indeh-tbl',
      title: 'Indehiscent dry fruits',
      page: 49,
      columns: [{ label: 'Type' }, { label: 'Key features', recall: true }, { label: 'Examples', recall: true }],
      rows: [
        ['Achene', 'Small, one-seeded; seed attached to the pericarp at one point', 'Sunflower, strawberry'],
        ['Samara', 'Winged achene; dispersed by wind', 'Narra'],
        ['Nut', 'Hard, woody pericarp', 'Chestnut, acorn, hazelnut'],
        ['Caryopsis', 'Small, one-seeded; seed coat fused with the pericarp', 'Wheat, rice, corn']
      ]
    },
    {
      type: 'table',
      id: 'nut-or-not',
      title: 'Nut or not: drupe vs true nut',
      page: 50,
      columns: [{ label: 'Feature' }, { label: 'Drupe', recall: true }, { label: 'True nut', recall: true }],
      rows: [
        ['Fruit wall', '3 layers', '1 fused hard layer'],
        ['Shell', 'Endocarp', 'Whole pericarp'],
        ['Covering', 'Pulp or hull', 'None, or a cupule'],
        ['Seed', 'Loose', 'Held tight'],
        ['Examples', 'Peach, cherry, olive, coconut, walnut, almond, pistachio', 'Acorn, hazelnut, chestnut, beechnut']
      ]
    },
    {
      type: 'figureGrid',
      id: 'dehiscent-icons',
      title: 'Dehiscent (split open)',
      page: 57,
      big: true,
      items: [
        { svg: ICON.dLegume, label: 'Legume', value: '1 carpel, splits on 2 sutures' },
        { svg: ICON.dFollicle, label: 'Follicle', value: '1 carpel, splits on 1 suture' },
        { svg: ICON.dCapsule, label: 'Capsule', value: '2+ fused carpels; pores, slits or teeth' }
      ],
      caption: 'Simplified drawings.'
    },
    {
      type: 'table',
      id: 'deh-tbl',
      title: 'Dehiscent dry fruits',
      page: 57,
      columns: [{ label: 'Type' }, { label: 'Carpels and splitting', recall: true }, { label: 'Examples', recall: true }],
      rows: [
        ['Legume', 'One carpel; splits along two sutures', 'Pea, bean, tamarind, ipil-ipil'],
        ['Follicle', 'One carpel; splits along one suture', 'Calachuchi, star anise'],
        ['Capsule', 'Two or more fused carpels; opens by pores, slits or teeth (loculicidal, septicidal, circumscissile)', 'Cotton, okra']
      ]
    },
    {
      type: 'photos',
      id: 'dry-photos',
      title: 'Recognize them',
      page: [51, 66],
      items: [
        { src: 'bot/fr-narra.jpg', name: 'Narra', note: 'Samara' },
        { src: 'bot/fr-ipil.jpg', name: 'Ipil-ipil', note: 'Legume' },
        { src: 'bot/fr-staranise.jpg', name: 'Star anise', note: 'Follicle' },
        { src: 'bot/fr-peony.jpg', name: 'Peony', note: 'Dehiscent example' },
        { src: 'bot/fr-okra.jpg', name: 'Okra', note: 'Capsule (loculicidal)' },
        { src: 'bot/fr-mahogany.jpg', name: 'Mahogany', note: 'Dehiscent example' },
        { src: 'bot/fr-castor.jpg', name: 'Castor', note: 'Dehiscent example' }
      ],
      caption: 'Photos from the slides.'
    },
    {
      type: 'hook',
      items: ['<b>De</b>hiscent = <b>de</b>-tach, it opens. <b>In</b>dehiscent stays <b>in</b> one piece.', 'Legume = <b>2</b> seams (like a pea pod opening both sides); follicle = <b>1</b> seam.']
    },
    {
      type: 'booknote',
      html: 'Okra is listed as <b>monocarpous</b> on the ovary table (Fruits slide 10, Flower slide 6), but as a <b>capsule</b> (fused carpels) on slides 57 and 62–63. The slides disagree; for fruit type, use capsule.',
      page: [57, 62]
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Walnut and almond are <b>drupes</b>; acorn, hazelnut and chestnut are <b>true nuts</b>.', page: 50 },
        { html: 'Achene: seed attached at <b>one point</b>. Caryopsis: seed coat <b>fused</b> with the pericarp.', page: 49 },
        { html: 'Okra splits along the locules: <b>loculicidal</b>.', page: 62 }
      ]
    }
  ],
  full: [
    {
      id: 'indehiscent',
      title: 'Indehiscent fruits',
      page: [49, 56],
      groups: [
        ['Table', [['Achene: seed attached at one point; sunflower, strawberry. Samara: winged achene, wind; narra. Nut: hard woody pericarp; chestnut, acorn, hazelnut. Caryopsis: seed coat fused with the pericarp; wheat, rice, corn.', 49]]],
        ['Nut or not', [['Drupe: 3-layer wall, shell is the endocarp, covered by pulp or hull, seed loose; peach, cherry, olive, coconut, walnut, almond, pistachio. True nut: 1 fused hard layer, shell is the whole pericarp, no covering or a cupule, seed held tight; acorn, hazelnut, chestnut, beechnut.', 50]]],
        ['Examples', [['Example slides.', [51, 53]], ['Oak (Quercus brantii): fruit, cupule, fruit without cupule, seed coat (testa), pericarp (fruit wall), cotyledons.', 54], ['Example slides.', [55, 56]]]]
      ]
    },
    {
      id: 'dehiscent',
      title: 'Dehiscent fruits',
      page: [57, 66],
      groups: [
        ['Table', [['Legume: one carpel, splits along two sutures; pea, bean, tamarind, ipil-ipil. Follicle: one carpel, one suture; calachuchi, star anise. Capsule: two or more fused carpels; opens by pores, slits or teeth (loculicidal, septicidal, circumscissile); cotton, okra.', 57]]],
        ['Examples', [['Ipil-ipil, calachuchi, star anise, peony.', [58, 61]], ['Okra capsule: seed, septa, locule; dehisces along the locules (loculicidal).', [62, 63]], ['Mahogany, banaba, castor.', [64, 66]]]]
      ]
    },
    {
      id: 'botany',
      title: 'In botany…',
      page: 67,
      groups: [['Closing slide', [['Fragaria ananassa (strawberry) and Solanum melongena (eggplant).', 67]]]]
    }
  ],
  summary: [
    'Indehiscent: achene (sunflower, strawberry), samara (narra), nut (chestnut, acorn, hazelnut), caryopsis (wheat, rice, corn).',
    'Drupe vs true nut: drupe has 3 layers, shell = endocarp; true nut has 1 hard layer, shell = whole pericarp.',
    'Dehiscent: legume (1 carpel, 2 sutures), follicle (1 carpel, 1 suture), capsule (2+ fused carpels).'
  ],
  rapid: [
    ['Winged achene', 'samara', 49],
    ['Seed coat fused with the pericarp', 'caryopsis', 49],
    ['Dry fruit, one carpel, splits on two sutures', 'legume', 57],
    ['Dry fruit, one carpel, splits on one suture', 'follicle', 57],
    ['Dry fruit from two or more fused carpels', 'capsule', 57],
    ['Shell of a drupe', 'endocarp', 50],
    ['Shell of a true nut', 'whole pericarp', 50],
    ['How okra splits', 'loculicidal (along the locules)', 62]
  ],
  questions: [
    ['bot4-dr-samara', 'r', 49, 'Narra fruit is a winged achene. It is a:', ['Samara', 'Wind-dispersed (slide 49).'], ['Caryopsis', 'Caryopsis has the seed coat fused to the pericarp (slide 49).'], ['Follicle', 'A follicle splits on one suture (slide 57).'], ['Nut', 'A nut has a hard woody pericarp (slide 49).']],
    ['bot4-dr-cary', 'u', 49, 'Wheat, rice and corn grains are caryopses because:', ['The seed coat is fused with the pericarp', 'Stated on the slide (slide 49).'], ['The seed is attached at one point', 'That is an achene (slide 49).'], ['They split on two sutures', 'That is a legume (slide 57).'], ['They have a wing', 'That is a samara (slide 49).']],
    ['bot4-dr-legume', 'r', 57, 'A dry fruit from one carpel that splits along two sutures is a:', ['Legume', 'Pea, bean, tamarind, ipil-ipil (slide 57).'], ['Follicle', 'A follicle splits on one suture (slide 57).'], ['Capsule', 'A capsule has 2+ fused carpels (slide 57).'], ['Achene', 'An achene does not split (slide 49).']],
    ['bot4-dr-follicle', 'r', 57, 'Calachuchi and star anise fruits are:', ['Follicles', 'One carpel, one suture (slide 57).'], ['Legumes', 'Legumes split on two sutures (slide 57).'], ['Capsules', 'Capsules have 2+ fused carpels (slide 57).'], ['Samaras', 'Samaras are winged achenes (slide 49).']],
    ['bot4-dr-capsule', 'r', 57, 'Which is true of a capsule?', ['It forms from two or more fused carpels', 'Cotton and okra (slide 57).'], ['It forms from one carpel', 'Legumes and follicles have one carpel (slide 57).'], ['It never opens', 'Capsules open by pores, slits or teeth (slide 57).'], ['It has a stony endocarp', 'That is a drupe (slide 44).']],
    ['bot4-dr-nut', 'r', 50, 'In a true nut, the shell is:', ['The whole pericarp', 'In a drupe the shell is the endocarp (slide 50).'], ['The endocarp only', 'That is a drupe (slide 50).'], ['The seed coat', 'The table says whole pericarp (slide 50).'], ['The receptacle', 'The table says whole pericarp (slide 50).']],
    ['bot4-dr-walnut', 'r', 50, 'Botanically, walnut is:', ['A drupe', 'Listed with peach, cherry, olive, coconut, almond (slide 50).'], ['A true nut', 'True nuts are acorn, hazelnut, chestnut, beechnut (slide 50).'], ['A berry', 'It is listed as a drupe (slide 50).'], ['A capsule', 'It is listed as a drupe (slide 50).']],
    ['bot4-dr-truenut', 'r', 50, 'Which set are all true nuts?', ['Acorn, hazelnut, chestnut, beechnut', 'Stated on the slide (slide 50).'], ['Walnut, almond, pistachio', 'These are drupes (slide 50).'], ['Peach, cherry, olive', 'These are drupes (slide 50).'], ['Wheat, rice, corn', 'These are caryopses (slide 49).']],
    ['bot4-dr-okra', 'r', 62, 'Okra’s capsule splits along the locules. This is:', ['Loculicidal', 'Stated on the slide (slide 62).'], ['Septicidal', 'The slide says along the locules (slide 62).'], ['Circumscissile', 'The slide says along the locules (slide 62).'], ['Indehiscent', 'Okra splits open (slide 57).']],
    ['bot4-dr-achene', 'r', 49, 'In an achene, the seed is:', ['Attached to the pericarp at one point', 'Sunflower, strawberry (slide 49).'], ['Fused to the pericarp', 'That is a caryopsis (slide 49).'], ['In a stony endocarp', 'That is a drupe (slide 44).'], ['Released through pores', 'That is a capsule (slide 57).']],
    ['bot4-dr-cupule', 'r', 54, 'In an oak fruit (acorn), the cup around the base of the fruit is the:', ['Cupule', 'Labelled on the slide (slide 54).'], ['Testa', 'The testa is the seed coat (slide 54).'], ['Pericarp', 'The pericarp is the fruit wall (slide 54).'], ['Cotyledon', 'Cotyledons are inside the seed (slide 54).']],
    ['bot4-h-legume', 'ap', 57, 'A dry fruit from a single carpel splits along two sutures. It is classed with:', ['Pea and tamarind, as a legume', 'Legume: one carpel, two sutures (slide 57).'], ['Star anise, as a follicle', 'A follicle splits along one suture (slide 57).'], ['Okra, as a capsule', 'A capsule has two or more fused carpels (slide 57).'], ['Narra, as a samara', 'A samara is a winged achene (slide 49).']],
    ['bot4-h-okra', 'ap', 63, 'An okra pod splits open along its locules. Its fruit type and dehiscence are:', ['Capsule, loculicidal', 'Okra capsule dehisces along the locules (slides 62–63).'], ['Legume, along two sutures', 'Okra is a capsule (slide 62).'], ['Follicle, along one suture', 'Okra is a capsule (slide 62).'], ['Achene, indehiscent', 'Okra opens, so it is dehiscent (slide 63).']],
    ['bot4-h-nut', 'an', 50, 'Which feature separates a drupe such as walnut from a true nut such as hazelnut?', ['The drupe has a 3-layer wall whose shell is the endocarp; the true nut’s shell is the whole pericarp, one fused hard layer', 'Nut or not slide (slide 50).'], ['The drupe is dry; the true nut is fleshy', 'The comparison is about wall layers (slide 50).'], ['The true nut has its seed loose; the drupe holds it tight', 'Drupe seed loose; true nut seed held tight (slide 50).'], ['The true nut is dehiscent; the drupe is not', 'The slide compares wall layers, not opening (slide 50).']],
    ['bot4-h-ev-narra', 'ev', 49, 'A student classifies narra fruit as a capsule because it is dry. The best judgment is:', ['Incorrect: narra is a samara, a winged achene that does not open', 'Samara: winged achene, wind dispersal; narra (slide 49).'], ['Correct: all dry fruits are capsules', 'Dry fruits include many types (slides 49, 57).'], ['Incorrect: narra is a legume', 'Legume examples are pea, bean, tamarind, ipil-ipil (slide 57).'], ['Incorrect: narra is a fleshy drupe', 'Narra is dry (slide 49).']]
  ]
};
