/* 6.4 Oxidative antimicrobials. Source: pp. 86–89. */
const S = (n) => `<sub>${n}</sub>`;
export default {
  slug: 'oxidative-antimicrobials',
  number: '6.4',
  title: 'Oxidative antimicrobials',
  pages: [86, 89],
  intro: { html: 'These agents kill microbes by oxidation or chlorination. Hydrogen peroxide and permanganate release oxygen; hypochlorites and chloramines act through hypochlorous acid; iodine is a mild oxidizer.', page: 86 },
  quick: [
    {
      type: 'table',
      id: 'oxidizers',
      title: 'Oxidative antimicrobial products',
      page: [86, 89],
      columns: [{ label: 'Agent' }, { label: 'Also called', recall: true }, { label: 'Main uses', recall: true }],
      rows: [
        ['Hydrogen peroxide', 'Aqua oxigenada, aqua oxinada', 'Mild antiseptic on open tissue; 20-volume bleach; wound cleanser; diluted mouthwash; half-strength douche'],
        ['Potassium permanganate', 'Mineral chameleon', 'Bacterial and fungal dermatitis; antidote for plant and animal toxins; 1:10,000 wet dressings'],
        ['Sodium hypochlorite solution', 'Dakin’s solution, chlorinated soda solution', 'Disinfectant and laundry bleach; disinfects areas, instruments, utensils'],
        ['Diluted hypochlorite solution', 'None given', 'Antiseptic for pus-forming wounds; irrigation; antifungal footbath'],
        ['Chlorinated lime', 'Bleaching powder, chloride of lime', 'Disinfects swimming pools and sterile rooms; bleach'],
        ['Chloramines', 'None given', 'Disinfect and purify drinking water'],
        ['Iodine solution and tincture', 'Iodinum, jodum', 'Skin antiseptic before surgery; antibacterial, antifungal; tincture disinfects water'],
        ['Povidone iodine', 'An iodophor', 'Same uses as iodine; gargles for Vincent’s angina']
      ]
    },
    {
      type: 'numbers',
      id: 'iodine-strength',
      items: [
        { n: '1.8–2.2 g', label: 'Iodine per 100 mL of iodine solution or tincture', page: 89 },
        { n: '2.1–2.6 g', label: 'Sodium iodide per 100 mL', page: 89 },
        { n: 'About 50%', label: 'Alcohol in the tincture’s final solvent', page: 89 },
        { n: '1:10,000', label: 'Permanganate wet dressing strength', page: 87 }
      ]
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Dry potassium permanganate forms <b>explosive mixtures with charcoal</b> and <b>catches fire with glycerin</b>.', page: 87 },
        { html: 'Iodine solution and tincture have the <b>same strength</b>; only the solvent differs.', page: 89 },
        { html: 'Povidone iodine has <b>not</b> been shown to work as well as aqueous or alcoholic elemental iodine.', page: 89 }
      ]
    }
  ],
  full: [
    {
      id: 'hydrogen-peroxide',
      title: 'Hydrogen peroxide (H₂O₂)',
      page: [86, 87],
      official: 'USP 38 / NF 33',
      groups: [
        ['Keeping it stable', [
          ['Synonyms: aqua oxigenada, aqua oxinada. It decomposes easily (see <a href="@ch01/chalcogens-chromium#oxygen">1.8 Oxygen</a>).', 86],
          ['Keep it in a cool place, protected from light and dust.', 86],
          ['Store it in amber-colored bottles.', 86],
          ['Add preservatives such as acetanilide.', 87],
          ['It may be stabilized with an organic or inorganic acid, complexing agents or adsorbents.', 87]
        ]],
        ['Uses', [
          ['A mild oxidizing antiseptic once the solution touches open or abraded tissue, exposing it to the enzyme catalase.', 87],
          ['At 20 volumes, a hair and fabric bleach.', 87],
          ['Undiluted, an antiseptic and cleanser for wounds.', 87],
          ['Diluted with 1 part of water, a mouthwash or gargle for bacterial infections of the throat and mouth.', 87],
          ['At half strength, a vaginal douche.', 87]
        ]]
      ]
    },
    {
      id: 'permanganate',
      title: 'Potassium permanganate (KMnO₄)',
      page: 87,
      official: 'USP 38 / NF 33',
      groups: [
        ['Hazards', [
          'Synonym: mineral chameleon. A strong oxidizing agent, dry or in solution (see <a href="@ch01/manganese-iron-platinum#manganese-group">1.10 Manganese</a>).',
          'Dry, it forms explosive mixtures with charcoal and catches fire when mixed with glycerin. It also oxidizes alcohol.',
          'Caution: handle with great care, since contact with organic or readily oxidized substances, dry or in solution, can cause dangerous explosions.'
        ]],
        ['Action and uses', [
          'It acts by oxidizing protein or other bioorganic substances in neutral media; the released oxygen is the effective agent.',
          'As permanganate is reduced, manganese dioxide forms and leaves a brown stain on skin and tissue.',
          'Antibacterial and antifungal: for skin infections (dermatitis) from bacteria and fungi.',
          'An antidote for poisoning by plant and animal toxins.',
          'Wet dressings of a 1:10,000 solution for the vesicular (small-blister) stage of eczema, athlete’s foot and fungal infections elsewhere.'
        ]]
      ]
    },
    {
      id: 'chlorine-compounds',
      title: 'Hypochlorites and other chlorine compounds',
      page: 88,
      groups: [
        ['Sodium hypochlorite solutions (NaOCl) USP 38 / NF 33', [
          'Sodium hypochlorite solution: Dakin’s solution, chlorinated soda solution (see <a href="@ch01/halogens#hypochlorite">1.9 Hypochlorite</a>).',
          'Uses: a disinfectant and laundry bleach; a germicide for areas, instruments and utensils exposed to pathogens.',
          'Diluted hypochlorite solution: an antiseptic for pus-forming wounds and an irrigation for infections inside certain body openings.',
          'Diluted hypochlorite is also a footbath to prevent fungal infections.'
        ]],
        ['Chlorinated lime and chloramines', [
          `Chlorinated lime, printed Ca(ClO)${S(2)}: bleaching powder, chloride of lime, chemically calcium chloride hypochlorite.`,
          'Uses: a disinfectant in swimming pools and sterile rooms, and a bleaching agent.',
          'Chlorinated compounds act through HOCl: chlorine dissolved in neutral or acidic water forms hypochlorous acid.',
          'Chloramines (organic amines): disinfectants and purifiers of drinking water.',
          `Examples: monochloramine (NH${S(2)}Cl), dichloramine (NHCl${S(2)}) and nitrogen trichloride (NCl${S(3)}).`
        ], [{ type: 'booknote', id: 'lime-note', html: 'Page 19 prints calcium hypochlorite as CaOCl<sub>2</sub>; here chlorinated lime is printed Ca(ClO)<sub>2</sub> and called calcium chloride hypochlorite. The site keeps each as printed, and no question tests either formula.', page: 88 }]]
      ]
    },
    {
      id: 'iodine-compounds',
      title: 'Iodine-containing compounds',
      page: [88, 89],
      official: 'USP 38 / NF 33',
      groups: [
        ['Iodine solution and tincture', [
          ['Synonyms: iodinum, jodum (see <a href="@ch03/iodine#iodine-products-notes">3.3 Iodine products</a>).', 88],
          ['In water, iodine is a mild oxidizing agent. It oxidizes iron to ferrous iodide.', 89],
          ['Both contain the same amounts per 100 mL: 1.8 to 2.2 g iodine and 2.1 to 2.6 g sodium iodide.', 89],
          ['They differ in solvent: the solution uses purified water; the tincture’s final solvent is about 50% alcohol.', 89]
        ]],
        ['Uses', [
          ['Skin antiseptics before surgery; also antibacterial and antifungal agents.', 89],
          ['Diluted, they may be applied to wounds.', 89],
          ['Iodine tincture disinfects drinking water.', 89]
        ]],
        ['Povidone iodine', [
          ['A complex of iodine with povidone (polyvinylpyrrolidone). It is an iodophor: iodine complexed with a carrier organic molecule that solubilizes it.', 89],
          ['Same uses as iodine solution and tincture, but not shown to be as effective as aqueous or alcoholic elemental iodine.', 89],
          ['Used in gargles and mouthwashes for oral infections (Vincent’s angina).', 89]
        ]]
      ]
    }
  ],
  summary: [
    'Hydrogen peroxide: unstable, so cool, dark, amber bottles, acetanilide. Acts on open tissue via catalase; 20 volumes bleaches; 1:1 dilution is a gargle.',
    'Potassium permanganate (mineral chameleon): explosive with charcoal, fire with glycerin; released oxygen acts; brown manganese dioxide stain; 1:10,000 dressings.',
    'Dakin’s solution (sodium hypochlorite): disinfectant, bleach. Chlorinated lime: pools, sterile rooms. Chlorine compounds act through HOCl; chloramines purify water.',
    'Iodine solution and tincture: same strength, water vs about 50% alcohol. Povidone iodine (iodophor) is less proven.'
  ],
  rapid: [
    ['20-volume hydrogen peroxide use', 'hair and fabric bleach', 87],
    ['Hydrogen peroxide preservative example', 'acetanilide', 87],
    ['Effective agent in permanganate action', 'released oxygen', 87],
    ['Diluted hypochlorite uses', 'antiseptic for pus-forming wounds, irrigation, antifungal footbath', 88],
    ['Chlorinated lime uses', 'disinfecting pools and sterile rooms; bleaching', 88],
    ['Chloramine examples', 'monochloramine, dichloramine, nitrogen trichloride', 88],
    ['Iodine reacts with iron to form', 'ferrous iodide', 89],
    ['Povidone', 'polyvinylpyrrolidone', 89],
    ['Povidone iodine oral use', 'gargles and mouthwashes for Vincent’s angina', 89]
  ],
  questions: [
    ['ch06-ox-h2o2-stable', 'r', 86, 'Which step helps keep hydrogen peroxide stable?', ['Storing it in amber bottles in a cool place away from light and dust', 'These are among the book’s stabilizing steps (p. 86).'], ['Storing it in clear bottles in sunlight', 'The book says protect it from light (p. 86).'], ['Mixing it with glycerin', 'Glycerin catches fire with permanganate, not a peroxide stabilizer (p. 87).'], ['Adding charcoal', 'Charcoal forms explosive mixtures with permanganate (p. 87).']],
    ['ch06-ox-catalase', 'r', 87, 'When does hydrogen peroxide act as a mild oxidizing antiseptic?', ['When it touches open or abraded tissue, exposing it to catalase', 'This is the book’s explanation (p. 87).'], ['Only on intact skin', 'The action begins on open or abraded tissue (p. 87).'], ['Only at 20 volumes', 'At 20 volumes it is a hair and fabric bleach (p. 87).'], ['Only when mixed with sodium iodide', 'Sodium iodide is in iodine solution and tincture (p. 89).']],
    ['ch06-ox-gargle', 'u', 87, 'How is hydrogen peroxide used for bacterial throat infections?', ['Diluted with 1 part of water, as a mouthwash or gargle', 'This is the book’s use (p. 87).'], ['Undiluted, as a gargle', 'Undiluted, it is for cleaning wounds (p. 87).'], ['At 20 volumes', '20 volumes is a hair and fabric bleach (p. 87).'], ['As a 1:10,000 solution', '1:10,000 is a permanganate wet dressing (p. 87).']],
    ['ch06-ox-kmno4-hazard', 'u', 87, 'What happens when dry potassium permanganate meets glycerin?', ['The mixture catches fire', 'The book warns that it produces fire with glycerin (p. 87).'], ['The permanganate decomposes in light', 'Light protection is a hydrogen peroxide concern (p. 86).'], ['It releases chlorine gas', 'Chlorine compounds act through HOCl (p. 88).'], ['There is no danger', 'The book calls for great care in handling it (p. 87).']],
    ['ch06-ox-kmno4-stain', 'u', 87, 'Why does potassium permanganate leave a brown stain on the skin?', ['Manganese dioxide forms as the permanganate is reduced', 'This is the book’s explanation (p. 87).'], ['Free silver is deposited under the skin', 'That is argyria from silver (p. 90).'], ['Ferric oxide is released', 'Ferric oxide colors calamine pink (p. 83).'], ['Iodine oxidizes iron', 'Iodine oxidizes iron to ferrous iodide (p. 89).']],
    ['ch06-ox-dakin', 'r', 88, 'What is Dakin’s solution?', ['Sodium hypochlorite solution', 'The book gives this synonym (p. 88).'], ['Chlorinated lime', 'Chlorinated lime is bleaching powder (p. 88).'], ['Aluminum acetate solution', 'That is Burow’s solution (p. 93).'], ['Potassium permanganate', 'That is mineral chameleon (p. 87).']],
    ['ch06-ox-hocl', 'r', 88, 'What gives chlorinated compounds their antimicrobial action?', ['Hypochlorous acid (HOCl), formed when chlorine dissolves in neutral or acidic water', 'This is the book’s explanation (p. 88).'], ['Hydrochloric acid from hydrolysis', 'HCl from hydrolysis is why aluminum chloride damaged clothing (p. 92).'], ['Released oxygen', 'Released oxygen is permanganate’s effective agent (p. 87).'], ['Metal ion complexation', 'That is protein precipitation (p. 86).']],
    ['ch06-ox-iodine-solvent', 'u', 89, 'How do iodine solution and iodine tincture differ?', ['In solvent: purified water versus about 50% alcohol', 'This is the only difference the book gives (p. 89).'], ['In iodine content', 'Both contain the same concentrations (p. 89).'], ['Only the solution contains sodium iodide', 'Both contain sodium iodide (p. 89).'], ['The tincture is a povidone complex', 'Povidone iodine is a separate iodophor (p. 89).']],
    ['ch06-ap-kmno4', 'ap', 87, 'How much potassium permanganate is in 1 L of a 1:10,000 wet dressing?', ['100 mg', '1 g in 10,000 mL is 0.1 g (100 mg) in 1000 mL (p. 87).'], ['10 mg', 'That would be 1:100,000 (p. 87).'], ['1 g', 'That would be 1:1,000 (p. 87).'], ['10 g', 'That would be 1:100 (p. 87).']],
    ['ch06-ev-pvp', 'ev', 89, 'A clinic replaces iodine tincture with povidone iodine, saying it kills microbes better. The best judgment of this claim is:', ['Unsupported: povidone iodine has not been shown to work as well as aqueous or alcoholic elemental iodine', 'Stated for povidone iodine (p. 89).'], ['Correct, because iodophors release more iodine', 'The book says the reverse has not been shown (p. 89).'], ['Correct, because the tincture contains no iodine', 'The tincture holds 1.8–2.2 g iodine per 100 mL (p. 89).'], ['Irrelevant, because neither is an antiseptic', 'Both are used as antiseptics (p. 89).']]
  ]
};
