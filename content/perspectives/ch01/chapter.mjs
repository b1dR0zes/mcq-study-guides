/* Chapter 1 = Canvas Module 1, Introduction.
 * Untagged page numbers are pages of the Unit 1C slides PDF (Evolution of Pharmacy Practice, 32 pages).
 * The Great Moments history deck is cited as History slides (slides 2–41 = moments 1–40); its paintings are copyrighted and not reused. */
export default {
  number: 1,
  title: 'Introduction: History and Evolution of Pharmacy',
  pages: [1, 32],
  intro: {
    html: 'Module 1 covers the history of pharmacy (the <b>Great Moments</b> deck and the Module 1 page on Philippine pharmacy) and <b>Unit 1C</b>, Evolution of Pharmacy Practice: pharmacy as science and practice, the scope of practice, and new dimensions. Plain page numbers are pages of the <b>Unit 1C</b> slides. The exam outline also names Carolinian attributes, but the course files have no text on them, so they are not covered here.',
    page: 1
  },
  blankPages: [1],
  objectives: [
    'Trace the major moments in the history of pharmacy, worldwide and in the Philippines.',
    'Explain the symbols of pharmacy and the WHO definitions of health.',
    'Describe pharmacy as both a science and a practice.',
    'Name the practice settings and the laws on pharmacists as vaccinators.',
    'Define pharmaceutical care, clinical pharmacy, pharmacoeconomics and HTA, and list patient rights and responsibilities.'
  ],
  terms: [
    ['Bowl of Hygieia', 'A bowl with the serpent of Epidaurus coiled around it; the internationally recognized symbol of the pharmacy profession', 5],
    ['Rx', 'Symbol meaning “prescription”; from the Latin “recipere”, literally “Take…”', 5],
    ['Pharmaceutical care', '“The responsible provision of drug therapy for the purpose of achieving definite outcomes that improve or maintain a patient’s quality of life” (Hepler and Strand, 1990)', 18],
    ['Clinical pharmacy', 'Practice where pharmacists interact with the health care team, interview and assess patients, make therapeutic recommendations, monitor responses and provide medicines information', 21],
    ['Pharmacoeconomics', 'A branch of health economics balancing costs and benefits of an intervention, to maximize value to patients, payers and society through data-driven decisions', 24],
    ['Health technology assessment', 'Systematic evaluation of the properties, effects or impact of health technologies, to solve a health problem and improve quality of life and outcomes', 26],
    ['Galenicals', 'Pharmaceuticals compounded by mechanical means, named after Galen', 'hist:10']
  ],
  plan: [
    { number: '1.1', slug: 'history', title: 'Great moments in pharmacy history', pages: 'hist:2-41' },
    { number: '1.2', slug: 'symbols', title: 'Health, policy and the symbols of pharmacy', pages: [2, 5] },
    { number: '1.3', slug: 'science-practice', title: 'Pharmacy as science and practice', pages: [6, 8] },
    { number: '1.4', slug: 'laws-vaccines', title: 'RA 10918, vaccination and COVID-19 laws', pages: [9, 15] },
    { number: '1.5', slug: 'settings-care', title: 'Settings, pharmaceutical care and clinical pharmacy', pages: [16, 22] },
    { number: '1.6', slug: 'econ-hta', title: 'Pharmacoeconomics and HTA', pages: [23, 29] },
    { number: '1.7', slug: 'patient-view', title: 'The patient’s viewpoint', pages: [30, 32] }
  ]
};
