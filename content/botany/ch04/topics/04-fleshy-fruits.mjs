/* 4.4 Fleshy fruits. Source: Fruits slides 43 (heading), 44 (table of berry, drupe, pepo, hesperidium, pome), 45–48 (drupe examples: almond, macadamia, walnut, coconut). */
import { ICON } from '../../../../lib/figures-bot.mjs';

export default {
  slug: 'fleshy-fruits',
  number: '4.4',
  title: 'Fleshy fruits',
  pages: [43, 48],
  intro: { html: 'Five fleshy types. Ask: is the <b>whole pericarp soft</b> (berry)? Is there <b>one seed in a stony endocarp</b> (drupe)? A <b>hard rind</b> (pepo)? A <b>leathery rind with juice sacs</b> (hesperidium)? Flesh from the <b>receptacle</b> (pome)?', page: 44 },
  quick: [
    {
      type: 'figureGrid',
      id: 'fleshy-icons',
      title: 'Five fleshy fruits',
      page: 44,
      big: true,
      cols: 5,
      items: [
        { svg: ICON.fBerry, label: 'Berry', value: 'Entire pericarp soft; many seeds' },
        { svg: ICON.fDrupe, label: 'Drupe', value: 'One seed in a stony endocarp' },
        { svg: ICON.fPepo, label: 'Pepo', value: 'Berry with a hard rind' },
        { svg: ICON.fHesp, label: 'Hesperidium', value: 'Leathery rind, segments, juice sacs' },
        { svg: ICON.fPome, label: 'Pome', value: 'Flesh from receptacle; papery core' }
      ],
      caption: 'Simplified cross sections.'
    },
    {
      type: 'table',
      id: 'fleshy-table',
      title: 'Fleshy fruit types',
      page: 44,
      columns: [{ label: 'Type' }, { label: 'Key features', recall: true }, { label: 'Examples', recall: true }],
      rows: [
        ['Berry', 'Entire pericarp soft and edible; usually many seeds', 'Tomato, grapes, banana'],
        ['Drupe', 'One seed enclosed in a hard, stony endocarp; thin exocarp, fleshy mesocarp', 'Mango, almond, macadamia, walnut, coconut'],
        ['Pepo', 'Berry with a hard rind; family Cucurbitaceae', 'Pumpkin, cucumber, watermelon'],
        ['Hesperidium (citrocarp)', 'Berry with a leathery rind and juice sacs; segmented interior', 'Orange, lemon, grapefruit'],
        ['Pome', 'Edible part develops mainly from the receptacle (hypanthium); the ovary forms a parchment-like core', 'Apple, pear']
      ]
    },
    {
      type: 'photos',
      id: 'drupe-photos',
      title: 'Drupes on the slides',
      page: [45, 48],
      items: [
        { src: 'bot/fr-almond.jpg', name: 'Almond', note: 'Drupe' },
        { src: 'bot/fr-macadamia.jpg', name: 'Macadamia', note: 'Drupe' },
        { src: 'bot/fr-walnut.jpg', name: 'Walnut', note: 'Drupe' }
      ],
      caption: 'Photos from the slides. Coconut (slide 48) is also a drupe.'
    },
    {
      type: 'hook',
      items: ['<b>Pe</b>po = <b>pe</b>ople’s melons (pumpkin, cucumber, watermelon).', '<b>Hesp</b>eridium: think <b>c</b>itrus = <b>c</b>itrocarp.', '<b>Po</b>me: a<b>pp</b>le, <b>p</b>ear.']
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Almond, macadamia, walnut and coconut are <b>drupes</b> on the slides, not nuts.', page: [44, 48] },
        { html: 'Pepo and hesperidium are both <b>berries</b>, with a hard rind or a leathery rind.', page: 44 },
        { html: 'Pome flesh comes from the <b>receptacle</b>, so it is also an accessory fruit.', page: [38, 44] }
      ]
    }
  ],
  full: [
    {
      id: 'table',
      title: 'Fleshy fruit table',
      page: 44,
      groups: [['Types', [
        ['Berry: entire pericarp soft and edible; usually many seeds; tomato, grapes, banana.', 44],
        ['Drupe: one seed enclosed in a hard, stony endocarp; thin exocarp, fleshy mesocarp; mango, almond, macadamia, walnut, coconut.', 44],
        ['Pepo: berry with a hard rind, family Cucurbitaceae; pumpkin, cucumber, watermelon.', 44],
        ['Hesperidium (citrocarp): berry with a leathery rind and juice sacs; segmented interior; orange, lemon, grapefruit.', 44],
        ['Pome: edible part develops mainly from the receptacle (hypanthium); the ovary forms a parchment-like core; apple, pear.', 44]
      ]]]
    },
    {
      id: 'drupes',
      title: 'Drupe examples',
      page: [45, 48],
      groups: [['Slides', [['Almond.', 45], ['Macadamia.', 46], ['Walnut.', 47], ['Coconut.', 48]]]]
    }
  ],
  summary: [
    'Berry: all-soft pericarp (tomato, grapes, banana). Drupe: one seed in a stony endocarp (mango, almond, macadamia, walnut, coconut).',
    'Pepo: hard-rind berry, Cucurbitaceae (pumpkin, cucumber, watermelon). Hesperidium: leathery rind, juice sacs (orange, lemon, grapefruit).',
    'Pome: flesh from the receptacle, papery core (apple, pear).'
  ],
  rapid: [
    ['Fleshy fruit with one seed in a stony endocarp', 'drupe', 44],
    ['Berry with a hard rind, Cucurbitaceae', 'pepo', 44],
    ['Other name for hesperidium', 'citrocarp', 44],
    ['Fleshy fruit whose edible part is mainly the receptacle', 'pome', 44],
    ['Three berry examples', 'tomato, grapes, banana', 44],
    ['Three pepo examples', 'pumpkin, cucumber, watermelon', 44]
  ],
  questions: [
    ['bot4-fl-drupe', 'r', 44, 'A fleshy fruit with one seed in a hard, stony endocarp is a:', ['Drupe', 'Mango, almond, walnut, coconut (slide 44).'], ['Berry', 'A berry’s entire pericarp is soft (slide 44).'], ['Pome', 'A pome’s flesh is the receptacle (slide 44).'], ['Pepo', 'A pepo is a berry with a hard rind (slide 44).']],
    ['bot4-fl-pepo', 'r', 44, 'Pumpkin, cucumber and watermelon are:', ['Pepos', 'Berries with a hard rind, Cucurbitaceae (slide 44).'], ['Hesperidia', 'Those are citrus (slide 44).'], ['Pomes', 'Those are apple and pear (slide 44).'], ['Drupes', 'Drupes have a stony endocarp (slide 44).']],
    ['bot4-fl-hesp', 'r', 44, 'Which describes a hesperidium?', ['Leathery rind, juice sacs, segmented interior', 'Orange, lemon, grapefruit (slide 44).'], ['Hard rind, Cucurbitaceae', 'That is a pepo (slide 44).'], ['One seed in a stony endocarp', 'That is a drupe (slide 44).'], ['Flesh from the receptacle', 'That is a pome (slide 44).']],
    ['bot4-fl-pome', 'r', 44, 'In a pome, the ovary forms:', ['A parchment-like core', 'The edible part is mainly the receptacle (slide 44).'], ['The edible flesh', 'The flesh is mainly the receptacle (slide 44).'], ['A stony endocarp', 'That is a drupe (slide 44).'], ['Juice sacs', 'Juice sacs are in a hesperidium (slide 44).']],
    ['bot4-fl-berry', 'r', 44, 'Which set are all berries?', ['Tomato, grapes, banana', 'Entire pericarp soft (slide 44).'], ['Apple, pear', 'Those are pomes (slide 44).'], ['Mango, walnut, coconut', 'Those are drupes (slide 44).'], ['Orange, lemon, grapefruit', 'Those are hesperidia (slide 44).']],
    ['bot4-fl-coco', 'r', 48, 'Coconut is classified as a:', ['Drupe', 'It is listed with the drupes (slides 44, 48).'], ['Nut', 'The slides list it as a drupe (slide 44).'], ['Berry', 'The slides list it as a drupe (slide 44).'], ['Pepo', 'The slides list it as a drupe (slide 44).']],
    ['bot4-fl-citro', 'r', 44, 'Citrocarp is another name for:', ['Hesperidium', 'Stated on the slide (slide 44).'], ['Pepo', 'Pepo is the Cucurbitaceae berry (slide 44).'], ['Pome', 'Pome is apple and pear (slide 44).'], ['Drupe', 'Drupe has a stony endocarp (slide 44).']],
    ['bot4-h-hesp', 'ap', 44, 'A fruit has a leathery rind, juice-filled sacs and a segmented interior. It is a:', ['Hesperidium', 'Hesperidium (citrocarp) traits (slide 44).'], ['Pepo', 'A pepo has a hard rind (slide 44).'], ['Pome', 'A pome’s flesh is the receptacle (slide 44).'], ['Drupe', 'A drupe has one seed in a stony endocarp (slide 44).']],
    ['bot4-h-mango', 'an', 44, 'Mango and tomato are both fleshy fruits. Which difference is correct?', ['Mango is a drupe with one seed in a stony endocarp; tomato is a berry with the entire pericarp soft', 'Berry and drupe rows (slide 44).'], ['Mango is a berry; tomato is a drupe', 'It is the other way round (slide 44).'], ['Mango is a pome with a receptacle flesh', 'Pome examples are apple and pear (slide 44).'], ['Tomato is a pepo of the Cucurbitaceae', 'Pepo examples are pumpkin, cucumber, watermelon (slide 44).']]
  ]
};
