/* Chapter 2 = Canvas Module 2, Attributes and Roles of Pharmacists.
 * Untagged page numbers are pages of the Seven Star Pharmacist article (J Young Pharm 2014, 3 pages). */
export default {
  number: 2,
  title: 'Attributes and Roles of Pharmacists',
  pages: [1, 3],
  intro: {
    html: 'Module 2 is built on the WHO <b>seven-star pharmacist</b> concept and on the functions RA 10918 gives pharmacists, some exclusive to licensed pharmacists and some not. Plain page numbers are pages of the <b>Seven Star Pharmacist</b> article.',
    page: 1
  },
  blankPages: [],
  objectives: [
    'Name the seven roles of the WHO seven-star pharmacist and describe each.',
    'Describe how the pharmacist’s role changed from compounder to drug therapy manager.',
    'Sort the RA 10918 scope of practice into exclusive and non-exclusive functions.'
  ],
  terms: [
    ['Seven-star pharmacist', 'WHO concept (March 2014): caregiver, decision-maker, communicator, manager, life-long learner, teacher, leader', 1],
    ['Pharmacist', '“A person prepared to formulate, dispense, and provide clinical information on drugs or medications to health professionals and patients”', 1],
    ['Continuing Professional Development (ACPE)', 'The lifelong process of active participation in learning activities that helps develop and maintain continuing competence, enhance practice and support career goals', 2],
    ['Leader', 'One who can create an idea or vision and motivate other team members to achieve it', 3]
  ],
  plan: [
    { number: '2.1', slug: 'seven-star', title: 'The seven-star pharmacist', pages: [1, 3] },
    { number: '2.2', slug: 'changing-role', title: 'The pharmacist’s changing role', pages: [1, 1] },
    { number: '2.3', slug: 'functions', title: 'Exclusive and non-exclusive functions (RA 10918)', pages: 'ra:4' }
  ]
};
