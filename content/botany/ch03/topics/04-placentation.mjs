/* 3.4 Placentation. Source: Flower slides 19–23 (axile, free-central, marginal, parietal, basal; figure of placentation types). */
import { ICON } from '../../../../lib/figures-bot.mjs';

export default {
  slug: 'placentation',
  number: '3.4',
  title: 'Placentation',
  pages: [19, 23],
  intro: { html: 'Placentation is where the <b>ovules</b> attach inside the ovary. Five types: <b>axile</b>, <b>free-central</b>, <b>marginal</b>, <b>parietal</b> and <b>basal</b>.', page: [19, 23] },
  quick: [
    {
      type: 'figureGrid',
      id: 'plac-icons',
      title: 'Five placentation types',
      page: [19, 23],
      big: true,
      items: [
        { svg: ICON.plAxile, label: 'Axile', value: 'Central axis from joined carpels' },
        { svg: ICON.plFree, label: 'Free-central', value: 'Central column, no walls' },
        { svg: ICON.plMarginal, label: 'Marginal', value: 'Rows near the margin (pod)' },
        { svg: ICON.plParietal, label: 'Parietal', value: 'Rows on the ovary wall' },
        { svg: ICON.plBasal, label: 'Basal', value: 'One ovule at the base' }
      ],
      caption: 'Simplified sections. Pale dots: ovules. Marginal is drawn as a long section of a pod.'
    },
    {
      type: 'table',
      id: 'plac-table',
      title: 'Placentation types and what to examine',
      page: [19, 23],
      columns: [{ label: 'Type' }, { label: 'Where the ovules are', recall: true }, { label: 'Example on the slides', recall: true }],
      rows: [
        ['Axile', 'On the central axis formed by the confluence (joining) of carpels', 'Gumamela ovary'],
        ['Free-central', 'On the floral axis at the center of the ovary', 'Primrose ovary'],
        ['Marginal', 'In rows near the margin of the placenta', 'Legumes; long section of a bean ovary'],
        ['Parietal', 'In rows on cohering margins', 'Long section of a papaya ovary'],
        ['Basal', 'A single ovule at the base', 'Sunflower or any composite plant']
      ]
    },
    {
      type: 'photos',
      id: 'plac-photos',
      title: 'Recognize them',
      page: 21,
      items: [
        { src: 'bot/fl-pea-pod.jpg', name: 'Pea pod', note: 'Legume: seeds in a row along one margin' }
      ],
      caption: 'Photo from the slides.'
    },
    {
      type: 'hook',
      items: ['<b>Axile</b> = <b>axis</b>. <b>Parietal</b> = <b>wall</b>. <b>Basal</b> = <b>base</b>. <b>Marginal</b> = <b>margin</b> of a pod.']
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Axile and free-central are both central: axile has <b>carpel walls joining</b> at the axis; free-central has a column at the center.', page: [19, 20] },
        { html: 'Basal has only <b>one</b> ovule.', page: 23 }
      ]
    }
  ],
  full: [
    {
      id: 'types',
      title: 'Variation in the types of placentation',
      page: [19, 23],
      groups: [
        ['Axile', [['Ovules develop at the central axis, which is formed by the confluence of carpels. Review the ovary of gumamela: it has axile placentation.', 19], ['A figure on the slide labels marginal, axile, parietal, free-central, basal and apical types.', 19]]],
        ['Free-central', [['Ovules are attached on the floral axis at the center of the ovary; characteristic of a primrose ovary.', 20]]],
        ['Marginal', [['Ovules develop in rows near the margin of the placenta; found in the ovaries of legumes. Examine the longitudinal section of a bean ovary.', 21]]],
        ['Parietal', [['Ovules develop in rows on cohering margins. Examine the longitudinal section of a papaya ovary.', 22]]],
        ['Basal', [['A single ovule is found at the base. Examine the ovary of sunflower or any composite plant.', 23]]]
      ]
    }
  ],
  summary: [
    'Axile: central axis from joined carpels (gumamela). Free-central: center of ovary (primrose).',
    'Marginal: rows near the placenta margin (legumes, bean). Parietal: rows on cohering margins (papaya). Basal: one ovule at the base (sunflower, composites).'
  ],
  rapid: [
    ['Placentation of gumamela', 'axile', 19],
    ['Placentation of primrose', 'free-central', 20],
    ['Placentation of legumes (bean)', 'marginal', 21],
    ['Placentation of papaya', 'parietal', 22],
    ['Placentation of sunflower', 'basal', 23]
  ],
  questions: [
    ['bot3-pl-axile', 'r', 19, 'Ovules develop at a central axis formed by the confluence of carpels. Which placentation is this?', ['Axile', 'Gumamela is the example (slide 19).'], ['Free-central', 'Free-central ovules are on the floral axis at the center (slide 20).'], ['Parietal', 'Parietal ovules are on cohering margins (slide 22).'], ['Basal', 'Basal has a single ovule at the base (slide 23).']],
    ['bot3-pl-primrose', 'r', 20, 'Primrose has which placentation?', ['Free-central', 'Its ovules sit on the floral axis at the center (slide 20).'], ['Axile', 'Axile example is gumamela (slide 19).'], ['Marginal', 'Marginal is in legumes (slide 21).'], ['Basal', 'Basal is in sunflower (slide 23).']],
    ['bot3-pl-legume', 'r', 21, 'Which placentation is found in legume ovaries such as bean?', ['Marginal', 'Ovules in rows near the margin of the placenta (slide 21).'], ['Parietal', 'Parietal example is papaya (slide 22).'], ['Free-central', 'Free-central example is primrose (slide 20).'], ['Axile', 'Axile example is gumamela (slide 19).']],
    ['bot3-pl-papaya', 'r', 22, 'Papaya ovary shows ovules in rows on cohering margins. This is:', ['Parietal', 'Ovules in rows on cohering margins (slide 22).'], ['Marginal', 'Marginal is legumes (slide 21).'], ['Basal', 'Basal has one ovule (slide 23).'], ['Axile', 'Axile uses a central axis (slide 19).']],
    ['bot3-pl-basal', 'r', 23, 'Which placentation has a single ovule at the base?', ['Basal', 'Example: sunflower or any composite plant (slide 23).'], ['Free-central', 'Free-central has ovules around a central axis (slide 20).'], ['Marginal', 'Marginal has rows of ovules (slide 21).'], ['Parietal', 'Parietal has rows on the wall margins (slide 22).']],
    ['bot3-h-bean', 'ap', 21, 'A longitudinal section of a bean ovary shows ovules in rows near the margin. The placentation is:', ['Marginal', 'Marginal: rows near the margin, in legumes such as bean (slide 21).'], ['Axile', 'Axile ovules are on a central axis, as in gumamela (slide 19).'], ['Parietal', 'Parietal ovules are on cohering margins, as in papaya (slide 22).'], ['Basal', 'Basal is a single ovule at the base (slide 23).']]
  ]
};
