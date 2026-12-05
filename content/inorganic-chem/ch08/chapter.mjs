/* Chapter 8. Page numbers are the book's printed pages. */
export default {
  number: 8,
  title: 'Miscellaneous Inorganic Pharmaceutical Agents',
  pages: [101, 109],
  intro: {
    html: 'This chapter covers inhalants, expectorants and emetics, and antidotes. Some end up inside finished products. Others are kept in emergency and operating rooms, where the pharmacist may be in charge of the inventory.',
    page: 101
  },
  blankPages: [109],
  objectives: [
    'Name the four groups of agents in this chapter and say what each one does.',
    'Match each official medical gas with its synonyms, cylinder color and main use.',
    'Explain how aromatic ammonia spirit revives a person who has fainted.',
    'Explain how expectorants and low-dose emetics increase respiratory secretions.',
    'Tell physiological, chemical and mechanical antidotes apart, with the book’s example of each.',
    'Recall the official category of every agent in the chapter.'
  ],
  terms: [
    ['Inhalant', 'Agent, usually a gas, for conditions where hypoxia is a symptom, or a respiratory stimulant', 101],
    ['Expectorant', 'Agent that stimulates respiratory secretions and eases coughing out phlegm', 101],
    ['Emetic', 'Agent that induces vomiting', 101],
    ['Antidote', 'Agent that counteracts a poison', 107],
    ['Dyspnea', 'Difficulty in breathing', 102],
    ['Angioma', 'Tumor made up of lymph and blood vessels', 103],
    ['Bends', 'Formation of bubbles in the blood (diving)', 103],
    ['Coercible', 'Condensable (said of nitrous oxide gas)', 104],
    ['Empyreuma', 'Smell of animal or vegetable matter charred in a closed vessel', '104–105'],
    ['Physiological antidote', 'Counters a poison by producing other effects', 107],
    ['Chemical antidote', 'Counters a poison by changing its chemical nature', 107],
    ['Mechanical antidote', 'Counters a poison by preventing its absorption', 107]
  ],
  plan: [
    { number: '8.1', slug: 'four-groups', title: 'The four groups at a glance', pages: 101 },
    { number: '8.2', slug: 'inhalants', title: 'Inhalants', pages: [102, 104] },
    { number: '8.3', slug: 'respiratory-stimulants', title: 'Respiratory stimulants', pages: [104, 105] },
    { number: '8.4', slug: 'expectorants-emetics', title: 'Expectorants and emetics', pages: [105, 106] },
    { number: '8.5', slug: 'antidotes', title: 'Antidotes', pages: [107, 108] }
  ]
};
