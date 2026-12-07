/* Chapter 1 = Exercises 1–5, qualitative analysis of cation Groups I–V. Untagged numbers are exercise numbers;
 * tagged values ('three:5') are slide pages of that exercise's post-lab report. */
export default {
  number: 1,
  title: 'Cation analysis: Groups I–V',
  pages: [1, 5],
  intro: {
    html: 'Exercises 1–5 identify the cations group by group. Groups I–IV each have a reagent that makes the whole group precipitate: <b>HCl</b> (insoluble chlorides), <b>H₂S from thioacetamide</b> in acid (acid-insoluble sulfides), <b>NaOH</b> (insoluble hydroxides) and <b>ammonium carbonate</b>. Group V has no common group test, so each ion gets its own test. Each topic is one exercise; a citation such as “Ex. 3 p. 5” is page 5 of that exercise’s post-lab report.',
    page: [1, 5]
  },
  blankPages: [],
  objectives: [
    'Name the ions of each cation group and the group’s other name.',
    'State each group’s precipitating reagent and the colour of each product.',
    'Give the confirmatory test for each ion and the reason for each important step.',
    'Answer the guide questions of Exercises 1–5.'
  ],
  terms: [
    ['Insoluble chlorides', 'Other name of Group I cations (Pb²⁺, Hg₂²⁺, Ag⁺)', 'one:13'],
    ['Acid-insoluble sulfide group', 'Other name of Group II cations', 'two:12'],
    ['Insoluble hydroxides', 'Other name of Group III cations', 'three:2'],
    ['Ammonium carbonate', 'Group reagent of Group IV cations (Ba²⁺, Ca²⁺, Sr²⁺)', 'four:3'],
    ['Nessler’s reagent', 'Alkaline solution of potassium tetraiodomercurate(II); detects NH₃ or NH₄⁺', 'two:13'],
    ['Magneson I', '4-(4-Nitrophenylazo)resorcinol; gives a dark blue precipitate with Mg²⁺', 'five:10']
  ],
  plan: [
    { number: '1.1', slug: 'group-1-cations', title: 'Group I cations: Pb²⁺, Hg₂²⁺, Ag⁺', pages: [1, 1] },
    { number: '1.2', slug: 'group-2-cations', title: 'Group II cations: the sulfide group', pages: [2, 2] },
    { number: '1.3', slug: 'group-3-cations', title: 'Group III cations: the hydroxide group', pages: [3, 3] },
    { number: '1.4', slug: 'group-4-cations', title: 'Group IV cations: Ba²⁺, Ca²⁺, Sr²⁺', pages: [4, 4] },
    { number: '1.5', slug: 'group-5-cations', title: 'Group V cations: Mg²⁺, K⁺, Na⁺, NH₄⁺', pages: [5, 5] }
  ]
};
