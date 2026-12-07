/* 8.5 Antidotes. Source: pp. 107–108. */
export default {
  slug: 'antidotes',
  number: '8.5',
  title: 'Antidotes',
  pages: [107, 108],
  intro: { html: 'An antidote counteracts a poison. It usually works in one of three ways: by producing other effects, by changing the poison chemically, or by stopping its absorption.', page: 107 },
  quick: [
    {
      type: 'diagram',
      id: 'antidote-diagram',
      art: 'antidotes',
      title: 'Three ways an antidote works',
      page: 107,
      caption: 'Simplified pictures.',
      labels: { physiological: 'Physiological', physiologicalText: 'Produces other effects', chemical: 'Chemical', chemicalText: 'Changes the chemical nature of the poison', mechanical: 'Mechanical', mechanicalText: 'Stops the poison being absorbed' }
    },
    {
      type: 'table',
      id: 'three-ways',
      title: 'Three ways antidotes work',
      columns: [{ label: 'Type' }, { label: 'How it works', recall: true }, { label: 'Book example', recall: true }],
      rows: [
        ['Physiological', 'Produces other effects', 'Sodium nitrite turns hemoglobin into methemoglobin, which binds cyanide'],
        ['Chemical', 'Changes the chemical nature of the poison', 'Sodium thiosulfate turns toxic cyanide into non-toxic thiocyanide'],
        ['Mechanical', 'Stops the poison being absorbed', 'Activated charcoal and kaolin adsorb it; magnesium sulfate and cupric sulfate precipitate it as insoluble salts']
      ],
      caption: 'All from p. 107. “Thiocyanide” is the book’s word.'
    },
    {
      type: 'table',
      id: 'four-agents',
      title: 'The four official antidotes',
      columns: [{ label: 'Agent' }, { label: 'Synonyms', recall: true, cls: 'syn' }, { label: 'Official category', recall: true }, { label: 'Page', cls: 'pgc' }],
      rows: [
        ['Sodium nitrite, NaNO<sub>2</sub>', 'natrium, nitrosum', 'Antidote to cyanide poisoning (2% solution, IV)', '107'],
        ['Sodium thiosulfate, Na<sub>2</sub>S<sub>2</sub>O<sub>3</sub>·5H<sub>2</sub>O', 'antichlor, hypo', 'Antidote for cyanide and iodine poisoning', '107–108'],
        ['Activated charcoal', 'carbon ligni', 'General purpose antidote', '108'],
        ['Cupric sulfate, CuSO<sub>4</sub>·5H<sub>2</sub>O', 'blue vitriol, blue stone, copper sulfate, caparrosa azul, piedra lapis', 'Antidote for phosphorus poisoning', '108']
      ]
    },
    {
      type: 'numbers',
      id: 'key-numbers',
      items: [
        { n: '2%', label: 'Sodium nitrite solution, given intravenously for cyanide poisoning', page: 107 },
        { n: '500–900 °C', label: 'Heating range, with steam, in the activation of charcoal', page: 108 },
        { n: '≈1000 m²', label: 'Surface area of 1 mL of finely divided activated charcoal', page: 108 },
        { n: '300 mg', label: 'Cupric sulfate as an emetic (10–30 mg as astringent or tonic)', page: 108 }
      ]
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Both nitrite and thiosulfate treat cyanide, but by different routes: nitrite is <b>physiological</b>, thiosulfate is <b>chemical</b>.', page: 107 },
        { html: '“Sodium hyposulfite” is a wrong name for thiosulfate. Real sodium hyposulfite is Na<sub>2</sub>S<sub>2</sub>O<sub>4</sub>.', page: 107 },
        { html: 'Thiosulfate also treats <b>iodine</b> poisoning; nitrite is listed for cyanide only.', page: '107–108' }
      ]
    }
  ],
  full: [
    {
      id: 'mechanisms',
      title: 'How antidotes act',
      page: 107,
      groups: [['Mechanisms', [
        'An antidote is an agent that counteracts a poison. It usually acts in one of three ways.',
        'Physiological antidote: produces other effects. Example: sodium nitrite converts hemoglobin into methemoglobin to bind cyanide.',
        'Chemical antidote: changes the chemical nature of the poison. Example: sodium thiosulfate converts systemically toxic cyanide to non-toxic thiocyanide.',
        'Mechanical antidote: prevents absorption of the poison. Examples: activated charcoal and kaolin adsorb the poison before it crosses the intestinal wall; magnesium sulfate and cupric sulfate inactivate it and precipitate it as insoluble salts.'
      ]]]
    },
    {
      id: 'sodium-nitrite',
      title: 'Sodium nitrite USP',
      formula: 'NaNO<sub>2</sub>',
      page: 107,
      official: 'USP 38 / NF 33',
      syn: 'natrium, nitrosum',
      groups: [
        ['Properties', [
          'White to slightly yellow granular powder, or white opaque fused masses or sticks.',
          'Mild saline taste. Deliquescent in air. Its solutions are alkaline to litmus.',
          'Freely soluble in water, sparingly soluble in alcohol.'
        ]],
        ['Use', ['Official category: antidote to cyanide poisoning, given as a 2% solution intravenously.', 'See also <a href="@ch02/antioxidants#nitrogen-thiosulfate-nitrite">2.5 Antioxidants</a> and <a href="@ch01/titanium-nitrogen-vanadium#nitrogen">1.7 Nitrogen</a>.']]
      ],
      tags: ['Physiological antidote']
    },
    {
      id: 'sodium-thiosulfate',
      title: 'Sodium thiosulfate USP',
      formula: 'Na<sub>2</sub>S<sub>2</sub>O<sub>3</sub>·5H<sub>2</sub>O',
      page: [107, 108],
      official: 'USP 38 / NF 33',
      syn: 'antichlor, hypo; incorrectly called sodium hyposulfite, which is really Na<sub>2</sub>S<sub>2</sub>O<sub>4</sub>',
      groups: [
        ['Properties', [
          ['Large colorless crystals or a coarse crystalline powder.', 107],
          ['Deliquescent in moist air; efflorescent in dry air above 33 °C.', 107],
          ['Very soluble in water, insoluble in alcohol.', 107]
        ]],
        ['Uses', [
          ['Official category: antidote for cyanide and iodine poisoning.', 108],
          'See also <a href="@ch02/antioxidants#nitrogen-thiosulfate-nitrite">2.5 Antioxidants</a> and <a href="@ch01/halogens#iodine">1.9 Iodine</a>.',
          ['Photographic fixer, because it dissolves silver halides; still called “hypo” in photography.', 108],
          ['As antichlor, used in bleaching paper pulps.', 108]
        ]]
      ],
      tags: ['Chemical antidote']
    },
    {
      id: 'activated-charcoal',
      title: 'Activated charcoal USP',
      page: 108,
      official: 'USP 38 / NF 33',
      syn: 'carbon ligni',
      groups: [
        ['Definition', ['The residue from the destructive distillation of various organic materials, treated to increase its adsorptive power.']],
        ['Preparation', [
          'Charcoal comes from incomplete combustion of wood out of contact with air; the residue is almost pure carbon.',
          'Plain charcoal varies in adsorptive power and is often almost without it.',
          'The book says charcoal is usually “inactivated” by heating at 500–900 °C with steam, and calls this process activation (see the book note).',
          'The process probably removes substances already adsorbed and breaks big particles into smaller ones with more surface area.',
          '1 mL of finely divided activated charcoal has a total surface area of about 1000 square meters.',
          'Keep it in a well-closed container.'
        ], [{ type: 'booknote', id: 'charcoal-note', html: 'The book writes that charcoal is “inactivated” by heating with steam, then calls the same process “activation” in the next sentence. The site keeps the book’s wording.', page: 108 }]],
        ['Properties', ['Fine, black, odorless powder, free from gritty matter.']],
        ['Use', ['Official category: general purpose antidote.']]
      ],
      tags: ['Mechanical antidote']
    },
    {
      id: 'cupric-sulfate',
      title: 'Cupric sulfate USP',
      formula: 'CuSO<sub>4</sub>·5H<sub>2</sub>O',
      page: 108,
      official: 'USP 38 / NF 35 (as printed)',
      syn: 'blue vitriol, blue stone, copper sulfate, caparrosa azul, piedra lapis',
      groups: [
        ['Properties', [
          'Deep blue triclinic crystals, or blue crystalline granules or powder.',
          'Nauseous, metallic taste. Effloresces slowly in dry air.',
          'Its solutions are acid to litmus.',
          'Freely soluble in water and glycerin, more so in boiling water, slightly soluble in alcohol.'
        ]],
        ['Uses', [
          'Official category: antidote for phosphorus poisoning.',
          'Occasionally an emetic, at 300 mg.',
          'As an astringent or tonic, at 10–30 mg.'
        ]]
      ],
      tags: ['Mechanical antidote']
    }
  ],
  summary: [
    'Antidote types: physiological (other effects), chemical (changes the poison), mechanical (blocks absorption).',
    'Cyanide: sodium nitrite (2% IV, methemoglobin) and sodium thiosulfate (to thiocyanide; also iodine poisoning).',
    'Activated charcoal (carbon ligni): general purpose antidote; heated 500–900 °C with steam; ~1000 m² per mL.',
    'Cupric sulfate (blue vitriol): phosphorus poisoning; emetic 300 mg; astringent or tonic 10–30 mg.'
  ],
  rapid: [
    ['Physiological antidote example', 'sodium nitrite (hemoglobin to methemoglobin, binds cyanide)', 107],
    ['Chemical antidote example', 'sodium thiosulfate (cyanide to thiocyanide)', 107],
    ['Mechanical antidote examples', 'activated charcoal, kaolin; magnesium and cupric sulfate', 107],
    ['Sodium nitrite dose form', '2% solution, intravenously', 107],
    ['Sodium thiosulfate synonyms', 'antichlor, hypo', 107],
    ['Real sodium hyposulfite', 'Na<sub>2</sub>S<sub>2</sub>O<sub>4</sub>', 107],
    ['Sodium thiosulfate official category', 'antidote for cyanide and iodine poisoning', 108],
    ['“Hypo” in photography', 'fixer: dissolves silver halides', 108],
    ['Activated charcoal synonym', 'carbon ligni', 108],
    ['Activated charcoal official category', 'general purpose antidote', 108],
    ['Blue vitriol', 'cupric sulfate', 108],
    ['Cupric sulfate official category', 'antidote for phosphorus poisoning', 108]
  ],
  questions: [
    ['ch08-an-nitrite', 'u', 107, 'How does sodium nitrite counteract cyanide?', ['It converts hemoglobin into methemoglobin, which binds cyanide', 'This is the book’s physiological antidote example (p. 107).'], ['It converts cyanide into non-toxic thiocyanide', 'That is how sodium thiosulfate acts (p. 107).'], ['It adsorbs cyanide before absorption', 'Adsorption is how activated charcoal and kaolin act (p. 107).'], ['It precipitates cyanide as an insoluble salt', 'Precipitation is how magnesium sulfate and cupric sulfate act (p. 107).']],
    ['ch08-an-thio-type', 'r', 107, 'Sodium thiosulfate acting on cyanide is which type of antidote?', ['Chemical', 'It changes the chemical nature of the poison (p. 107).'], ['Physiological', 'Sodium nitrite is the physiological example (p. 107).'], ['Mechanical', 'Charcoal, kaolin and the sulfates are the mechanical examples (p. 107).'], ['General purpose', 'General purpose antidote is the official category of activated charcoal (p. 108).']],
    ['ch08-an-charcoal-type', 'r', 107, 'Activated charcoal adsorbing a swallowed poison before it crosses the intestinal wall is which type of antidote action?', ['Mechanical', 'Preventing absorption is the mechanical type (p. 107).'], ['Physiological', 'Physiological antidotes produce other effects, like sodium nitrite (p. 107).'], ['Chemical', 'Chemical antidotes change the poison, like sodium thiosulfate (p. 107).'], ['Emetic', 'Emetics induce vomiting; they are not one of the three antidote types (pp. 101, 107).']],
    ['ch08-an-nitrite-dose', 'u', 107, 'How is sodium nitrite given for cyanide poisoning?', ['As a 2% solution, intravenously', 'The book gives a 2% IV solution (p. 107).'], ['300 mg by mouth', '300 mg is the emetic dose of cupric sulfate (p. 108).'], ['10 to 30 mg', 'That is the astringent or tonic dose of cupric sulfate (p. 108).'], ['Up to 7% in oxygen, inhaled', 'That describes carbon dioxide (p. 102).']],
    ['ch08-an-thio-cat', 'r', 108, 'What is the official category of sodium thiosulfate?', ['Antidote for cyanide and iodine poisoning', 'This is its official category (p. 108).'], ['Antidote for phosphorus poisoning', 'That is cupric sulfate (p. 108).'], ['General purpose antidote', 'That is activated charcoal (p. 108).'], ['Systemic acidifier and chloride replenisher', 'That is ammonium chloride (p. 106).']],
    ['ch08-an-hyposulfite', 'r', 107, 'Sodium thiosulfate is sometimes called “sodium hyposulfite”. Which statement about this name is correct?', ['It is incorrect: sodium hyposulfite is really Na<sub>2</sub>S<sub>2</sub>O<sub>4</sub>', 'The book calls the name incorrect (p. 107).'], ['It is the official USP title', 'The official title is Sodium Thiosulfate USP (p. 107).'], ['It is the name used in photography', 'Photographers call it “hypo” (p. 108).'], ['It is the name used when it bleaches paper pulp', 'In that use it is called antichlor (p. 108).']],
    ['ch08-an-hypo', 'u', 108, 'Why is sodium thiosulfate still called “hypo” in photography?', ['It is used as a fixer because it dissolves silver halides', 'This is the book’s explanation (p. 108).'], ['Because “hyposulfite” is its correct chemical name', 'Hyposulfite is an incorrect name for it; real hyposulfite is Na<sub>2</sub>S<sub>2</sub>O<sub>4</sub> (p. 107).'], ['Because it adsorbs silver from the film', 'Adsorption is how activated charcoal acts (p. 107).']],
    ['ch08-an-area', 'r', 108, 'About how much total surface area does 1 mL of finely divided activated charcoal have?', ['About 1000 square meters', 'The book gives about 1000 sq m (p. 108).'], ['About 100 square meters', 'The book gives about 1000 sq m (p. 108).'], ['About 10 square meters', 'The book gives about 1000 sq m (p. 108).'], ['About 1 square meter', 'The book gives about 1000 sq m (p. 108).']],
    ['ch08-an-cuso4-cat', 'r', 108, 'What is the official category of cupric sulfate?', ['Antidote for phosphorus poisoning', 'This is its official category (p. 108).'], ['Antidote to cyanide poisoning', 'That is sodium nitrite (p. 107).'], ['General purpose antidote', 'That is activated charcoal (p. 108).'], ['Source of ammonia', 'That is ammonium carbonate (p. 105).']],
    ['ch08-an-vitriol', 'r', 108, '“Blue vitriol” is a synonym of:', ['Cupric sulfate', 'Blue vitriol and blue stone are cupric sulfate (p. 108).'], ['Activated charcoal', 'Its synonym is carbon ligni (p. 108).'], ['Sodium thiosulfate', 'Its synonyms are antichlor and hypo (p. 107).'], ['Ammonium carbonate', 'Its synonyms include sal volatile and Preston salt (p. 104).']],
    ['ch08-an-cuso4-dose', 'r', 108, 'At a dose of 300 mg, cupric sulfate acts as:', ['An emetic', 'Cupric sulfate is occasionally an emetic at 300 mg (p. 108).'], ['An astringent or tonic', 'That use is at 10–30 mg (p. 108).'], ['A general purpose antidote', 'That is activated charcoal (p. 108).'], ['An expectorant', 'Potassium iodide is the official expectorant (p. 106).']],
    ['ch08-ap-iodine', 'ap', 108, 'A patient swallowed an iodine solution. Which official antidote is listed for iodine poisoning?', ['Sodium thiosulfate', 'It is the antidote for cyanide and iodine poisoning (pp. 107-108).'], ['Sodium nitrite', 'It is listed for cyanide only (pp. 107-108).'], ['Cupric sulfate', 'It is for phosphorus poisoning (p. 108).'], ['Oxygen', 'Oxygen is an inhalant, given in poisoning by gases such as carbon monoxide (p. 102).']],
    ['ch08-ap-phos', 'ap', 108, 'A child swallowed white phosphorus. Which official antidote fits?', ['Cupric sulfate', 'It is the antidote for phosphorus poisoning (p. 108).'], ['Sodium nitrite', 'It is for cyanide poisoning (p. 107).'], ['Sodium thiosulfate', 'It is for cyanide and iodine poisoning (pp. 107-108).'], ['Ammonium chloride', 'It is a systemic acidifier and chloride replenisher (p. 106).']],
    ['ch08-an-cn', 'an', 107, 'Sodium nitrite and sodium thiosulfate both treat cyanide poisoning. How do they differ?', ['Nitrite is physiological, making methemoglobin that binds cyanide; thiosulfate is chemical, turning cyanide into non-toxic thiocyanide', 'Both treat cyanide by different routes (p. 107).'], ['Nitrite is chemical; thiosulfate is physiological', 'It is the other way round (p. 107).'], ['Both are mechanical, stopping cyanide absorption', 'Mechanical antidotes adsorb or precipitate the poison (p. 107).'], ['Both convert cyanide into thiocyanide', 'Only thiosulfate does; nitrite acts through methemoglobin (p. 107).']],
    ['ch08-an-mech', 'an', 107, 'Activated charcoal and cupric sulfate belong to the same antidote type because both:', ['Stop the poison being absorbed: charcoal adsorbs it, cupric sulfate precipitates it as an insoluble salt', 'Both are mechanical antidotes (p. 107).'], ['Change the poison into a non-toxic compound', 'That is a chemical antidote, such as thiosulfate (p. 107).'], ['Produce other effects in the body that oppose the poison', 'That is a physiological antidote, such as nitrite (p. 107).'], ['Induce vomiting', 'Emetics are a separate group (p. 101).']]
  ]
};
