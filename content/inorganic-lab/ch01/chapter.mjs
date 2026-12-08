/* Chapter 1 = Exercises 6–9, qualitative analysis of anion Groups I–IV.
 * Untagged numbers are exercise numbers; tagged values ('nine:10') are slide pages of that exercise's report. */
/* Formula with its name beside it, styled like the names added at build time. */
const fx = (f, n) => `${f} <span class="fx-n">(${n})</span>`;

export default {
  number: 1,
  title: 'Anion analysis: Exercises 6–9',
  pages: [6, 9],
  intro: {
    html: 'Exercises 6–9 identify anions: Group I (carbonate, chromate, sulfite, oxalate, sulfide), Group II (sulfate, phosphate), Group III, the <b>silver group</b> (chloride, bromide, iodide, thiocyanate) and Group IV, the <b>soluble or independent group</b> (nitrate, nitrite, chlorate, acetate).',
    page: [6, 9]
  },
  blankPages: [],
  /* Group map: every anion and its group on one screen, for memorizing. Facts repeat the topic pages;
   * the mnemonics are study aids. */
  overview: {
    id: 'group-map',
    title: 'Group map: memorize the groupings',
    intro: 'Learn it in 3 steps: the group nicknames, the count per group (<b>5 · 2 · 4 · 4</b>), then the members. Use <b>Hide answers</b> on the drill to test yourself.',
    blocks: [
      {
        type: 'table',
        id: 'groups-at-a-glance',
        title: 'The 4 anion groups',
        columns: [{ label: 'Group' }, { label: 'Also called' }, { label: 'Members', recall: true }],
        rows: [
          ['Group I (5)', 'No other name given', [fx('CO₃²⁻', 'carbonate'), fx('CrO₄²⁻', 'chromate'), fx('SO₃²⁻', 'sulfite'), fx('C₂O₄²⁻', 'oxalate'), fx('S²⁻', 'sulfide')].join('<br>')],
          ['Group II (2)', 'Concentrated sulfuric acid group (acid radicals)', [fx('SO₄²⁻', 'sulfate'), fx('PO₄³⁻', 'phosphate')].join('<br>')],
          ['Group III (4)', 'Silver group', [fx('Cl⁻', 'chloride'), fx('Br⁻', 'bromide'), fx('I⁻', 'iodide'), fx('SCN⁻', 'thiocyanate')].join('<br>')],
          ['Group IV (4)', 'Soluble group or independent group', [fx('NO₃⁻', 'nitrate'), fx('NO₂⁻', 'nitrite'), fx('ClO₃⁻', 'chlorate'), fx('CH₃COO⁻', 'acetate')].join('<br>')]
        ],
        caption: 'Members and names: Ex. 6 p. 3, Ex. 7 p. 2, Ex. 8 p. 2, Ex. 9 p. 3. The Exercise 6 report gives Group I no other name.'
      },
      {
        type: 'hook',
        id: 'group-mnemonics',
        title: 'Mnemonics for the members',
        items: [
          '<b>Group I</b>: “<b>C</b>ool <b>C</b>ats <b>S</b>ip <b>O</b>range <b>S</b>oda” = carbonate, chromate, sulfite, oxalate, sulfide.',
          '<b>Group II</b>: the “<b>S</b>ulfuric <b>P</b>air” = sulfate and phosphate.',
          '<b>Group III</b>: “<b>C</b>ool <b>B</b>rides <b>I</b>n <b>S</b>ilver” = chloride, bromide, iodide, SCN (thiocyanate).',
          '<b>Group IV</b>: “<b>N</b>ate and <b>N</b>ita <b>C</b>hill <b>A</b>lone” = nitrate, nitrite, chlorate, acetate. “Alone” = independent.',
          'Group reagents: <b>II = barium</b>, <b>III = silver</b>, <b>IV = nothing precipitates</b>.'
        ]
      },
      {
        type: 'table',
        id: 'group-identity',
        title: 'How each group is recognized',
        columns: [{ label: 'Group' }, { label: 'Recognized by', recall: true }, { label: 'Report', cls: 'pgc' }],
        rows: [
          ['Group I', 'Each anion reacts with its own reagent: a precipitate, a gas or a colour change', 'Ex. 6 p. 3'],
          ['Group II', 'Barium salts insoluble in neutral or basic media; parent acids non-volatile and polyprotic', 'Ex. 7 pp. 2, 8'],
          ['Group III', 'Insoluble silver salts; how readily they are oxidized or reduced', 'Ex. 8 p. 2'],
          ['Group IV', 'Very water-soluble, never precipitate; told apart by how they react with acids', 'Ex. 9 pp. 3–4']
        ]
      },
      {
        type: 'table',
        id: 'which-group-drill',
        title: 'Drill: which group? (look-alikes side by side)',
        columns: [{ label: 'Anion' }, { label: 'Group', recall: true }],
        rows: [
          [fx('S²⁻', 'sulfide'), 'I'],
          [fx('SO₃²⁻', 'sulfite'), 'I'],
          [fx('SO₄²⁻', 'sulfate'), 'II'],
          [fx('PO₄³⁻', 'phosphate'), 'II'],
          [fx('CO₃²⁻', 'carbonate'), 'I'],
          [fx('C₂O₄²⁻', 'oxalate'), 'I'],
          [fx('CrO₄²⁻', 'chromate'), 'I'],
          [fx('ClO₃⁻', 'chlorate'), 'IV'],
          [fx('Cl⁻', 'chloride'), 'III'],
          [fx('Br⁻', 'bromide'), 'III'],
          [fx('I⁻', 'iodide'), 'III'],
          [fx('SCN⁻', 'thiocyanate'), 'III'],
          [fx('NO₃⁻', 'nitrate'), 'IV'],
          [fx('NO₂⁻', 'nitrite'), 'IV'],
          [fx('CH₃COO⁻', 'acetate'), 'IV']
        ]
      },
      {
        type: 'watch',
        id: 'group-traps',
        title: 'Common mix-ups',
        items: [
          { html: 'Sulf<b>ite</b> and sulf<b>ide</b> are Group I. Sulf<b>ate</b> is Group II.', page: 'six:3' },
          { html: 'Chr<b>om</b>ate is Group I. Chl<b>or</b>ate is Group IV.', page: 'nine:3' },
          { html: 'Chl<b>oride</b> is Group III (silver). Chl<b>orate</b> is Group IV.', page: 'eight:2' },
          { html: 'Nitr<b>ate</b> and nitr<b>ite</b> are both Group IV. The brown ring test is for nitrate, not nitrite.', page: 'nine:14' }
        ]
      }
    ]
  },
  objectives: [
    'Name the anions in each group and each group’s other name.',
    'State the reagent and positive result for each anion test, and the reason for each important step.',
    'Describe the brown ring test and why it is not used for nitrite.'
  ],
  terms: [
    ['Wafting technique', 'Fanning vapours gently toward the nose instead of inhaling directly', 'six:6'],
    ['Concentrated sulfuric acid group', 'Other name of Group II anions (also “acid radicals”)', 'seven:2'],
    ['Silver group anions', 'Group III anions: Cl⁻, Br⁻, I⁻, SCN⁻', 'eight:2'],
    ['Soluble (independent) group', 'Group IV anions: NO₃⁻, NO₂⁻, ClO₃⁻, CH₃COO⁻', 'nine:3'],
    ['Magenta test', 'Alternative name of the fuchsin test', 'eight:12']
  ],
  plan: [
    { number: '1.1', slug: 'group-1-anions', title: 'Group I anions: carbonate to sulfide', pages: [6, 6] },
    { number: '1.2', slug: 'group-2-anions', title: 'Group II anions: sulfate and phosphate', pages: [7, 7] },
    { number: '1.3', slug: 'group-3-anions', title: 'Group III anions: the silver group', pages: [8, 8] },
    { number: '1.4', slug: 'group-4-anions', title: 'Group IV anions: the soluble group', pages: [9, 9] }
  ]
};
