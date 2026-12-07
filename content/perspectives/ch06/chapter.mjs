/* Chapter 6 = Canvas Module 6, Pharmaceutical Preparations/Drugs and the Pharmacist in the Health Care.
 * Untagged page 1 = the Activity 3 template (groups of dosage forms). The Module 6 welcome page is cited as Canvas Module 6.
 * Module 6 has no lecture slides. Definitions and examples (6.3–6.8) come from the user's Activity 3 study guide (tag guide), condensed from Ansel. */
export default {
  number: 6,
  title: 'Pharmaceutical Preparations and the Pharmacist',
  pages: [1, 1],
  intro: {
    html: 'Module 6 has no lecture slides. Its welcome page gives the RA 10918 definition of drugs and nine reasons drugs are made into dosage forms (from Ansel’s 10th edition). The Activity 3 template sorts dosage forms into six groups; the definitions, types and commercial examples in 6.3 to 6.8 come from the <b>Activity 3 study guide</b>, condensed from Ansel. Plain page numbers are the <b>Activity 3 template</b>.',
    page: 1
  },
  blankPages: [],
  objectives: [
    'State the RA 10918 definition of drugs and its five inclusions.',
    'Give the reasons drugs are formulated into dosage forms, each with its example.',
    'Name the six groups of dosage forms and the forms listed under each.',
    'Define each dosage form and identify it from a clue or a commercial product.'
  ],
  terms: [
    ['Drugs (RA 10918)', 'Pharmaceutical products (chemical compounds or biological substances, other than food) intended for the treatment, prevention or diagnosis of disease in humans or animals', 'mod:6'],
    ['Main reference for Activity 3', 'Ansel’s Pharmaceutical Dosage Forms and Drug Delivery Systems', 1]
  ],
  plan: [
    { number: '6.1', slug: 'why-dosage-forms', title: 'Drugs and why dosage forms', pages: 'mod:6' },
    { number: '6.2', slug: 'dosage-groups', title: 'Groups of dosage forms', pages: [1, 1] },
    { number: '6.3', slug: 'solid-oral', title: 'Solid dosage forms (oral)', pages: 'guide:2' },
    { number: '6.4', slug: 'solid-non-oral', title: 'Solid dosage forms (non-oral)', pages: 'guide:2' },
    { number: '6.5', slug: 'semisolids', title: 'Semisolids and transdermal systems', pages: 'guide:3' },
    { number: '6.6', slug: 'liquids', title: 'Liquid dosage forms', pages: 'guide:3' },
    { number: '6.7', slug: 'sterile', title: 'Sterile dosage forms', pages: 'guide:4' },
    { number: '6.8', slug: 'novel', title: 'Novel and advanced systems', pages: 'guide:4' }
  ]
};
