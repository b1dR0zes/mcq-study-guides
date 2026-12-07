/* Chapter 5 = Canvas Module 5, Roles of Pharmacists in Selected Areas of Practice.
 * Untagged page numbers are pages of the Unit 5 Part 1 slides PDF. Part 2 and Part 3 are tagged. */
export default {
  number: 5,
  title: 'Roles of Pharmacists in Selected Areas of Practice',
  pages: [1, 17],
  intro: {
    html: 'Module 5 surveys where pharmacists work (community, hospital, institutional, industry, marketing, government, academe, research), the expanded roles (pharmaceutical care, clinical pharmacy, MTM, pharmacoeconomics, HTA) and how new drugs are discovered and developed. Plain page numbers are pages of the <b>Unit 5 Part 1</b> slides; Parts 2 and 3 are named in each citation.',
    page: [3, 5]
  },
  // Page 1 is blank; page 2 is the title slide.
  blankPages: [1, 2],
  objectives: [
    'List the eight pharmacy practice settings and describe the pharmacist’s tasks in each.',
    'Explain pharmaceutical care, drug therapy problems and the pharmaceutical care cycle.',
    'Describe clinical pharmacy, MTM services, pharmacoeconomics and HTA.',
    'Trace a new drug from discovery through preclinical testing, clinical phases 1–4 and NDA review.',
    'Give the slides’ plant and animal sources of drugs and define a lead compound.'
  ],
  terms: [
    ['Hospital formulary', 'A continually revised compilation of pharmaceuticals reflecting the current clinical judgment of the medical staff', 12],
    ['Institutional pharmacies', 'Pharmacies of institutions or organizations serving only their employees and qualified dependents', 13],
    ['Pharmaceutical marketing', 'The process by which the market for pharmaceutical care is actualized', 15],
    ['Pharmaceutical care', 'The responsible provision of drug therapy to achieve definite outcomes that improve or maintain a patient’s quality of life (Hepler and Strand, 1990)', 'partb:6'],
    ['Drug therapy problem', 'An undesirable patient experience involving, or suspected to involve, drug therapy that interferes with a desired outcome', 'partb:7'],
    ['Health technology assessment', 'Systematic evaluation of the properties, effects or impacts of health technology; its main purpose is to inform policy decisions', 'partb:24'],
    ['Preclinical study', 'A study testing a drug, procedure or treatment in animals, to collect safety data before human trials', 'partc:6'],
    ['Clinical trial (NIH)', 'A research study assigning human subjects to interventions to evaluate effects on health-related biomedical or behavioral outcomes', 'partc:7'],
    ['Lead compound', 'A prototype chemical compound with a fundamental desired biologic or pharmacologic activity', 'partc:17']
  ],
  plan: [
    { number: '5.1', slug: 'settings', title: 'Pharmacy practice settings', pages: [3, 5] },
    { number: '5.2', slug: 'community-hospital', title: 'Community, hospital and institutional pharmacy', pages: [6, 13] },
    { number: '5.3', slug: 'industry-govt', title: 'Industry, marketing, government and academe', pages: [14, 17] },
    { number: '5.4', slug: 'pharm-care', title: 'Pharmaceutical care and the patient', pages: 'partb:2-12' },
    { number: '5.5', slug: 'clinical-mtm', title: 'Clinical pharmacy and MTM', pages: 'partb:13-19' },
    { number: '5.6', slug: 'econ-hta', title: 'Pharmacoeconomics and HTA', pages: 'partb:20-27' },
    { number: '5.7', slug: 'drug-dev', title: 'Drug discovery and development', pages: 'partc:2-10' },
    { number: '5.8', slug: 'drug-sources', title: 'Sources of new drugs and lead compounds', pages: 'partc:11-19' }
  ]
};
