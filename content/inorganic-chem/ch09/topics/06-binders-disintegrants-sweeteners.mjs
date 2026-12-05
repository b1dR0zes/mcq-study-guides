/* 9.6 Binders, disintegrants and sweeteners. Source: pp. 119–120. */
export default {
  slug: 'binders-disintegrants-sweeteners',
  number: '9.6',
  title: 'Binders, disintegrants and sweeteners',
  pages: [119, 120],
  intro: { html: 'Binders hold a tablet together before compression, and disintegrants break it apart in the gut. Sweeteners mask bitter tastes, each with its own trade-offs.', page: 119 },
  quick: [
    {
      type: 'flow',
      id: 'disintegrant-flow',
      title: 'Adding a disintegrant for best effect',
      page: 120,
      steps: [
        { title: 'Before granulation', text: 'Mix a large portion of the disintegrant with the other ingredients, for rapid disintegration of particles.' },
        { title: 'Before compression', text: 'Add the rest to the granules along with the lubricants.' },
        { title: 'In G.I. fluid', text: 'The tablet breaks down rapidly into finer particles.' }
      ]
    },
    {
      type: 'table',
      id: 'sweeteners',
      title: 'Sweetening agents',
      page: 120,
      columns: [{ label: 'Agent' }, { label: 'Notes', recall: true }],
      rows: [
        ['Glucose, sorbitol, glycerine', 'Official (USP 38 / NF 33)'],
        ['Cane sugar', 'Cheap and easy to get, but feeds microbes and large amounts are needed'],
        ['Saccharin sodium', 'Ideal for diabetics, fewer calories, small amounts needed; expensive, and the book says it may cause cancer']
      ]
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'External disintegrants promote <b>disintegration</b>; internal disintegrants promote <b>deaggregation</b>.', page: 120 },
        { html: 'Methylcellulose or sodium CMC binds almost <b>twice</b> as well as the same amount of starch paste.', page: 119 },
        { html: 'Starch paste suits tablets with <b>color migration</b> problems.', page: 119 }
      ]
    }
  ],
  full: [
    {
      id: 'binders',
      title: 'Binders',
      page: 119,
      groups: [
        ['Common binders', [
          'A binder holds a tablet’s ingredients together before compression.',
          'Official (USP 38 / NF 33): acacia, tragacanth, gelatin and sodium carboxymethylcellulose.',
          'Also starch, polyvinylpyrrolidone, polyacrylamide, sugar and hydroxypropylcellulose.'
        ]],
        ['Choosing a binder', [
          'Starch paste spreads color evenly and stops it migrating to the surface during drying, so it helps when a tablet has color migration problems.',
          'Sugar is a useful binder at 50 to 85%.',
          'Methylcellulose or sodium CMC beats all others: it has almost double the binding power of an equal amount of starch paste.'
        ]]
      ]
    },
    {
      id: 'disintegrants',
      title: 'Disintegrants',
      page: 120,
      groups: [
        ['Role and method', [
          'Disintegrants break compressed tablets into finer particles in G.I. fluid.',
          'For best effect, a large portion is mixed with the other ingredients before granulation, for rapid disintegration of particles.',
          'The rest is added to the granules with the lubricants just before compression, which also gives rapid disintegration.',
          'External disintegrants promote disintegration; internal disintegrants promote deaggregation.'
        ]],
        ['Agents', [
          'Cellulose and alginic acid (USP 38 / NF 33); starch; clay.',
          'Alginic acid (sodium alginate) absorbs fluid well, so it is often chosen as a disintegrant.',
          'Wheat, potato and rice starches disintegrate excellently; cornstarch sells most, owing to its varying moisture content (3–20%).',
          'Newer disintegrants: cross-linked sodium CMC and polyplasdone (cross-linked PVP).'
        ]]
      ]
    },
    {
      id: 'sweeteners-full',
      title: 'Sweetening agents',
      page: 120,
      groups: [
        ['Agents', [
          'Sweetening agents make products sweet and help mask bitter or unpleasant tastes.',
          'Glucose, sorbitol and glycerine (USP 38 / NF 33) (see <a href="@ch09/sugar-diluents#sorbitol">9.4 Sorbitol</a>).',
          'Cane sugar: easy to get and cheap, but it can promote microbial growth and large amounts are needed for sweetness.',
          'Saccharin sodium: ideal for diabetic patients, fewer calories per serving, and small amounts suffice. However, it is expensive and, the book says, may cause cancer.'
        ]]
      ]
    }
  ],
  summary: [
    'Binders: acacia, tragacanth, starch, gelatin, polyvinylpyrrolidone, polyacrylamide, sugar (50–85%), hydroxypropylcellulose, sodium CMC. Starch paste fixes color migration; methylcellulose or sodium CMC binds about twice as well as starch paste.',
    'Disintegrants: cellulose, starch (cornstarch sells most), clay, alginic acid. Most is mixed in before granulation; the rest goes in with lubricants before compression.',
    'External disintegrants: disintegration; internal: deaggregation. Newer: cross-linked sodium CMC, polyplasdone.',
    'Sweeteners: glucose, cane sugar (feeds microbes), sorbitol, glycerine, saccharin sodium (for diabetics; expensive).'
  ],
  rapid: [
    ['Binder for tablets with color migration problems', 'starch paste', 119],
    ['Sugar concentration as a binder', '50 to 85%', 119],
    ['Binders with almost double the binding power of starch paste', 'methylcellulose or sodium CMC', 119],
    ['Why alginic acid is a good disintegrant', 'it absorbs fluid well', 120],
    ['Most saleable starch disintegrant', 'cornstarch', 120],
    ['Newer-generation disintegrants', 'cross-linked sodium CMC and polyplasdone', 120]
  ],
  questions: [
    ['ch09-bd-color', 'a', 119, 'A colored tablet shows color moving to the surface during drying. Which binder does the book suggest?', ['Starch paste', 'It distributes color evenly and prevents migration (p. 119).'], ['Saccharin sodium', 'It is a sweetener (p. 120).'], ['Alginic acid', 'It is a disintegrant (p. 120).'], ['Talc', 'Talc is a glidant (p. 121).']],
    ['ch09-bd-mc', 'u', 119, 'Which binder does the book rank above all others, and why?', ['Methylcellulose or sodium CMC, with almost double the binding power of starch paste', 'This is the book’s ranking (p. 119).'], ['Sugar, because it works at 2% concentration', 'Sugar binds at 50 to 85% (p. 119).'], ['Acacia, because it also disintegrates tablets', 'The book’s top binder is methylcellulose or sodium CMC (p. 119).'], ['Starch paste, because it binds twice as well as methylcellulose', 'This reverses the book (p. 119).']],
    ['ch09-bd-ext', 'u', 120, 'What do external and internal disintegrants each promote?', ['External: disintegration; internal: deaggregation', 'This is the book’s distinction (p. 120).'], ['External: deaggregation; internal: disintegration', 'This reverses the book (p. 120).'], ['Granule binding before compression', 'Binding is the binders’ job (p. 119).'], ['External: lubrication; internal: granule flow', 'Lubricants and glidants do these jobs (p. 121).']],
    ['ch09-bd-alginic', 'r', 120, 'Why is alginic acid often used as a disintegrant?', ['It absorbs fluid well', 'This is the book’s reason (p. 120).'], ['It raises zeta potential', 'That is a dispersant (p. 114).'], ['It prevents color migration', 'Starch paste does this (p. 119).'], ['It holds ingredients together before compression', 'That is a binder (p. 119).']],
    ['ch09-bd-cornstarch', 'r', 120, 'Which starch disintegrant is the most saleable, according to the book?', ['Cornstarch', 'The book credits its varying moisture content (3–20%) (p. 120).'], ['Potato starch', 'The book names cornstarch as most saleable (p. 120).'], ['Rice starch', 'The book names cornstarch as most saleable (p. 120).'], ['Wheat starch', 'The book names cornstarch as most saleable (p. 120).']],
    ['ch09-bd-saccharin', 'a', 120, 'A diabetic patient needs a sweetened product. Which sweetener does the book call ideal?', ['Saccharin sodium', 'The book calls it ideal for diabetic patients (p. 120).'], ['Cane sugar', 'It needs large amounts and can feed microbes (p. 120).'], ['Glucose', 'The book names saccharin sodium as ideal for diabetics (p. 120).'], ['Sucrose syrup', 'The book names saccharin sodium as ideal for diabetics (p. 120).']]
  ]
};
