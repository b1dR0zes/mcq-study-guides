/* 2.7 Water. Source: pp. 38–40. */
export default {
  slug: 'water',
  number: '2.7',
  title: 'Water',
  pages: [38, 40],
  intro: { html: 'Water is the main solvent in pharmacy and the most important vehicle for injections. The book lists seven natural waters and six official USP waters, each with its own purity and use.', page: 38 },
  quick: [
    {
      type: 'table',
      id: 'usp-waters',
      title: 'The official USP waters',
      page: [39, 40],
      columns: [{ label: 'Water' }, { label: 'Key facts', recall: true }, { label: 'Use', recall: true }],
      rows: [
        ['Purified water', 'Distillation or reverse osmosis', 'Ingredient of official preparations; tests and assays'],
        ['Water for Injection', 'Distillation or reverse osmosis; no added substances', 'Vehicle or solvent'],
        ['Bacteriostatic Water for Injection', 'Sterile; ≤ 30 mL vials or prefilled syringes; has antimicrobial agent(s)', 'Sterile vehicle for parenterals; “NOT FOR USE IN NEONATES”'],
        ['Sterile Water for Injection', 'Sterilized; no antimicrobial or other additive', 'All aqueous parenteral solutions, including animal assays'],
        ['Sterile Water for Irrigation', 'Sterilized Water for Injection; no additive', 'Irrigation; “For Irrigation only and not for Injection”'],
        ['Sterile Water for Inhalation', 'From Water for Injection, sterilized; no antimicrobial agent', 'Inhalation']
      ]
    },
    {
      type: 'table',
      id: 'natural-waters',
      title: 'Natural waters',
      page: 38,
      columns: [{ label: 'Water' }, { label: 'What it contains', recall: true }],
      rows: [
        ['Alkaline', 'Sodium and magnesium sulfates'],
        ['Carbonated', 'Carbon dioxide charged under pressure in the earth'],
        ['Chalybate', 'Iron; ferruginous taste'],
        ['Lithia', 'Occurs as carbonate or chloride'],
        ['Saline (“purgative”)', 'Magnesium and sodium sulfates with sodium chloride'],
        ['Sulfur', 'Hydrogen sulfide'],
        ['Siliceous', 'Very small amounts of soluble alkali silicates']
      ]
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Bacteriostatic Water for Injection must be labeled <b>“NOT FOR USE IN NEONATES”</b> because of the toxicity of its bacteriostat, benzyl alcohol.', page: 39 },
        { html: 'Sterile Water for Irrigation must be labeled <b>“For Irrigation only and not for Injection”</b>.', page: 40 },
        { html: 'Pure water is colorless in small amounts but <b>greenish blue</b> in deep layers.', page: 38 }
      ]
    }
  ],
  full: [
    {
      id: 'water-properties',
      title: 'Water as a solvent',
      page: 38,
      groups: [
        ['Why water dissolves so much', [
          'Small size, a strong permanent dipole, a high dielectric constant, and protons available for hydrogen bonding.'
        ]],
        ['Properties', [
          'Pure water is a tasteless, odorless, clear liquid, colorless in small amounts and greenish blue in deep layers.',
          'Its solvent power and physiological inertness make it an extremely important pharmaceutical agent.'
        ]]
      ]
    },
    {
      id: 'natural-waters-notes',
      title: 'Natural waters',
      page: 38,
      groups: [['Seven kinds', [
        'Alkaline waters: appreciable sodium and magnesium sulfates.',
        'Carbonated waters: charged with carbon dioxide under pressure while in the earth.',
        'Chalybate waters: iron in solution or suspension, with a ferruginous taste.',
        'Lithia waters: occur in the form of carbonate or chloride.',
        'Saline (“purgative”) waters: relatively large amounts of magnesium and sodium sulfates with sodium chloride.',
        'Sulfur waters: hydrogen sulfide.',
        'Siliceous waters: very small amounts of soluble alkali silicates.'
      ]]]
    },
    {
      id: 'usp-waters-notes',
      title: 'Official USP waters',
      page: [39, 40],
      groups: [
        ['Background', [
          ['Most liquid injections are quite dilute; water is the component in the highest proportion and the most important vehicle for parenterals.', 39],
          ['Water for compounding and for rinsing product contact surfaces must meet USP and other specifications for Water for Injection, made by distillation or reverse osmosis.', 39]
        ]],
        ['Purified water and Water for Injection', [
          ['Purified water: clear, colorless, odorless; purified by distillation or reverse osmosis. Used as an ingredient of official preparations and in tests and assays unless stated otherwise.', 39],
          ['Water for Injection: clear, colorless, odorless; purified by distillation or reverse osmosis; no added substances. A pharmaceutic aid as vehicle or solvent.', 39]
        ]],
        ['Bacteriostatic and Sterile Water for Injection', [
          ['Bacteriostatic Water for Injection: sterilized Water for Injection in prefilled syringes or vials of not more than 30 mL, with one or more antimicrobial agents. A sterile vehicle for parenterals.', 39],
          ['Its label must state “NOT FOR USE IN NEONATES”, because of problems with neonates and the toxicity of the bacteriostat benzyl alcohol.', 39],
          ['Sterile Water for Injection: clear, colorless, odorless; sterilized; no antimicrobial agent or other additive. For preparing all aqueous parenteral solutions, including those for animal assays.', 39]
        ]],
        ['Irrigation, inhalation and heavy water', [
          ['Sterile Water for Irrigation: sterilized Water for Injection with no antimicrobial agent or other substance. An irrigating solution; the label must say “For Irrigation only and not for Injection”.', 40],
          ['Sterile Water for Inhalation: made from Water for Injection, sterilized and suitably packaged, with no added antimicrobial agents.', 40],
          ['Heavy water is made up of isotopes of hydrogen (the book names deuterium and tritium).', 40]
        ]]
      ]
    }
  ],
  summary: [
    'Water dissolves well: small size, strong dipole, high dielectric constant, hydrogen bonding. Greenish blue in deep layers.',
    'Natural waters: alkaline, carbonated, chalybate (iron), lithia, saline (purgative), sulfur (H<sub>2</sub>S), siliceous.',
    'Purified water and Water for Injection: distillation or reverse osmosis; WFI has no additives.',
    'Bacteriostatic WFI: ≤ 30 mL, “NOT FOR USE IN NEONATES” (benzyl alcohol). Sterile Water for Irrigation: “not for Injection”.'
  ],
  rapid: [
    ['Four reasons water is a good solvent', 'small size, strong dipole, high dielectric constant, H-bonding', 38],
    ['Color of pure water in deep layers', 'greenish blue', 38],
    ['Chalybate water', 'contains iron; ferruginous taste', 38],
    ['“Purgative” waters', 'saline waters', 38],
    ['Sulfur waters contain', 'hydrogen sulfide', 38],
    ['Two ways to make Water for Injection', 'distillation or reverse osmosis', 39],
    ['Maximum vial size of Bacteriostatic WFI', '30 mL', 39],
    ['Bacteriostat toxic to neonates', 'benzyl alcohol', 39],
    ['Water for all aqueous parenteral solutions', 'Sterile Water for Injection', 39],
    ['Label of Sterile Water for Irrigation', '“For Irrigation only and not for Injection”', 40]
  ],
  questions: [
    ['ch02-wt-neonate', 'u', 39, 'Why must Bacteriostatic Water for Injection be labeled “NOT FOR USE IN NEONATES”?', ['Its bacteriostat, benzyl alcohol, caused toxicity problems in neonates', 'This is the book’s reason (p. 39).'], ['It is not sterile', 'It is prepared from sterilized Water for Injection (p. 39).'], ['It contains heavy water', 'The book does not say so (p. 39).'], ['It is hypertonic', 'The book gives benzyl alcohol toxicity as the reason (p. 39).']],
    ['ch02-wt-30ml', 'r', 39, 'Bacteriostatic Water for Injection comes in prefilled syringes or in vials of what size?', ['Not more than 30 mL', 'The book gives this limit (p. 39).'], ['Not more than 1000 mL', 'The book gives 30 mL (p. 39).'], ['Exactly 50 mL', 'The book gives not more than 30 mL (p. 39).'], ['Any size', 'The book sets a 30 mL limit (p. 39).']],
    ['ch02-wt-parenteral', 'r', 39, 'Which official water is used for aqueous parenteral solutions that need no antimicrobial agent or other additive?', ['Sterile Water for Injection', 'It is used to prepare all aqueous parenteral solutions (p. 39).'], ['Bacteriostatic Water for Injection', 'It contains antimicrobial agents (p. 39).'], ['Purified water', 'Purified water is for official preparations and tests, not stated as sterile (p. 39).'], ['Sterile Water for Irrigation', 'Its label says not for injection (p. 40).']],
    ['ch02-wt-chalybate', 'r', 38, 'Which natural water contains iron and has a ferruginous taste?', ['Chalybate water', 'The book describes chalybate water this way (p. 38).'], ['Lithia water', 'Lithia water contains lithium (p. 38).'], ['Siliceous water', 'Siliceous water has soluble alkali silicates (p. 38).'], ['Sulfur water', 'Sulfur water has hydrogen sulfide (p. 38).']],
    ['ch02-wt-solvent', 'r', 38, 'Which set of properties makes water a primary solvent?', ['Small size, strong permanent dipole, high dielectric constant, protons for hydrogen bonding', 'These are the four properties the book lists (p. 38).'], ['Large size, no dipole, low dielectric constant', 'These are the opposite of the book’s list (p. 38).'], ['Its greenish blue color in deep layers', 'Color is a property, not why it dissolves things (p. 38).'], ['Its content of deuterium and tritium', 'That describes heavy water (p. 40).']],
    ['ch02-ap-irrig', 'ap', 40, 'A surgical wound must be irrigated. Which official water is meant for this?', ['Sterile Water for Irrigation', 'It is labeled “For Irrigation only and not for Injection” (p. 40).'], ['Bacteriostatic Water for Injection', 'It is a sterile vehicle for parenterals (p. 39).'], ['Purified Water', 'It is an ingredient of official preparations and used in tests (p. 39).'], ['Sterile Water for Inhalation', 'It is for inhalation (p. 40).']]
  ]
};
