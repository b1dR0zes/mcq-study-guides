/* 4.3 True vs accessory fruits. Source: Fruits slides 15 (tissue composition), 37 (mango section), 38 (orange vs apple), 39 (pomarium), 40 (glandetum), 41–42 (classified examples). */
import { ICON } from '../../../../lib/figures-bot.mjs';

export default {
  slug: 'true-accessory',
  number: '4.3',
  title: 'True vs accessory fruits',
  pages: [37, 42],
  intro: { html: 'Classify by <b>tissue</b>: where does the flesh come from? From the <b>ovary wall</b> only: a <b>true</b> fruit. From the ovary <b>plus other floral parts</b>, such as the receptacle: an <b>accessory</b> fruit.', page: [15, 38] },
  quick: [
    {
      type: 'diagram',
      id: 'pericarp',
      art: 'drupe',
      title: 'Pericarp and seed (mango)',
      page: 37,
      caption: 'Simplified long section of a drupe, based on the slide 37 mango figure. The pericarp is the fruit wall.',
      labels: {
        exo: '<b>Exocarp</b>: skin',
        meso: '<b>Mesocarp</b>: flesh',
        endo: '<b>Endocarp</b>: stony layer',
        coat: '<b>Seed coat</b>',
        endosperm: '<b>Endosperm</b>',
        embryo: '<b>Embryo</b>'
      },
      order: ['exo', 'meso', 'endo', 'coat', 'endosperm', 'embryo']
    },
    {
      type: 'figureGrid',
      id: 'tissue-icons',
      title: 'Orange vs apple',
      page: 38,
      big: true,
      items: [
        { svg: ICON.tOrange, label: 'True fruit (orange)', value: 'Tissues develop from the ovary wall' },
        { svg: ICON.tApple, label: 'Accessory fruit (apple)', value: 'Flesh is an enlarged receptacle; ovary is the core' }
      ],
      caption: 'Simplified cross sections. Darker center in the apple: the ovary (core).'
    },
    {
      type: 'table',
      id: 'tissue-table',
      title: 'True vs accessory',
      page: [15, 38],
      columns: [{ label: 'Type' }, { label: 'Made of', recall: true }, { label: 'Example', recall: true }],
      rows: [
        ['True fruit', 'Only the ovarian wall and its contents', 'Orange: tissues develop from the ovary wall'],
        ['Accessory fruit', 'Ovary plus other floral parts, such as the receptacle', 'Apple: flesh is an enlarged receptacle']
      ]
    },
    {
      type: 'table',
      id: 'accessory-kinds',
      title: 'Two accessory aggregates on a receptacle',
      page: [39, 40],
      columns: [{ label: 'Name' }, { label: 'Fruitlets', recall: true }, { label: 'Example', recall: true }],
      rows: [
        ['Pomarium', 'Embedded in a flat receptacle divided into many cavities', 'Lotus'],
        ['Glandetum', 'On the surface of an enlarged receptacle (achenes)', 'Strawberry, Indian strawberry (Duchesnea)']
      ]
    },
    {
      type: 'table',
      id: 'classified',
      title: 'Five fruits, fully classified',
      page: [41, 42],
      columns: [{ label: 'Fruit' }, { label: 'Tissue', recall: true }, { label: 'Origin and texture', recall: true }],
      rows: [
        ['Cherry', 'True', 'Simple, fleshy drupe'],
        ['Blackberry', 'Accessory', 'Aggregate of small fleshy drupes'],
        ['Pineapple', 'Accessory', 'Multiple, from the fusion of fleshy berries'],
        ['Pea pod', 'True', 'Simple, dehiscent dry fruit'],
        ['Strawberry', 'Accessory', 'Aggregate of dry indehiscent fruits']
      ]
    },
    {
      type: 'photos',
      id: 'tissue-photos',
      title: 'Recognize them',
      page: [40, 42],
      items: [
        { src: 'bot/fr-strawberry.jpg', name: 'Strawberry', note: 'Accessory: achenes on an enlarged receptacle' }
      ],
      caption: 'Photo from the slides.'
    },
    {
      type: 'hook',
      items: ['<b>Ex</b>ocarp = <b>ex</b>terior, <b>meso</b> = middle, <b>endo</b> = inside.', 'Apple: you eat the <b>receptacle</b>; the core is the real ovary.']
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Strawberry is <b>accessory</b> and <b>aggregate</b>; its "seeds" on the surface are dry indehiscent fruits (achenes).', page: [40, 42] },
        { html: 'Tissue (true/accessory) and origin (simple/aggregate/multiple) are separate questions. Blackberry is accessory <b>and</b> aggregate.', page: [12, 41] }
      ]
    }
  ],
  full: [
    {
      id: 'pericarp-full',
      title: 'Fruit wall',
      page: 37,
      groups: [['Mango section', [['Pericarp of exocarp, mesocarp and endocarp; inside, the seed with seed coat, endosperm and embryo.', 37]]]]
    },
    {
      id: 'tissue',
      title: 'Tissue composition',
      page: [15, 40],
      groups: [
        ['Definitions', [['True fruit: only the ovarian wall and its contents. Accessory fruit: ovary plus other floral parts.', 15]]],
        ['Orange vs apple', [['Orange: tissues develop from the ovary wall (true). Apple: the fleshy part is an enlarged receptacle (accessory).', 38]]],
        ['Accessory aggregates', [['Pomarium (lotus): fruitlets embedded in a flat receptacle divided into many cavities.', 39], ['Glandetum: fruitlets on the surface of an enlarged receptacle; strawberry and Indian strawberry (Duchesnea), achenes.', 40]]]
      ]
    },
    {
      id: 'examples',
      title: 'Classified examples',
      page: [41, 42],
      groups: [['Captions', [['Cherry: true, simple fleshy drupe. Blackberry: accessory, aggregate of small fleshy drupes. Pineapple: accessory, multiple fruit from the fusion of fleshy berries.', 41], ['Pea pod: true, simple dehiscent dry fruit. Strawberry: accessory, aggregate of dry indehiscent fruits.', 42]]]]
    }
  ],
  summary: [
    'Pericarp = exocarp + mesocarp + endocarp.',
    'True fruit: ovary wall only (orange, cherry, pea pod). Accessory: ovary plus other parts such as the receptacle (apple, strawberry, blackberry, pineapple).',
    'Pomarium (lotus): fruitlets sunk in a flat receptacle. Glandetum (strawberry): fruitlets on an enlarged receptacle.'
  ],
  rapid: [
    ['Fruit wall', 'pericarp', 37],
    ['Three layers of the pericarp', 'exocarp, mesocarp, endocarp', 37],
    ['Apple flesh comes from the', 'receptacle', 38],
    ['Orange tissues come from the', 'ovary wall', 38],
    ['Lotus accessory fruit', 'pomarium', 39],
    ['Fruitlets on the surface of an enlarged receptacle', 'glandetum', 40]
  ],
  questions: [
    ['bot4-ta-apple', 'u', 38, 'Why is an apple an accessory fruit?', ['Its fleshy part is an enlarged receptacle', 'Orange tissues come from the ovary wall instead (slide 38).'], ['Its flesh comes from the ovary wall', 'That describes the orange, a true fruit (slide 38).'], ['It comes from many flowers', 'That is a multiple fruit (slide 13).'], ['It has separate carpels', 'That is an aggregate fruit (slide 13).']],
    ['bot4-ta-orange', 'u', 38, 'An orange is a true fruit because:', ['Its tissues develop from the ovary wall', 'Stated on the slide (slide 38).'], ['Its flesh is the receptacle', 'That is the apple (slide 38).'], ['It is dry and splits open', 'Orange is fleshy (slide 44).'], ['It forms from bracts', 'Bracts form part of pineapple (slide 32).']],
    ['bot4-ta-def', 'r', 15, 'An accessory fruit is made of:', ['The ovary plus other floral parts', 'A true fruit is only the ovarian wall and contents (slide 15).'], ['Only the ovarian wall and its contents', 'That is a true fruit (slide 15).'], ['Only the seed coat', 'The table says ovary plus other parts (slide 15).'], ['Only the bracts', 'The table says ovary plus other parts (slide 15).']],
    ['bot4-ta-layers', 'r', 37, 'The three layers of the pericarp, outside to inside, are:', ['Exocarp, mesocarp, endocarp', 'Labelled on the mango section (slide 37).'], ['Endocarp, mesocarp, exocarp', 'That is inside to outside (slide 37).'], ['Seed coat, endosperm, embryo', 'Those are seed parts (slide 37).'], ['Exocarp, endosperm, embryo', 'Endosperm and embryo are in the seed (slide 37).']],
    ['bot4-ta-pomarium', 'r', 39, 'In a pomarium such as lotus, the fruitlets are:', ['Embedded in a flat receptacle divided into many cavities', 'Stated on the slide (slide 39).'], ['On the surface of an enlarged receptacle', 'That is a glandetum (slide 40).'], ['Fused along a central axis', 'That is a sorosis (slide 31).'], ['Inside a stony endocarp', 'That is a drupe (slide 44).']],
    ['bot4-ta-straw', 'r', 42, 'Strawberry is classified as:', ['Accessory, aggregate of dry indehiscent fruits', 'This is the caption (slide 42).'], ['True, simple fleshy drupe', 'That is cherry (slide 41).'], ['Accessory, multiple from fused berries', 'That is pineapple (slide 41).'], ['True, simple dehiscent dry fruit', 'That is the pea pod (slide 42).']],
    ['bot4-ta-black', 'r', 41, 'Blackberry is described as:', ['Accessory, aggregate of small fleshy drupes', 'This is the caption (slide 41).'], ['True, simple berry', 'The caption says accessory aggregate (slide 41).'], ['Accessory, multiple fruit', 'Pineapple is the multiple one (slide 41).'], ['True, dry indehiscent', 'The caption says fleshy drupes (slide 41).']],
    ['bot4-ta-cherry', 'r', 41, 'Cherry is:', ['True, simple, fleshy drupe', 'This is the caption (slide 41).'], ['Accessory, aggregate', 'That is blackberry (slide 41).'], ['True, dehiscent dry', 'That is the pea pod (slide 42).'], ['Accessory, multiple', 'That is pineapple (slide 41).']],
    ['bot4-h-orapp', 'an', 38, 'An orange and an apple are cut open. Which comparison is correct?', ['Orange tissues come from the ovary wall (true); apple flesh is an enlarged receptacle (accessory)', 'True vs accessory slide (slide 38).'], ['Orange and apple are true fruits', 'Apple flesh is an enlarged receptacle (slide 38).'], ['Orange and apple are accessory fruits', 'Orange tissues develop from the ovary wall (slide 38).'], ['Orange is accessory; apple is true', 'It is the other way round (slide 38).']],
    ['bot4-h-cherry', 'sy', 41, 'Which full classification fits the cherry?', ['True, simple, fleshy drupe', 'Cherry caption (slide 41).'], ['Accessory, aggregate of small fleshy drupes', 'That is the blackberry (slide 41).'], ['Accessory, multiple of fleshy berries', 'That is the pineapple (slide 41).'], ['True, simple, dehiscent dry fruit', 'That is the pea pod (slide 42).']],
    ['bot4-h-pine', 'sy', 41, 'Which description of pineapple combines its classifications correctly?', ['Accessory multiple fruit, a sorosis of fleshy berries fused along a central axis', 'Pineapple caption and sorosis (slides 31, 41).'], ['True simple fruit, a single berry', 'Pineapple comes from many flowers (slide 41).'], ['Accessory aggregate of dry indehiscent fruits', 'That is the strawberry (slide 42).'], ['True aggregate of small fleshy drupes', 'Blackberry is the aggregate of drupes (slide 41).']],
    ['bot4-h-ev-pea', 'ev', 42, 'A student lists the pea pod as an accessory fruit. The best judgment is:', ['Incorrect: the pea pod is a true, simple, dehiscent dry fruit', 'Pea pod caption (slide 42).'], ['Correct: all pods are accessory', 'The slide calls it true (slide 42).'], ['Incorrect: the pea pod is a multiple fruit', 'It is simple (slide 42).'], ['Incorrect: the pea pod is an indehiscent dry fruit', 'It is dehiscent (slide 42).']]
  ]
};
