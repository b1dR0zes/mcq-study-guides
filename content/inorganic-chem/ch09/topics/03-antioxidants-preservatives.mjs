/* 9.3 Antioxidants and preservatives. Source: pp. 114–115. */
export default {
  slug: 'antioxidants-preservatives',
  number: '9.3',
  title: 'Antioxidants and preservatives',
  pages: [114, 115],
  intro: { html: 'Antioxidants protect a formulation from oxidative breakdown, helped by synergists. Preservatives stop microbes from growing. Both serve almost every dosage form.', page: 114 },
  quick: [
    {
      type: 'table',
      id: 'antioxidant-groups',
      title: 'Antioxidants and synergists',
      page: 114,
      columns: [{ label: 'Group' }, { label: 'Members', recall: true }],
      rows: [
        ['Water-soluble antioxidants', 'Sodium bisulfate (as printed), sodium metabisulfite, sodium thiosulfate, thiourea'],
        ['Oil-soluble antioxidants (parenterals in fixed oils)', 'Tocopherol, ascorbyl palmitate, butylated hydroxyanisole (BHA), butylated hydroxytoluene (BHT)'],
        ['Synergists (enhance antioxidants by presence alone)', 'Citric acid, lecithin, glycerin, phosphoric acid, PEG, propylene glycol']
      ]
    },
    {
      type: 'table',
      id: 'preservative-groups',
      title: 'Preservatives',
      page: 115,
      columns: [{ label: 'Group' }, { label: 'Members', recall: true }],
      rows: [
        ['General preservatives', 'Phenol, boric acid, formic acid, benzalkonium chloride, phenylmercuric nitrate'],
        ['Against molds and fungi', 'Sorbic acid, benzoic acid, salicylic acid, parabens (butylparaben, propylparaben)'],
        ['Antibacterial', 'Formic acid']
      ]
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Oil-soluble antioxidants are used in <b>parenteral solutions in fixed oils</b>.', page: 114 },
        { html: 'A synergist boosts an antioxidant by its <b>presence alone</b>.', page: 114 },
        { html: 'Parabens are found in <b>syrups and some topical preparations</b>.', page: 115 }
      ]
    }
  ],
  full: [
    {
      id: 'antioxidants',
      title: 'Antioxidants and synergists',
      page: 114,
      official: 'USP 38 / NF 33',
      groups: [
        ['Role', [
          'Antioxidants protect the formulation from oxidative degradation (see <a href="@ch02/antioxidants#antioxidant-basics">2.5 Antioxidants</a>).',
          'Synergists are excipients that enhance the effect of antioxidants by their presence alone.'
        ]],
        ['Water-soluble antioxidants', [
          'Sodium bisulfate, as printed (see the note).',
          'Sodium metabisulfite (see <a href="@ch02/antioxidants#bisulfite">2.5 Bisulfite</a>).',
          'Sodium thiosulfate (see <a href="@ch02/antioxidants#nitrogen-thiosulfate-nitrite">2.5 Thiosulfate</a>).',
          'Thiourea.'
        ], [{ type: 'booknote', id: 'bisulfate-note', html: 'This list prints “sodium bisulfate”. Section 2.5 (p. 35) names sodium bisulfite, with metabisulfite, as the antioxidant. The site keeps the printed name, and no question tests it.', page: 114 }]],
        ['Oil-soluble antioxidants', [
          'Used in parenteral solutions whose solvents are fixed oils.',
          'Tocopherol, ascorbyl palmitate, butylated hydroxyanisole (BHA) and butylated hydroxytoluene (BHT).'
        ]],
        ['Synergists', [
          'Citric acid, lecithin, glycerin, phosphoric acid, PEG and propylene glycol.'
        ]]
      ]
    },
    {
      id: 'preservatives',
      title: 'Preservatives',
      page: 115,
      groups: [
        ['Role and examples', [
          'Preservatives prevent microbial growth and stop large-scale chemical changes in a formulation.',
          'Examples (USP 38 / NF 33): phenol, boric acid, formic acid, benzalkonium chloride and phenylmercuric nitrate (see <a href="@ch02/official-acids#boric-acid">Boric acid</a>).',
          'Formic acid shows antibacterial properties as a preservative.'
        ]],
        ['Against molds and fungi', [
          'Sorbic acid, benzoic acid and salicylic acid (USP 38 / NF 33).',
          'The parabens (butylparaben and propylparaben), found in syrups and some topical preparations; they also protect products against molds.'
        ]]
      ]
    }
  ],
  summary: [
    'Antioxidants stop oxidative degradation; synergists boost them by presence alone.',
    'Water-soluble: sodium bisulfate (as printed), metabisulfite, thiosulfate, thiourea. Oil-soluble (fixed-oil parenterals): tocopherol, ascorbyl palmitate, BHA, BHT.',
    'Synergists: citric acid, lecithin, glycerin, phosphoric acid, PEG, propylene glycol.',
    'Preservatives: phenol, boric and formic acid, benzalkonium chloride, phenylmercuric nitrate. Against molds: sorbic, benzoic, salicylic acids, parabens.'
  ],
  rapid: [
    ['Where oil-soluble antioxidants are used', 'parenteral solutions with fixed-oil solvents', 114],
    ['Oil-soluble antioxidants', 'tocopherol, ascorbyl palmitate, BHA, BHT', 114],
    ['Antioxidant synergists', 'citric acid, lecithin, glycerin, phosphoric acid, PEG, propylene glycol', 114],
    ['Preservatives against molds and fungi', 'sorbic, benzoic and salicylic acids; parabens', 115],
    ['Preservative with antibacterial properties', 'formic acid', 115]
  ],
  questions: [
    ['ch09-ap-oil', 'r', 114, 'Which antioxidant is oil-soluble?', ['Butylated hydroxytoluene (BHT)', 'It is on the oil-soluble list (p. 114).'], ['Sodium metabisulfite', 'It is water-soluble (p. 114).'], ['Thiourea', 'It is water-soluble (p. 114).'], ['Sodium thiosulfate', 'It is water-soluble (p. 114).']],
    ['ch09-ap-fixed-oil', 'r', 114, 'Which antioxidant group does the book name for parenteral solutions that use a fixed oil as solvent?', ['Oil-soluble antioxidants such as tocopherol', 'The book ties oil-soluble antioxidants to fixed-oil parenterals (p. 114).'], ['Water-soluble antioxidants such as thiourea', 'The book ties oil-soluble antioxidants to fixed-oil parenterals (p. 114).'], ['Synergists alone', 'Synergists only enhance antioxidants (p. 114).'], ['Dispersants such as darvan', 'Dispersants raise zeta potential (p. 114).']],
    ['ch09-ap-synergist', 'r', 114, 'What is a synergist?', ['An excipient that enhances antioxidants by its presence alone', 'This is the book’s definition (p. 114).'], ['A preservative against molds', 'Sorbic and benzoic acids do this (p. 115).'], ['An agent that increases zeta potential', 'That is a dispersant (p. 114).'], ['An agent that increases the viscosity of the continuous phase', 'That is a suspending agent (p. 113).']],
    ['ch09-ap-synergist-ex', 'r', 114, 'Which excipient is listed as an antioxidant synergist?', ['Citric acid', 'It heads the synergist list (p. 114).'], ['Tocopherol', 'It is an oil-soluble antioxidant (p. 114).'], ['Sorbic acid', 'It is a preservative against molds and fungi (p. 115).'], ['Sodium metabisulfite', 'It is a water-soluble antioxidant (p. 114).']],
    ['ch09-ap-mold', 'r', 115, 'Which group does the book say works against molds and fungi?', ['Sorbic acid, benzoic acid, salicylic acid and the parabens', 'This is the book’s list (p. 115).'], ['Tocopherol and ascorbyl palmitate', 'These are oil-soluble antioxidants (p. 114).'], ['Citric acid and lecithin', 'These are synergists (p. 114).'], ['Darvan and daxads', 'These are dispersants (p. 114).']],
    ['ch09-ap-parabens', 'r', 115, 'Where are the parabens found, according to the book?', ['In syrups and some topical preparations', 'This is the book’s statement (p. 115).'], ['Only in injections', 'The book names syrups and topical preparations (p. 115).'], ['In fixed-oil parenterals as antioxidants', 'Oil-soluble antioxidants serve those (p. 114).'], ['In tablets as glidants', 'Glidants include talc and colloidal silica (p. 121).']]
  ]
};
