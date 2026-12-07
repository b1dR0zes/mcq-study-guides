/* 3.3 Ovary position. Source: Flower slides 10–15 (superior, inferior, half-inferior with Philippine examples; gumamela, guava and banaba photos). */
export default {
  slug: 'ovary-position',
  number: '3.3',
  title: 'Ovary position',
  pages: [10, 15],
  intro: { html: 'Look at where the sepals, petals and stamens attach. <b>Below</b> the ovary: superior ovary (hypogynous). <b>Above</b> it: inferior ovary (epigynous). <b>Around its middle</b>: half-inferior (perigynous).', page: [10, 14] },
  quick: [
    {
      type: 'diagram',
      id: 'positions',
      art: 'ovarypos',
      title: 'Three ovary positions',
      page: [10, 14],
      caption: 'Simplified long sections. Green: ovary. Brown: receptacle or floral cup.',
      labels: {
        hypo: '<b>Superior ovary</b> (hypogynous): parts attach <b>below</b>',
        peri: '<b>Half-inferior</b> (perigynous): floral cup, parts attach around the <b>middle</b>',
        epi: '<b>Inferior ovary</b> (epigynous): parts attach <b>above</b>'
      }
    },
    {
      type: 'table',
      id: 'pos-table',
      title: 'Ovary position compared',
      page: [10, 14],
      columns: [{ label: 'Ovary' }, { label: 'Flower term', recall: true }, { label: 'Where other parts attach', recall: true }, { label: 'Philippine examples', recall: true }],
      rows: [
        ['Superior', 'Hypogynous', 'Below the ovary; the ovary sits above them', 'Gumamela (Hibiscus rosa-sinensis), mango (Mangifera indica)'],
        ['Inferior', 'Epigynous', 'Above the ovary, near its top', 'Guava (Psidium guajava), squash (Cucurbita maxima)'],
        ['Half-inferior', 'Perigynous', 'Around its middle; ovary partly embedded in the receptacle or a floral cup', 'Rose (Rosa spp.), avocado (Persea americana)']
      ]
    },
    {
      type: 'photos',
      id: 'pos-photos',
      title: 'Recognize them',
      page: [11, 13],
      items: [
        { src: 'bot/fl-hibiscus.jpg', name: 'Gumamela', sci: 'Hibiscus rosa-sinensis', note: 'Superior ovary' },
        { src: 'bot/fl-guava.jpg', name: 'Guava', sci: 'Psidium guajava', note: 'Inferior ovary' }
      ],
      caption: 'Photos from the slides.'
    },
    {
      type: 'hook',
      items: ['<b>Hypo</b> = under: the other parts are <b>under</b> the ovary. <b>Epi</b> = upon: they sit <b>on top of</b> it. <b>Peri</b> = around.']
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'The term names the <b>flower</b> by where the parts attach: superior <b>ovary</b> = hypogynous <b>flower</b>.', page: 10 },
        { html: 'Avocado is <b>monocarpous</b> (3.2) and its ovary is <b>half-inferior</b>: two different features.', page: [7, 14] }
      ]
    }
  ],
  full: [
    {
      id: 'superior',
      title: 'Superior ovary (hypogynous flower)',
      page: [10, 11],
      groups: [
        ['Description', [['The ovary sits above the other floral parts (sepals, petals, stamens), which are attached below it.', 10], ['A small figure contrasts (a) hypogynous, (b) perigynous and (c) epigynous flowers as intermediate conditions; for an inferior ovary the sepals, petals and stamens attach near the top of the ovary.', 10]]],
        ['Examples', [['Hibiscus rosa-sinensis (gumamela): the ovary is clearly above the point where sepals, petals and stamens attach.', 10], ['Mangifera indica (mango): the ovary is positioned above the other floral parts.', 10]]],
        ['Gumamela long section', [['Labels: petal, style, sepal, ovary, receptacle, stem.', 11]]]
      ]
    },
    {
      id: 'inferior',
      title: 'Inferior ovary (epigynous flower)',
      page: [12, 13],
      groups: [
        ['Description', [['The ovary is below the attachment of the sepals, petals and stamens, which appear to arise above it.', 12]]],
        ['Examples', [['Psidium guajava (guava): the ovary sits below the other floral parts.', 12], ['Cucurbita maxima (squash): commonly grown in the Philippines; its flower shows an inferior ovary.', 12], ['Guava photos point out the ovary below the flower.', 13]]]
      ]
    },
    {
      id: 'half',
      title: 'Half-inferior (perigynous flower)',
      page: [14, 15],
      groups: [
        ['Description', [['The ovary is partially embedded within the receptacle or surrounded by a floral cup, with sepals, petals and stamens attached around its middle.', 14]]],
        ['Examples', [['Rosa spp. (rose): not native, but cultivated roses in the Philippines show a perigynous arrangement.', 14], ['Persea americana (avocado): the ovary is partially embedded in the receptacle.', 14], ['A banaba flower photo follows this slide.', 15]]]
      ]
    }
  ],
  summary: [
    'Superior ovary = hypogynous flower: parts attach below (gumamela, mango).',
    'Inferior ovary = epigynous flower: parts attach above (guava, squash).',
    'Half-inferior = perigynous: ovary partly embedded, floral cup, parts around its middle (rose, avocado).'
  ],
  rapid: [
    ['Flower with a superior ovary', 'hypogynous', 10],
    ['Flower with an inferior ovary', 'epigynous', 12],
    ['Flower with a half-inferior ovary', 'perigynous', 14],
    ['Two superior-ovary examples', 'gumamela, mango', 10],
    ['Two inferior-ovary examples', 'guava, squash', 12],
    ['Two half-inferior examples', 'rose, avocado', 14]
  ],
  questions: [
    ['bot3-op-hypo', 'r', 10, 'In a hypogynous flower, where is the ovary?', ['Above the other floral parts, which attach below it (superior ovary)', 'Example: gumamela (slide 10).'], ['Below the attachment of the other parts', 'That is epigynous (slide 12).'], ['Partly embedded in a floral cup', 'That is perigynous (slide 14).'], ['Outside the flower', 'The slide places it above the other parts (slide 10).']],
    ['bot3-op-guava', 'r', 12, 'Guava (Psidium guajava) is an example of which ovary position?', ['Inferior ovary (epigynous)', 'Its ovary sits below the other parts (slides 12, 13).'], ['Superior ovary (hypogynous)', 'Superior examples are gumamela and mango (slide 10).'], ['Half-inferior (perigynous)', 'Examples are rose and avocado (slide 14).'], ['No ovary', 'The slide labels its ovary (slide 13).']],
    ['bot3-op-peri', 'r', 14, 'Which describes a perigynous flower?', ['Ovary partly embedded in the receptacle or a floral cup; parts attach around its middle', 'This is the half-inferior slide (slide 14).'], ['Ovary above all other parts', 'That is hypogynous (slide 10).'], ['Ovary fully below the other parts', 'That is epigynous (slide 12).'], ['Flower with no petals', 'That is an incomplete flower (slide 26).']],
    ['bot3-op-squash', 'r', 12, 'Squash (Cucurbita maxima) flowers show:', ['An inferior ovary', 'It is an epigynous example (slide 12).'], ['A superior ovary', 'Superior examples are gumamela and mango (slide 10).'], ['A half-inferior ovary', 'Examples are rose and avocado (slide 14).'], ['An apocarpous pistil', 'The slide gives it as an inferior-ovary example (slide 12).']],
    ['bot3-op-mango', 'r', 10, 'Which pair both have a superior ovary?', ['Gumamela and mango', 'Both are hypogynous examples (slide 10).'], ['Guava and squash', 'These are inferior (slide 12).'], ['Rose and avocado', 'These are half-inferior (slide 14).'], ['Guava and rose', 'Guava is inferior; rose is half-inferior (slides 12, 14).']],
    ['bot3-op-epi', 'r', 12, 'In an epigynous flower, the sepals, petals and stamens appear to arise:', ['Above the ovary', 'The ovary is below their attachment (slide 12).'], ['Below the ovary', 'That is hypogynous (slide 10).'], ['Around the middle of the ovary', 'That is perigynous (slide 14).'], ['From the peduncle only', 'The slide says above the ovary (slide 12).']],
    ['bot3-h-squash', 'ap', 12, 'In a squash (Cucurbita maxima) flower, the sepals, petals and stamens appear to arise above the ovary. The ovary is:', ['Inferior', 'The ovary is below the attachment of the other parts; squash is an example (slide 12).'], ['Superior', 'A superior ovary sits above the other parts (slide 10).'], ['Half-inferior', 'That ovary is partly embedded, with parts around its middle (slide 14).'], ['Apocarpous', 'Apocarpous describes free carpels, not ovary position (slide 8).']],
    ['bot3-h-gumguava', 'an', 12, 'Gumamela and guava flowers are compared. Which statement is correct?', ['Gumamela has a superior ovary; guava has an inferior ovary', 'Gumamela: ovary above; guava: ovary below the other parts (slides 10, 12).'], ['Gumamela and guava have superior ovaries', 'Guava’s ovary sits below the other parts (slide 12).'], ['Gumamela has an inferior ovary; guava a superior one', 'It is the other way round (slides 10, 12).'], ['Gumamela and guava have half-inferior ovaries', 'Half-inferior examples are rose and avocado (slide 14).']]
  ]
};
