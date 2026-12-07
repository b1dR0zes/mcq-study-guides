/* 7.3 Anticaries fluorides. Source: pp. 97–98. */
const S = (n) => `<sub>${n}</sub>`;
export default {
  slug: 'anticaries-fluorides',
  number: '7.3',
  title: 'Anticaries fluorides',
  pages: [97, 98],
  intro: { html: 'Fluoride reaches the teeth from inside the body or from the surface. Water fluoridation is the easiest route. Sodium fluoride and stannous fluoride are the two official topical agents.', page: 97 },
  quick: [
    {
      type: 'diagram',
      id: 'fluoride-scale',
      art: 'fluoride',
      title: 'Fluoride levels to know',
      page: 97,
      caption: 'Toothpaste level from p. 95; water levels from p. 97. Log scale, so each step is ten times the last.',
      labels: { paste: '1000–1500 ppm: adult toothpaste', water: '0.7–1 ppm: fluoridation target for water', fluorosis: 'Above 2 ppm in drinking water: fluorosis usually occurs' }
    },
    {
      type: 'numbers',
      id: 'fluoride-numbers',
      items: [
        { n: '0.7–1 ppm', label: 'Fluoride target in fluoridated public water', page: 97 },
        { n: '2.2 mg', label: 'Average daily NaF intake from six glasses of fluoridated water', page: 97 },
        { n: '2–5 g', label: 'Lethal adult dose of sodium fluoride', page: 97 },
        { n: '2%', label: 'Topical solution strength for both NaF and SnF₂', page: 98 }
      ]
    },
    {
      type: 'table',
      id: 'naf-vs-snf2',
      title: 'Sodium fluoride vs stannous fluoride',
      page: 98,
      columns: [{ label: 'Point' }, { label: `Sodium fluoride (NaF)`, recall: true }, { label: `Stannous fluoride (SnF${S(2)})`, recall: true }],
      rows: [
        ['Appearance', 'White odorless powder', 'White crystalline powder; bitter salty taste'],
        ['Solubility', 'Soluble in water; insoluble in alcohol', 'Freely soluble in water; practically insoluble in alcohol, ether, chloroform'],
        ['Topical solution', '2% aqueous solution', 'Freshly prepared 2% solution'],
        ['Schedule', 'Four treatments days apart from age 3; more at ages 7, 11 and 13', 'One application per treatment, every 6 to 12 months, on brushed, dry teeth']
      ]
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Systemic (swallowed) fluoride can be deposited <b>only in teeth still forming in children</b>.', page: 97 },
        { html: 'Stannous fluoride needs <b>one application</b> per treatment; sodium fluoride needs a <b>series of four</b>.', page: 98 },
        { html: 'Stannous fluoride goes on <b>brushed, dry</b> teeth.', page: 98 }
      ]
    }
  ],
  full: [
    {
      id: 'fluoride-delivery',
      title: 'How fluoride reaches the teeth',
      page: 97,
      groups: [
        ['Systemic and topical', [
          'Fluoride is delivered systemically or topically to help prevent caries.',
          'Systemic fluoride from swallowed sources is in the blood serum and can be deposited only in teeth that are forming in children.',
          'Topical fluoride comes from community water, processed foods, beverages, toothpastes, mouthrinses, gels, foams and varnishes.'
        ]],
        ['Water fluoridation', [
          'The most convenient dosage form is fluoridating the public water supply, usually with sodium fluoride or a fluorosilicate, to 0.7 to 1 ppm fluoride.',
          'That equals an average daily intake of 2.2 mg NaF, based on six glasses of water a day.'
        ]],
        ['How fluoride works', [
          'The book says fluoride reduces caries “by demineralization and remineralizing carious lesions”.',
          'With enough fluoride, calcium and phosphate around the teeth during an acid attack, less mineral moves out of the teeth, so they resist caries.'
        ], [{ type: 'booknote', id: 'demin-note', html: 'The book says fluoride reduces caries “by demineralization”, yet the next sentence says fluoride reduces mineral loss from teeth. “Demineralization” may be a misprint. No question tests it.', page: 97 }]]
      ]
    },
    {
      id: 'topical-fluorides',
      title: 'Official topical fluorides',
      page: 98,
      official: 'USP 38 / NF 33',
      groups: [
        ['Sodium fluoride (NaF)', [
          'A white odorless powder, soluble in water but insoluble in alcohol (see <a href="@ch01/halogens#fluorine">1.9 Fluorine</a> and <a href="@ch03/nonessential-fluoride-to-aluminum#fluoride-bromide">3.5 Fluoride</a>).',
          'Printed as the sole official dental topical prophylactic, as a 2% aqueous solution.',
          'Usual procedure: four treatments several days apart, starting at age 3 for the deciduous teeth.',
          'Further applications at ages 7, 11 and 13, as the permanent teeth erupt.'
        ], [{ type: 'booknote', id: 'sole-note', html: 'The book calls sodium fluoride “the sole official dental topical prophylactic”, yet the next entry lists stannous fluoride (USP 38 / NF 33) for topical fluoride treatment. The site keeps both as printed, and no question tests “sole official”.', page: 98 }]],
        [`Stannous fluoride (SnF${S(2)})`, [
          'A white crystalline powder with a bitter salty taste (see <a href="@ch01/boron-carbon#tin-lead">1.6 Tin</a>).',
          'Like sodium fluoride, freely soluble in water; practically insoluble in alcohol, ether and chloroform.',
          'A freshly prepared 2% solution applied every 6 to 12 months is widely used for topical fluoride treatment.',
          'Unlike sodium fluoride, it needs only one application per treatment, applied to brushed, dry teeth.'
        ], [{ type: 'booknote', id: 'melt-note', html: 'The book prints that stannous fluoride “melts at about 2.3 °C”, which would make it liquid at room temperature, unlike the crystalline powder it describes. The site does not repeat the figure, and no question tests it.', page: 98 }]]
      ]
    }
  ],
  summary: [
    'Systemic fluoride deposits only in forming teeth of children; topical sources include water, foods, toothpastes, rinses, gels, foams, varnishes.',
    'Water fluoridation (NaF or a fluorosilicate) to 0.7 to 1 ppm gives about 2.2 mg NaF a day.',
    'Enough fluoride, calcium and phosphate during an acid attack means less mineral loss.',
    'NaF 2%: four treatments from age 3, then ages 7, 11, 13. SnF₂ 2% (fresh): one application every 6 to 12 months on brushed, dry teeth.'
  ],
  rapid: [
    ['Most convenient fluoride dosage form', 'fluoridation of the public water supply', 97],
    ['Compounds added to fluoridate water', 'sodium fluoride or a fluorosilicate', 97],
    ['Topical fluoride sources', 'water, processed foods, beverages, toothpastes, mouthrinses, gels, foams, varnishes', 97],
    ['NaF topical solution strength', '2% aqueous', 98],
    ['Ages for later NaF applications', '7, 11 and 13', 98],
    ['SnF₂ treatment interval', 'every 6 to 12 months', 98]
  ],
  questions: [
    ['ch07-af-systemic', 'r', 97, 'Where can systemic (swallowed) fluoride be deposited?', ['Only in teeth that are still forming in children', 'This is the book’s limit (p. 97).'], ['In the enamel surface of adult teeth', 'The book says only teeth forming in children (p. 97).'], ['In dental plaque', 'The book says only teeth forming in children (p. 97).'], ['In the tooth pulp', 'The book says only teeth forming in children (p. 97).']],
    ['ch07-af-water', 'r', 97, 'To what fluoride level is public water usually fluoridated?', ['0.7 to 1 ppm', 'This is the book’s target (p. 97).'], ['2 ppm', 'Above 2 ppm, fluorosis usually occurs (p. 97).'], ['1000 to 1500 ppm', 'That is the adult toothpaste range (p. 95).'], ['2%', '2% is the topical solution strength (p. 98).']],
    ['ch07-af-lethal', 'r', 97, 'What is the lethal adult dose of sodium fluoride?', ['2 to 5 g', 'This is the book’s figure (p. 97).'], ['2.2 mg', '2.2 mg is the average daily intake (p. 97).'], ['A 2% solution', 'That is the topical solution strength (p. 98).'], ['1 ppm', '1 ppm is a water fluoride level (p. 97).']],
    ['ch07-af-accident', 'r', 97, 'What effect is expected from a short-term accidental rise in water fluoride?', ['Little or no effect, since fluorosis needs excess intake during tooth development over a long period', 'This is the book’s reasoning (p. 97).'], ['Widespread fluorosis in adults', 'Fluorosis comes from long excess intake while teeth develop (p. 97).'], ['Lethal poisoning', 'The lethal adult dose is 2 to 5 g of NaF (p. 97).'], ['Permanent caries protection', 'The book expects little or no effect (p. 97).']],
    ['ch07-af-naf-schedule', 'r', 98, 'What is the usual topical sodium fluoride schedule?', ['Four treatments several days apart from age 3, then more at ages 7, 11 and 13', 'This is the book’s procedure (p. 98).'], ['One application every 6 to 12 months', 'That is stannous fluoride (p. 98).'], ['A single application for life', 'The book gives a series of four treatments (p. 98).'], ['Daily applications from birth', 'The book starts at age 3 (p. 98).']],
    ['ch07-af-snf2-once', 'u', 98, 'How does stannous fluoride treatment differ from sodium fluoride treatment?', ['It needs only one application per treatment, on brushed, dry teeth', 'This is the book’s contrast (p. 98).'], ['It needs a series of four treatments', 'That is sodium fluoride (p. 98).'], ['It is applied to wet teeth', 'It is applied to brushed, dry teeth (p. 98).'], ['It is insoluble in water', 'It is freely soluble in water (p. 98).']],
    ['ch07-af-snf2-props', 'r', 98, 'What are stannous fluoride’s appearance and taste?', ['A white crystalline powder with a bitter salty taste', 'This is the book’s description (p. 98).'], ['A white odorless powder', 'That describes sodium fluoride (p. 98).'], ['Light, porous grayish masses', 'That describes pumice (p. 99).'], ['A pink powder', 'Calamine is pink (p. 83).']],
    ['ch07-af-minerals', 'u', 97, 'Why are teeth less prone to caries when enough fluoride, calcium and phosphate surround them during an acid attack?', ['Less mineral moves out of the teeth', 'This is the book’s explanation (p. 97).'], ['Fluoride kills all mouth bacteria', 'The book’s reason is reduced mineral loss (p. 97).'], ['Tartar forms a protective layer', 'The book’s reason is reduced mineral loss (p. 97).'], ['The enamel becomes chalky', 'Chalky enamel is a sign of fluorosis (p. 97).']],
    ['ch07-ap-snf2', 'ap', 98, 'A dentist applies stannous fluoride topically. The correct technique is:', ['A freshly prepared 2% solution, one application on brushed, dry teeth, every 6 to 12 months', 'Stated for stannous fluoride (p. 98).'], ['A series of four treatments a few days apart from age 3', 'That is the sodium fluoride schedule (p. 98).'], ['A 2% solution made weeks ahead and kept ready', 'Stannous ion oxidizes, so it must be freshly prepared (p. 18).'], ['Applied to wet teeth right after a meal', 'It goes on brushed, dry teeth (p. 98).']],
    ['ch07-ap-systemic', 'ap', 97, 'Which patient can still gain fluoride in the teeth from swallowed (systemic) fluoride?', ['A young child whose teeth are still forming', 'Systemic fluoride is deposited only in teeth still forming in children (p. 97).'], ['An adult with all permanent teeth erupted', 'Systemic fluoride reaches only forming teeth (p. 97).'], ['An elderly patient with gum recession', 'Systemic fluoride reaches only forming teeth (p. 97).'], ['Any patient, at any age', 'Only teeth still forming in children take it up (p. 97).']]
  ]
};
