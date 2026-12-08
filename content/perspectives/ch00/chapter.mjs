/* Chapter 0 = Canvas Orientation module (Week 1), before Module 1.
 * Untagged page numbers are pages of the PHAR 1103 Orientation slides PDF (23 pages).
 * 'ocv:' values are the Orientation module's Canvas pages, by their place in the module:
 * 1 About the Course, 2 Course title, description, learning outcomes, 3 Class policy, Requirement, Grading system,
 * 5 Short history of USC, SHCP, Department of Pharmacy. (Item 4, "University of San Carlos", is an empty page.)
 * Page 4 holds the USC Hymn (2025 revision); its words are not reproduced. Photos are not reused. */
export default {
  number: 0,
  title: 'Orientation: USC, SHCP and the Department of Pharmacy',
  pages: [1, 23],
  intro: {
    html: 'The Orientation module comes before Module 1. It covers the <b>history of USC</b>, its mottos and the <b>institutional graduate attributes</b>, the <b>School of Health Care Professions</b> (SHCP) and its PRU-SERVICE core values, the <b>history of the College/Department of Pharmacy</b>, and the course itself: outcomes, policies and grading. Plain page numbers are pages of the <b>Orientation</b> slides.',
    page: [1, 23]
  },
  blankPages: [1, 11, 16],
  objectives: [
    'Trace the history of USC from the Seminario de San Carlos (1779) to university status (1948).',
    'Match the core values Scientia, Virtus and Devotio to their institutional graduate attributes.',
    'State the SHCP vision, mission and PRU-SERVICE core values, and where the Department of Pharmacy sits.',
    'Recall the key dates and deans in the history of the College/Department of Pharmacy.',
    'State the Department of Pharmacy vision and mission, the BS Pharmacy program outcomes, and the course grading system.'
  ],
  terms: [
    ['Scientia', 'Core value read as “competent”: intellectually superior, professionally reliable, life-long learner', 6],
    ['Virtus', 'Core value read as “noble in character”: morally literate and ethically critical, professionally moral, religiously literate and spiritually engaged', 6],
    ['Devotio', 'Core value read as “communitarian”: public service oriented, culturally sensitive', 6],
    ['PRU-SERVICE', 'SHCP core values: PRUdence, SErvice, ResponsiVeness, Integrity, Compassion, Excellence', 10],
    ['SVD', 'Society of the Divine Word; its missionaries have run USC since 1935', 'ocv:5'],
    ['RH Bldg', 'Robert Hoeppener Building, Talamban campus; the Health Sciences Bldg since 2004', 13]
  ],
  plan: [
    { number: '0.1', slug: 'usc', title: 'History and identity of USC', pages: [2, 5] },
    { number: '0.2', slug: 'attributes', title: 'Institutional graduate attributes', pages: [6, 6] },
    { number: '0.3', slug: 'shcp', title: 'The School of Health Care Professions', pages: [7, 10] },
    { number: '0.4', slug: 'pharmacy-history', title: 'History of the College/Department of Pharmacy', pages: [8, 13] },
    { number: '0.5', slug: 'dop', title: 'Department of Pharmacy vision, mission and program outcomes', pages: [14, 17] },
    { number: '0.6', slug: 'course', title: 'The course: outcomes, content, policies and grading', pages: [18, 23] }
  ]
};
