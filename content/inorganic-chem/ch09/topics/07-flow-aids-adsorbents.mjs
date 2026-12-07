/* 9.7 Glidants, lubricants, anti-adhesives and adsorbents. Source: pp. 121–122. */
export default {
  slug: 'flow-aids-adsorbents',
  number: '9.7',
  title: 'Glidants, lubricants, anti-adhesives and adsorbents',
  pages: [121, 122],
  intro: { html: 'In tableting, granules flow from a hopper into a die, are compressed and are ejected. Glidants, lubricants and anti-adhesives each smooth one step. Adsorbents keep products dry.', page: 121 },
  quick: [
    {
      type: 'diagram',
      id: 'excipient-jobs',
      art: 'tablet',
      title: 'Where each tablet excipient works',
      page: 121,
      caption: 'Hopper, die and punch, then the tablet breaking up. Disintegrants are on p. 119.',
      labels: { glidant: 'Glidants: help granules flow from hopper to die', antiAdhesive: 'Anti-adhesives: stop picking and sticking', lubricant: 'Lubricants: cut die friction', disintegrant: 'Disintegrants: external ones promote disintegration, internal ones deaggregation' }
    },
    {
      type: 'flow',
      id: 'tablet-press-flow',
      title: 'Where each tableting aid acts',
      page: 121,
      steps: [
        { title: 'Hopper to die', text: 'Glidants improve the flow of granules into the die cavity.' },
        { title: 'Compression and ejection', text: 'Lubricants reduce interaction between the particles and the die.' },
        { title: 'Die walls and punches', text: 'Anti-adhesives stop the tablet surface sticking, preventing “picking” and “sticking”.' }
      ]
    },
    {
      type: 'table',
      id: 'adsorbent-table',
      title: 'Official adsorbents',
      page: 122,
      columns: [{ label: 'Adsorbent' }, { label: 'Description', recall: true }],
      rows: [
        ['Silica', 'Fumed silica, particles about 15 nm; light, loose, bluish-white amorphous powder; the most preferred'],
        ['Magnesium oxide', 'Fine white odorless powder; cubic crystals'],
        ['Magnesium aluminum silicate', 'Off-white to creamy white soft slippery flakes or micronized powder; used at 10–50%'],
        ['Kaolin', 'Grayish-white unctuous powder, earthy taste; darkens and smells of clay when wet'],
        ['Magnesium carbonate', 'Light white friable masses or bulky powder; absorbs odors; used at 0.5–1%']
      ]
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Stearic acid and stearates are <b>not</b> used with alkaline materials, because they are acidic.', page: 121 },
        { html: 'For water-soluble drugs, use lubricants that <b>dissolve in water</b>: sodium benzoate, sodium lauryl sulfate, PEG 4000 or 6000.', page: 121 },
        { html: 'Silica can hold water up to <b>80%</b> of its own weight.', page: 122 }
      ]
    }
  ],
  full: [
    {
      id: 'glidants',
      title: 'Glidants',
      page: 121,
      groups: [
        ['Glidants', [
          'Glidants improve the flow of granules from the hopper into the die cavity.',
          'Official (USP 38 / NF 33): talc, cornstarch, zinc, magnesium and calcium stearate, calcium silicate and calcium phosphate (see <a href="@ch06/protective-products#talc">6.2 Talc</a>).',
          'Also colloidal silica.'
        ]]
      ]
    },
    {
      id: 'lubricants',
      title: 'Lubricants',
      page: 121,
      groups: [
        ['Lubricants', [
          'Lubricants reduce interaction between particles and the die during compression and ejection.',
          'Official (USP 38 / NF 33): boric acid; sodium, magnesium, zinc and calcium stearates; sodium lauryl sulfate; stearic acid.',
          'Also PEG 4000, PEG 6000, waxes and vegetable oils.'
        ]],
        ['Choosing a lubricant', [
          'Stearic acid and its salts are the most common lubricants, but being acidic they are not used with alkaline materials.',
          'Sodium benzoate, sodium lauryl sulfate, PEG 4000 or PEG 6000 suit water-soluble drugs, since they dissolve easily in water.'
        ]]
      ]
    },
    {
      id: 'anti-adhesives',
      title: 'Anti-adhesives',
      page: [121, 122],
      groups: [
        ['Anti-adhesives', [
          ['Inert excipients that stop the tablet surface sticking to die walls and punches, so tablets do not “pick” or “stick”.', 121],
          ['Colloidal silica; cornstarch, sodium lauryl sulfate and magnesium stearate (USP 38 / NF 33).', 122]
        ]]
      ]
    },
    {
      id: 'adsorbents',
      title: 'Adsorbents',
      page: 122,
      official: 'USP 38 / NF 33',
      groups: [
        ['Role', [
          'Adsorbents take up fluids and moisture to keep products dry.',
          'They are used in formulations with large amounts of liquid, eutectic mixtures, oil-soluble drugs or essential oils.',
          'Silica is the most preferred because it can hold water up to 80% of its own weight (the book says “height and weight”).'
        ]],
        ['Official adsorbents', [
          'Silica: submicroscopic fumed silica, particles about 15 nm; a light, loose, bluish-white, odorless, tasteless, amorphous powder.',
          'Magnesium oxide: a fine, white, odorless powder with a cubic crystal structure (see <a href="@ch05/calcium-magnesium-antacids#magnesium-antacids">5.3 Magnesium antacids</a>).',
          'Magnesium aluminum silicate: off-white to creamy white, odorless, tasteless, soft, slippery small flakes or a fine micronized powder; added at 10–50%.',
          'Kaolin: a grayish-white, unctuous powder free of grit, with an earthy, claylike taste. Moistened, it darkens and smells of clay (see <a href="@ch05/protectives-adsorbents#kaolin-charcoal">5.5 Kaolin</a>).',
          'Magnesium carbonate: slightly earthy taste; light, white friable masses or a bulky white powder. Odorless, but it absorbs odors; added at 0.5–1%.'
        ]]
      ]
    }
  ],
  summary: [
    'Glidants (talc, cornstarch, colloidal silica, stearates, calcium silicate, calcium phosphate) help granules flow from hopper to die.',
    'Lubricants (boric acid, stearates, sodium lauryl sulfate, stearic acid, PEG, waxes, oils) cut die friction; stearates not with alkaline materials; water-soluble ones for water-soluble drugs.',
    'Anti-adhesives (colloidal silica, cornstarch, sodium lauryl sulfate, magnesium stearate) stop picking and sticking.',
    'Adsorbents keep products dry: silica (most preferred, 80%), magnesium oxide, magnesium aluminum silicate (10–50%), kaolin, magnesium carbonate (0.5–1%).'
  ],
  rapid: [
    ['Job of glidants', 'improve granule flow from hopper into die cavity', 121],
    ['Why stearates are not used with alkaline materials', 'they are acidic', 121],
    ['Lubricants for water-soluble drugs', 'sodium benzoate, sodium lauryl sulfate, PEG 4000 or 6000', 121],
    ['Tablet faults prevented by anti-adhesives', 'picking and sticking', 121],
    ['Most preferred adsorbent', 'silica', 122],
    ['Particle size of fumed silica', 'about 15 nm', 122]
  ],
  questions: [
    ['ch09-fa-glidant', 'r', 121, 'What do glidants do?', ['Improve the flow of granules from the hopper into the die cavity', 'This is the book’s definition (p. 121).'], ['Reduce interaction between particles and die during compression and ejection', 'That is what lubricants do (p. 121).'], ['Stop the tablet sticking to punches', 'That is what anti-adhesives do (p. 121).'], ['Keep products dry', 'That is what adsorbents do (p. 122).']],
    ['ch09-fa-stearate', 'u', 121, 'Why should stearic acid not be the lubricant in a formula with alkaline materials?', ['Stearic acid and its salts are acidic', 'This is the book’s reason (p. 121).'], ['Stearates are not lubricants', 'They are the most common lubricants (p. 121).'], ['Stearic acid is a sweetener', 'Sweeteners include glucose and saccharin sodium (p. 120).'], ['Stearates absorb water like a desiccant', 'The book’s reason is their acidic nature (p. 121).']],
    ['ch09-fa-water-soluble', 'r', 121, 'Which lubricant suits a water-soluble drug?', ['PEG 4000', 'It dissolves easily in water (p. 121).'], ['Vegetable oils', 'The book names water-dissolving lubricants for water-soluble drugs (p. 121).'], ['Waxes', 'The book names water-dissolving lubricants for water-soluble drugs (p. 121).'], ['Stearic acid', 'The book names water-dissolving lubricants for water-soluble drugs (p. 121).']],
    ['ch09-fa-anti-adhesive', 'r', 121, 'Which excipient class keeps tablet surfaces from sticking to the punches?', ['Anti-adhesives', 'They prevent picking and sticking (p. 121).'], ['Glidants', 'Glidants improve flow into the die (p. 121).'], ['Disintegrants', 'Disintegrants break tablets apart (p. 120).'], ['Binders', 'Binders hold ingredients together (p. 119).']],
    ['ch09-fa-silica', 'u', 122, 'Why is silica the most preferred adsorbent?', ['It can hold water up to 80% of its own weight', 'This is the book’s reason (p. 122).'], ['It has a cubic crystal structure', 'That is magnesium oxide (p. 122).'], ['It absorbs odors', 'Magnesium carbonate absorbs odors (p. 122).'], ['It darkens when wet', 'Kaolin darkens when moistened (p. 122).']],
    ['ch09-fa-mgco3', 'r', 122, 'At what concentration is magnesium carbonate added as an adsorbent?', ['0.5–1%', 'This is the book’s figure (p. 122).'], ['10–50%', 'That is magnesium aluminum silicate (p. 122).'], ['3–10%', 'That is starch as an anti-adherent and lubricant (p. 117).'], ['80%', 'That is silica’s water-holding capacity (p. 122).']],
    ['ch09-ap-alk', 'ap', 121, 'A tablet contains an alkaline drug. Which lubricant should be avoided?', ['Stearic acid or a stearate', 'They are acidic, so they are not used with alkaline materials (p. 121).'], ['Sodium benzoate', 'It is listed as a water-soluble lubricant; the acidity warning is for stearates (p. 121).'], ['PEG 4000', 'It is listed as a water-soluble lubricant; the acidity warning is for stearates (p. 121).'], ['Sodium lauryl sulfate', 'It is listed as a water-soluble lubricant; the acidity warning is for stearates (p. 121).']],
    ['ch09-ap-sol', 'ap', 121, 'A tablet of a water-soluble drug needs a lubricant that also dissolves in water. A suitable choice is:', ['PEG 4000', 'Water-soluble lubricants include sodium benzoate, sodium lauryl sulfate and PEG 4000 or 6000 (p. 121).'], ['Stearic acid', 'It is not among the water-soluble lubricants listed (p. 121).'], ['Kaolin', 'Kaolin is listed as an adsorbent (p. 122).'], ['Silica', 'Silica is listed as an adsorbent (p. 122).']]
  ]
};
