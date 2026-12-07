/* Chapter 1 = Exercises 6–9, qualitative analysis of anion Groups I–IV.
 * Untagged numbers are exercise numbers; tagged values ('nine:10') are slide pages of that exercise's report. */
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
    intro: 'Learn it in this order: the 4 group nicknames, then the count per group (<b>5 · 2 · 4 · 4</b>), then the members. Use <b>Hide answers</b> on the drill table to test yourself.',
    blocks: [
      {
        type: 'chips',
        id: 'groups-at-a-glance',
        title: 'The 4 anion groups at a glance',
        icon: 'layers',
        groups: [
          { label: '<b>Group I</b> · 5 anions · Ex 6 · no other name given', filled: true, chips: [
            { html: 'CO₃²⁻', note: 'carbonate' }, { html: 'CrO₄²⁻', note: 'chromate' }, { html: 'SO₃²⁻', note: 'sulfite' },
            { html: 'C₂O₄²⁻', note: 'oxalate' }, { html: 'S²⁻', note: 'sulfide' }] },
          { label: '<b>Group II</b> · 2 anions · Ex 7 · concentrated sulfuric acid group (acid radicals)', filled: true, chips: [
            { html: 'SO₄²⁻', note: 'sulfate' }, { html: 'PO₄³⁻', note: 'phosphate' }] },
          { label: '<b>Group III</b> · 4 anions · Ex 8 · silver group', filled: true, chips: [
            { html: 'Cl⁻', note: 'chloride' }, { html: 'Br⁻', note: 'bromide' }, { html: 'I⁻', note: 'iodide' }, { html: 'SCN⁻', note: 'thiocyanate' }] },
          { label: '<b>Group IV</b> · 4 anions · Ex 9 · soluble or independent group', filled: true, chips: [
            { html: 'NO₃⁻', note: 'nitrate' }, { html: 'NO₂⁻', note: 'nitrite' }, { html: 'ClO₃⁻', note: 'chlorate' }, { html: 'CH₃COO⁻', note: 'acetate' }] }
        ],
        notes: [
          { html: 'Members: Ex. 6 p. 3, Ex. 7 p. 2, Ex. 8 p. 2, Ex. 9 p. 3. The Exercise 6 report gives Group I no other name.', muted: true }
        ]
      },
      {
        type: 'hook',
        id: 'group-mnemonics',
        title: 'Mnemonics for the members',
        items: [
          '<b>Group I</b>, “<b>C</b>ool <b>C</b>ats <b>S</b>ip <b>O</b>range <b>S</b>oda”: <b>C</b>arbonate, <b>C</b>hromate, <b>S</b>ulfite, <b>O</b>xalate, <b>S</b>ulfide.',
          '<b>Group II</b>, the sulfuric acid group, is the <b>S</b>ulfuric <b>P</b>air: <b>S</b>ulfate and <b>P</b>hosphate, the two “-ates” with non-volatile parent acids (H₂SO₄, H₃PO₄).',
          '<b>Group III</b>, the silver group, “<b>C</b>ool <b>B</b>rides <b>I</b>n <b>S</b>ilver”: <b>C</b>l⁻, <b>B</b>r⁻, <b>I</b>⁻, <b>S</b>CN⁻. Three halides plus thiocyanate, all with insoluble silver salts.',
          '<b>Group IV</b>, the independent group, “<b>N</b>ate and <b>N</b>ita <b>C</b>hill <b>A</b>lone”: <b>N</b>itrate, <b>N</b>itrite, <b>C</b>hlorate, <b>A</b>cetate. “Alone” = independent; they never precipitate.',
          'Group reagent ladder: <b>II = barium</b>, <b>III = silver</b>, <b>IV = nothing precipitates</b>. Count: <b>5 · 2 · 4 · 4</b> = 15 anions.'
        ]
      },
      {
        type: 'table',
        id: 'group-identity',
        title: 'What makes each group a group',
        columns: [{ label: 'Group' }, { label: 'Other name', recall: true }, { label: 'How they are told apart', recall: true }, { label: 'Report', cls: 'pgc' }],
        rows: [
          ['Group I', 'None given', 'Each reacts with specific reagents to give a characteristic precipitate, gas or colour change', 'Ex. 6 p. 3'],
          ['Group II', 'Concentrated sulfuric acid group (acid radicals)', 'Barium salts insoluble in neutral or basic media; parent acids non-volatile and polyprotic', 'Ex. 7 pp. 2, 8'],
          ['Group III', 'Silver group', 'Insoluble silver salts, and how readily they are oxidized or reduced', 'Ex. 8 p. 2'],
          ['Group IV', 'Soluble group or independent group', 'Very water-soluble, no precipitates; told apart by behaviour with acids', 'Ex. 9 pp. 3–4']
        ]
      },
      {
        type: 'table',
        id: 'which-group-drill',
        title: 'Drill: name the group (look-alikes side by side)',
        columns: [{ label: 'Anion' }, { label: 'Group', recall: true }, { label: 'Tell it apart', recall: true }],
        rows: [
          ['Sulfide, S²⁻', 'I', 'Sulf<b>ide</b> and sulf<b>ite</b> are both Group I'],
          ['Sulfite, SO₃²⁻', 'I', 'Sulf<b>ite</b> (3 O) is Group I'],
          ['Sulfate, SO₄²⁻', 'II', 'Sulf<b>ate</b> (4 O) moves up to Group II'],
          ['Phosphate, PO₄³⁻', 'II', 'Sulfate’s only partner in Group II'],
          ['Carbonate, CO₃²⁻', 'I', 'First of the five'],
          ['Oxalate, C₂O₄²⁻', 'I', 'The “Orange” in Cool Cats Sip Orange Soda'],
          ['Chromate, CrO₄²⁻', 'I', 'Chr<b>om</b>ate is Group I'],
          ['Chlorate, ClO₃⁻', 'IV', 'Chl<b>or</b>ate is Group IV'],
          ['Chloride, Cl⁻', 'III', 'Plain halide = silver group'],
          ['Bromide, Br⁻', 'III', 'Plain halide = silver group'],
          ['Iodide, I⁻', 'III', 'Plain halide = silver group'],
          ['Thiocyanate, SCN⁻', 'III', 'The one non-halide in the silver group'],
          ['Nitrate, NO₃⁻', 'IV', 'Both nitrogen anions are Group IV'],
          ['Nitrite, NO₂⁻', 'IV', 'Both nitrogen anions are Group IV'],
          ['Acetate, CH₃COO⁻', 'IV', 'The <b>A</b> in Nate and Nita Chill Alone']
        ]
      },
      {
        type: 'watch',
        id: 'group-traps',
        title: 'Common mix-ups',
        items: [
          { html: '<b>Sulfite</b> and <b>sulfide</b> are Group I; <b>sulfate</b> is Group II.', page: 'six:3' },
          { html: '<b>Chromate</b> (CrO₄²⁻) is Group I; <b>chlorate</b> (ClO₃⁻) is Group IV.', page: 'nine:3' },
          { html: '<b>Chloride</b> is Group III, the silver group; <b>chlorate</b> is Group IV.', page: 'eight:2' },
          { html: '<b>Nitrate and nitrite</b> are both Group IV; the brown ring test is for nitrate, not nitrite.', page: 'nine:14' }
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
