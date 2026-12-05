/* Chapter 2. Page numbers are the book's printed pages. */
export default {
  number: 2,
  title: 'Pharmaceutical Aids and Necessities',
  pages: [25, 40],
  intro: {
    html: 'Pharmaceutical aids and necessities help make, preserve and store drug products. They have little or no therapeutic value of their own. Without them, safe and effective dosage forms could not be made.',
    page: 25
  },
  objectives: [
    'Name the five classes of pharmaceutical aids and what each does.',
    'Use the Brønsted theory to identify acids, bases and conjugate pairs.',
    'Match each official inorganic acid and base with its synonyms and use.',
    'Explain how a buffer resists pH change, and choose between phosphate and borate buffers.',
    'Explain how antioxidants work and what to weigh when choosing one.',
    'Compare the glass types and the official waters, and say what each is suitable for.'
  ],
  terms: [
    ['Brønsted acid', 'Proton donor', 26],
    ['Brønsted base', 'Proton acceptor', 26],
    ['Conjugate pair', 'An acid and base related by the presence or absence of a proton', 26],
    ['Neutralization', 'Reaction of an acid and a hydroxide base to form a salt and water', 26],
    ['Strong electrolyte', 'Ionizes or dissociates to a large extent (70%–100%) in water', 26],
    ['Weak electrolyte', 'Ionizes or dissociates to a small extent in water', 26],
    ['Achlorhydria', 'Absence of HCl in the stomach', 27],
    ['Hypochlorhydria', 'Deficient HCl production by the stomach', 27],
    ['Xanthoproteic test', 'Yellow stain of skin proteins by nitric acid (nitration of aromatic amino acids)', 27],
    ['Buffer', 'Weak acid and its salt, or weak base and its salt, that resists drastic pH change', 30],
    ['Antioxidant', 'Reducing agent added to prevent oxidative decomposition of a product', 34],
    ['Leachability', 'Ions from a glass container migrate into the product and lower its stability', 36],
    ['Delamination', 'Chemical attack on the glass matrix that weakens it until flakes come off', 36]
  ],
  plan: [
    { number: '2.1', slug: 'aids-acid-base', title: 'The five aids and acid–base basics', pages: [25, 26] },
    { number: '2.2', slug: 'official-acids', title: 'Official inorganic acids', pages: [26, 28] },
    { number: '2.3', slug: 'official-bases', title: 'Official inorganic bases', pages: [28, 29] },
    { number: '2.4', slug: 'buffers', title: 'Buffers', pages: [30, 33] },
    { number: '2.5', slug: 'antioxidants', title: 'Antioxidants', pages: [34, 35] },
    { number: '2.6', slug: 'glass', title: 'Glass', pages: [36, 38] },
    { number: '2.7', slug: 'water', title: 'Water', pages: [38, 40] }
  ]
};
