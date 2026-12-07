/* 1.5 Volatile metals. Source: pp. 8–9. */
const S = (n) => `<sub>${n}</sub>`;
export default {
  slug: 'volatile-metals',
  number: '1.5',
  title: 'Volatile metals',
  pages: [8, 9],
  intro: { html: 'Zinc, cadmium and mercury have a full set of d electrons on top of their s and p electrons. They are less active than Group IIA and lean toward covalent compounds. Each has a poisoning story the book wants you to know.', page: 8 },
  quick: [
    {
      type: 'elements',
      id: 'volatile-tiles',
      title: 'Group IIB / Group 12: the volatile metals',
      page: 8,
      items: [
        [30, 'Zn', 'Zinc', 'Trace element; wound healing, taste'],
        [48, 'Cd', 'Cadmium', 'Astringent; itai-itai disease'],
        [80, 'Hg', 'Mercury', 'Only liquid metal; Minamata disease']
      ],
      caption: '“Pseudo-inert gas” (18-electron) configuration: ten extra d electrons besides the s and p electrons.'
    },
    {
      type: 'table',
      id: 'poison-table',
      title: 'Poisonings and diseases',
      columns: [{ label: 'Cause' }, { label: 'Result or antidote', recall: true }, { label: 'Page', cls: 'pgc' }],
      rows: [
        ['Zinc compounds soluble in water or gastric fluid (e.g. zinc oxide)', 'Antidote: sodium bicarbonate (baking soda)', '8'],
        ['Drinking water contaminated with cadmium', 'Itai-itai (“ouch ouch”) disease', '9'],
        ['Mercury poisoning', 'Antidotes: sodium formaldehyde sulfoxylate NF and egg albumin; then induce emesis', '9'],
        ['Alkyl mercury compounds from industrial waste', 'Minamata disease: lasting loss of speech, sight, muscle coordination', '9']
      ]
    },
    {
      type: 'numbers',
      id: 'key-numbers',
      items: [
        { n: '1 egg white', label: 'for every 250 mg of mercuric chloride swallowed', page: 9 },
        { n: 'Zn > Cd > Hg', label: 'Order of ease with which the chlorides hydrolyze', page: 8 }
      ]
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'The metals form divalent ions, <b>except mercury</b>, which has the unique monovalent ion.', page: 8 },
        { html: 'Cadmium forms complex ions <b>more readily than zinc</b>; mercury does not readily form complexes.', page: 8 },
        { html: 'Mercuric oxide is the <b>most basic</b>; zinc oxide dissolves in alkali.', page: 8 }
      ]
    }
  ],
  full: [
    {
      id: 'volatile-group',
      title: 'Group IIB / Group 12: volatile metals',
      page: 8,
      groups: [
        ['The group', [
          'Members: zinc (Zn, 30), cadmium (Cd, 48), mercury (Hg, 80).',
          'They have the “pseudo-inert gas” or 18-electron configuration: ten more electrons in the d orbitals besides the s and p orbitals.',
          'They form divalent ions, except mercury, which has the unique monovalent ion.',
          'Less active than Group IIA; they tend to form covalent compounds.'
        ]],
        ['Trends', [
          'Basicity increases with ionic radius: mercuric oxide is the most basic, and zinc oxide dissolves in alkali.',
          'The ability to dissolve in basic solution always decreases as atomic number increases.',
          'The chlorides hydrolyze with decreasing ease: Zn > Cd > Hg.',
          'Cadmium and zinc form complex ions easily, cadmium more strongly than zinc. Mercury does not readily form complexes.',
          'Solubility is much like Group IIA.'
        ]]
      ]
    },
    {
      id: 'zinc',
      title: 'Zinc',
      page: 8,
      groups: [['Facts', [
        'An essential trace element, present in all living organisms and widely distributed in food.',
        'Many uses on external body surfaces, and in wound healing and taste acuity.',
        `Zinc chloride USP 38 / NF 33 (ZnCl${S(2)}) and zinc acetate USP 38 / NF 33: precipitating germicides.`,
        `Strong zinc sulfate (ZnSO${S(4)}), zincosite: an emetic (an agent that induces vomiting).`,
        'Zinc compounds that dissolve in water or gastric fluid, like zinc oxide (ZnO, zincite), are poisonous. The antidote is sodium bicarbonate USP 38 / NF 33 (baking soda).',
        'Present in insulin aspart.'
      ]]]
    },
    {
      id: 'cadmium',
      title: 'Cadmium',
      page: 9,
      groups: [['Facts', [
        'Soluble cadmium compounds are astringents (agents that shrink or firm tissues).',
        `Cadmium sulfate (CdSO${S(4)}): topical astringent and a cure for eye infections.`,
        'Cadmium sulfide (CdS), greenockite: treats seborrheic dermatitis (dandruff).',
        'Itai-itai disease (“ouch ouch” in Japanese) can come from drinking water contaminated with cadmium.'
      ]]]
    },
    {
      id: 'mercury',
      title: 'Mercury',
      page: 9,
      groups: [['Facts', [
        'Known as “liquid silver” or “quicksilver”.',
        'A true metal and the only metal that is liquid at room temperature.',
        'Mercury and its compounds are extremely toxic.',
        'Antidotes: sodium formaldehyde sulfoxylate NF and egg albumin. Give the white of one egg for every 250 mg of mercuric chloride swallowed, then induce emesis.',
        'Ammoniated mercury treats impetigo, psoriasis and other minor skin conditions.',
        'Minamata disease: chronic poisoning by alkyl mercury compounds from industrial waste. It impairs brain functions such as speech, sight and muscle coordination, usually permanently.'
      ]]]
    }
  ],
  summary: [
    'Group IIB: 18-electron configuration; divalent ions except mercury’s monovalent ion; less active than IIA, lean covalent.',
    'Zn: trace element; ZnCl<sub>2</sub> and zinc acetate are precipitating germicides; strong ZnSO<sub>4</sub> is an emetic; soluble zinc poisoning → sodium bicarbonate.',
    'Cd: astringents; CdS (greenockite) for dandruff; itai-itai disease from contaminated water.',
    'Hg: only liquid metal; antidotes sodium formaldehyde sulfoxylate and egg albumin (1 egg white per 250 mg HgCl<sub>2</sub>); Minamata disease from alkyl mercury.'
  ],
  rapid: [
    ['“Pseudo-inert gas” configuration', '18 electrons: ten extra d electrons', 8],
    ['Group IIB metal with a monovalent ion', 'mercury', 8],
    ['Most basic Group IIB oxide', 'mercuric oxide', 8],
    ['Order of chloride hydrolysis', 'Zn > Cd > Hg', 8],
    ['Precipitating germicides of zinc', 'zinc chloride and zinc acetate', 8],
    ['Zincosite', 'strong zinc sulfate; an emetic', 8],
    ['Antidote for soluble zinc compounds', 'sodium bicarbonate', 8],
    ['Greenockite', 'cadmium sulfide; seborrheic dermatitis', 9],
    ['Itai-itai disease', 'from cadmium-contaminated drinking water', 9],
    ['Quicksilver', 'mercury', 9],
    ['Ammoniated mercury treats', 'impetigo, psoriasis, minor skin conditions', 9],
    ['Minamata disease', 'chronic alkyl mercury poisoning from industrial waste', 9]
  ],
  questions: [
    ['ch01-vm-egg', 'r', 9, 'How many egg whites are given for about 500 mg of swallowed mercuric chloride?', ['Two', 'The book gives one egg white for every 250 mg of mercuric chloride (p. 9).'], ['One', 'One egg white covers only 250 mg (p. 9).'], ['Four', 'That would be the dose for 1000 mg (p. 9).'], ['None; give sodium bicarbonate instead', 'Sodium bicarbonate is the antidote for soluble zinc compounds (p. 8).']],
    ['ch01-vm-zinc-antidote', 'r', 8, 'What is the antidote for poisoning by zinc compounds that dissolve in gastric fluid?', ['Sodium bicarbonate', 'The book names sodium bicarbonate, baking soda (p. 8).'], ['Egg albumin', 'Egg albumin is an antidote for mercury poisoning (p. 9).'], ['Calcium gluconate', 'Calcium gluconate is the antidote to magnesium toxicity (p. 7).'], ['Cupric sulfate', 'Cupric sulfate is the antidote for white phosphorus (p. 14).']],
    ['ch01-vm-itai', 'r', 9, 'Itai-itai disease comes from drinking water contaminated with which metal?', ['Cadmium', 'The book links itai-itai disease to cadmium (p. 9).'], ['Mercury', 'Mercury, as alkyl mercury, causes Minamata disease (p. 9).'], ['Barium', 'Barium dust causes baritosis (p. 8).'], ['Zinc', 'Zinc is an essential trace element (p. 8).']],
    ['ch01-vm-greenockite', 'r', 9, 'Which compound is greenockite, used for seborrheic dermatitis (dandruff)?', ['Cadmium sulfide', 'Greenockite is CdS (p. 9).'], ['Cadmium sulfate', 'Cadmium sulfate is a topical astringent for eye infections (p. 9).'], ['Selenium sulfide', 'Selenium sulfide also treats seborrheic dermatitis, but greenockite is cadmium sulfide (pp. 9, 17).'], ['Zinc oxide', 'Zinc oxide is zincite (p. 8).']],
    ['ch01-ap-egg', 'ap', 9, 'A child swallowed about 500 mg of mercuric chloride. At one egg white for every 250 mg of mercuric chloride, how many egg whites are given?', ['2', '500 ÷ 250 = 2 egg whites (p. 9).'], ['1', 'One egg white covers only 250 mg (p. 9).'], ['4', 'That would cover 1000 mg (p. 9).'], ['5', 'The rule is one egg white per 250 mg, not per 100 mg (p. 9).']]
  ]
};
