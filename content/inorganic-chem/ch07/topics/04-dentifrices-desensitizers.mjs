/* 7.4 Dentifrices, pumice and desensitizers. Source: pp. 98–99. */
export default {
  slug: 'dentifrices-desensitizers',
  number: '7.4',
  title: 'Dentifrices, pumice and desensitizers',
  pages: [98, 99],
  intro: { html: 'Dentifrices clean and polish natural teeth. Pumice is the official dental abrasive. Desensitizing agents stop hot and cold from reaching the tooth nerve.', page: 98 },
  quick: [
    {
      type: 'table',
      id: 'dentifrice-parts',
      title: 'Dentifrices and pumice',
      page: [98, 99],
      columns: [{ label: 'Item' }, { label: 'Details', recall: true }],
      rows: [
        ['Bulk dentifrice powder', 'Soap or detergent, a mild abrasive and an anticariogenic agent'],
        ['Polishing agents', 'Silicas and calcium biphosphate'],
        ['Other toothpaste dentifrices', 'Green tea bioflavonoid zinc ascorbate, sodium bicarbonate, hydrated silica gel'],
        ['Pumice: origin', 'Volcanic; mainly complex silicates of aluminum, potassium and sodium'],
        ['Pumice: grades', 'Pumice flour (superfine), fine pumice, coarse pumice'],
        ['Pumice: official category', 'Dental abrasive']
      ]
    },
    {
      type: 'table',
      id: 'desensitizers',
      title: 'Desensitizing agents',
      page: 99,
      columns: [{ label: 'Agent' }, { label: 'How it works', recall: true }],
      rows: [
        ['Strontium chloride (Sensodyne)', 'Blocks the tiny crevices (microtubules), so heat and cold cannot reach the nerve'],
        ['Potassium nitrate', 'Blocks the whole pain transmission mechanism between tooth nerve cells'],
        ['Potassium citrate', 'Same mechanism as potassium nitrate']
      ]
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Pumice is practically <b>insoluble in water</b> and <b>not attacked by acids</b>.', page: 99 },
        { html: 'Strontium chloride <b>blocks microtubules</b>; potassium nitrate and citrate <b>block pain transmission</b>.', page: 99 },
        { html: 'Dentifrices may or may not contain fluoride.', page: 98 }
      ]
    }
  ],
  full: [
    {
      id: 'dentifrices',
      title: 'Dentifrices',
      page: 98,
      groups: [
        ['Composition', [
          'Dentifrices may be a bulk powder, usually with a soap or detergent, a mild abrasive and an anticariogenic agent, to clean and polish natural teeth.',
          'They may or may not contain fluoride, and polishing agents such as silicas and calcium biphosphate.',
          'Other dentifrices usually found in toothpastes: green tea bioflavonoid zinc ascorbate, sodium bicarbonate and hydrated silica gel.'
        ]]
      ]
    },
    {
      id: 'pumice',
      title: 'Pumice',
      page: [98, 99],
      official: 'USP 38 / NF 33',
      groups: [
        ['Nature and properties', [
          ['Synonyms: pumice stone, piedra pomez.', 98],
          ['Of volcanic origin, made chiefly of complex silicates of aluminum, potassium and sodium.', 98],
          ['Very light, hard, rough, porous grayish masses, or a gritty gray powder.', 99],
          ['Grades of fineness: pumice flour (superfine pumice), fine pumice and coarse pumice.', 99],
          ['Odorless and tasteless, stable in air, practically insoluble in water and not attacked by acids.', 99],
          ['Official category: dental abrasive.', 99]
        ]]
      ]
    },
    {
      id: 'desensitizing',
      title: 'Desensitizing agents',
      page: 99,
      groups: [
        ['Agents', [
          'Desensitizing agents reduce the sensitivity of the teeth.',
          'Strontium chloride in Sensodyne blocks tiny crevices called microtubules, so heat and cold sensations cannot reach the tooth nerve (see <a href="@ch03/nonessential-silver-to-strontium#nickel-strontium">3.6 Strontium</a>).',
          'A study by Sharma et al. found that toothpastes and mouthwashes with potassium nitrate significantly reduced dentin hypersensitivity, by blocking the whole pain transmission mechanism between tooth nerve cells.',
          'Potassium citrate works by the same mechanism as potassium nitrate.',
          'Zinc chloride is also a dentin desensitizer (see <a href="@ch06/astringents#zinc-silver-astringents">6.6 Zinc chloride</a>).'
        ], [{ type: 'booknote', id: 'sncl2-note', html: 'The book names the Sensodyne agent strontium chloride but prints the formula SnCl<sub>2</sub>, which is stannous chloride. Page 52 writes strontium chloride as SrCl<sub>2</sub>. The site keeps the name, and no question tests the formula.', page: 99 }]]
      ]
    }
  ],
  summary: [
    'Bulk dentifrice: soap or detergent, mild abrasive, anticariogenic agent; polishers are silicas and calcium biphosphate.',
    'Pumice (piedra pomez): volcanic aluminum, potassium and sodium silicates; flour, fine and coarse grades; insoluble in water, acid-resistant; official dental abrasive.',
    'Strontium chloride (Sensodyne) plugs microtubules. Potassium nitrate and potassium citrate block pain transmission.'
  ],
  rapid: [
    ['Bulk dentifrice powder contents', 'soap or detergent, mild abrasive, anticariogenic agent', 98],
    ['Dentifrice polishing agents', 'silicas, calcium biphosphate', 98],
    ['Pumice synonyms', 'pumice stone, piedra pomez', 98],
    ['Pumice official category', 'dental abrasive', 99],
    ['Desensitizer in Sensodyne (as named)', 'strontium chloride', 99]
  ],
  questions: [
    ['ch07-dp-pumice-origin', 'r', 98, 'What is pumice?', ['A volcanic substance made chiefly of complex silicates of aluminum, potassium and sodium', 'This is the book’s definition (p. 98).'], ['A form of calcium phosphate', 'Enamel is mostly calcium phosphate (p. 96).'], ['A magnesium silicate also called French chalk', 'That is talc (p. 82).'], ['A hydrated silica gel', 'Hydrated silica gel is a separate toothpaste ingredient (p. 98).']],
    ['ch07-dp-pumice-grades', 'r', 99, 'What grades of pumice does the book list?', ['Pumice flour (superfine), fine and coarse', 'These are the three grades (p. 99).'], ['Light and heavy', 'Light and heavy are kinds of magnesium oxide (p. 73).'], ['Sublimed and precipitated', 'These are forms of sulfur (p. 90).'], ['Gel and dried gel', 'These are forms of aluminum hydroxide (p. 71).']],
    ['ch07-dp-pumice-props', 'u', 99, 'Which property of pumice does the book give?', ['Practically insoluble in water and not attacked by acids', 'These are among its properties (p. 99).'], ['Freely soluble in water', 'Pumice is practically insoluble (p. 99).'], ['A bitter salty taste', 'That is stannous fluoride; pumice is tasteless (pp. 98–99).'], ['Easily dissolved by acids', 'Pumice is not attacked by acids (p. 99).']],
    ['ch07-dp-sensodyne', 'u', 99, 'How does the desensitizer in Sensodyne work, according to the book?', ['It blocks tiny crevices (microtubules), so heat and cold cannot reach the nerve', 'This is the book’s mechanism (p. 99).'], ['It blocks the whole pain transmission mechanism between nerve cells', 'That is potassium nitrate (p. 99).'], ['It kills plaque bacteria', 'Antimicrobials such as triclosan do this (p. 95).'], ['It removes tartar', 'Formed tartar cannot be removed by toothpaste agents (p. 95).']],
    ['ch07-dp-kno3', 'a', 99, 'A patient has dentin hypersensitivity. Which ingredient did the Sharma et al. study find significantly reduced it?', ['Potassium nitrate', 'The study the book cites found this (p. 99).'], ['Tetrasodium pyrophosphate', 'It is an anti-tartar agent (p. 95).'], ['Pumice', 'Pumice is a dental abrasive (p. 99).'], ['Sodium lauryl sulfate', 'It is a surfactant and foaming agent (p. 95).']],
    ['ch07-dp-citrate', 'r', 99, 'Which agent works by the same mechanism as potassium nitrate?', ['Potassium citrate', 'The book states this (p. 99).'], ['Strontium chloride', 'It blocks microtubules instead (p. 99).'], ['Zinc citrate', 'Zinc citrate is a bacteriostatic antimicrobial (p. 95).'], ['Sodium citrate', 'Sodium citrate is an anticoagulant and bicarbonate restorer (p. 65).']]
  ]
};
