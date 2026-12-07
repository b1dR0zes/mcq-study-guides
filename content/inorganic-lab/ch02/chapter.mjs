/* Chapter 2 = Exercises 10–15, preparation of inorganic pharmaceuticals. Untagged numbers are exercise numbers;
 * tagged values ('ten:8') are slide pages of that exercise's report ('eleven:' values are slides of a PowerPoint). */
export default {
  number: 2,
  title: 'Preparations: Exercises 10–15',
  pages: [10, 15],
  intro: {
    html: 'Exercises 10–15 each prepare one pharmaceutical: <b>boric acid</b>, <b>sodium acetate</b>, <b>sodium citrate</b>, <b>potassium bitartrate</b>, <b>precipitated calcium carbonate</b> and <b>magnesia magma</b>. Each report gives the procedure, the reasons for its steps, identity tests, the equation, synonyms, uses and products. Topics 2.1, 2.2 and 2.5 show the yield figures the reports give; 2.1 and 2.2 work the theoretical yield step by step.',
    page: [10, 15]
  },
  blankPages: [],
  objectives: [
    'Give the starting materials, key amounts and balanced equation for each preparation.',
    'Explain the reason for each important step (dropwise acid, cooling, cold or warm washing, filtering).',
    'State each product’s identity test and positive result.',
    'Name each product’s synonyms, therapeutic uses and products.'
  ],
  terms: [
    ['Büchner funnel', 'Vacuum filtration funnel, separating crystals more efficiently', 'ten:5'],
    ['Cream of tartar', 'Potassium bitartrate, KHC₄H₄O₆', 'thirteen:2'],
    ['Milk of Magnesia', 'Magnesia magma: an aqueous suspension of Mg(OH)₂', 'fifteen:2'],
    ['Precipitated chalk', 'Synonym of precipitated calcium carbonate (PCC)', 'fourteen:10'],
    ['Retrograde solubility', 'CaCO₃ is less soluble when warm, so it is precipitated at about 60 °C', 'fourteen:10']
  ],
  plan: [
    { number: '2.1', slug: 'boric-acid', title: 'Boric acid', pages: [10, 10] },
    { number: '2.2', slug: 'sodium-acetate', title: 'Sodium acetate', pages: [11, 11] },
    { number: '2.3', slug: 'sodium-citrate', title: 'Sodium citrate', pages: [12, 12] },
    { number: '2.4', slug: 'potassium-bitartrate', title: 'Potassium bitartrate', pages: [13, 13] },
    { number: '2.5', slug: 'calcium-carbonate', title: 'Precipitated calcium carbonate', pages: [14, 14] },
    { number: '2.6', slug: 'magnesia-magma', title: 'Magnesia magma', pages: [15, 15] }
  ]
};
