/* 1.3 Pharmacy as science and practice. Source: Unit 1C pages 6 (product- vs patient-oriented; Skau 2007), 7 (science-practice cycle), 8 (scope of practice and essential functions heading). */
export default {
  slug: 'science-practice',
  number: '1.3',
  title: 'Pharmacy as science and practice',
  pages: [6, 8],
  intro: { html: 'Pharmacy is a <b>science-based profession</b>. Its product-oriented side makes pharmacists <b>drug experts</b>; its patient-oriented side makes them <b>health care professionals</b>. Science and practice feed each other.', page: [6, 7] },
  quick: [
    {
      type: 'diagram',
      id: 'cycle',
      art: 'scipra',
      title: 'Science and practice feed each other',
      page: 7,
      caption: 'Simplified redraw of the slide.',
      labels: {
        left: '<b>Scientific discoveries</b> drive changes in practice (e.g., antibiotics, vaccines)',
        right: '<b>Practice</b> identifies unmet needs that guide new research',
        centre: '<b>Unified identity</b>: pharmacy as both science and practice'
      }
    },
    {
      type: 'table',
      id: 'orient',
      title: 'Two orientations',
      page: 6,
      columns: [{ label: 'Orientation' }, { label: 'Fields', recall: true }, { label: 'Pharmacists as' }],
      rows: [
        ['Product oriented', 'Pharmaceutics, medicinal chemistry, pharmacology; drug discovery and development', 'Drug experts'],
        ['Patient oriented', 'Pharmacokinetics; clinical pharmacy and therapeutics; HTA; health policy and pharmacoeconomics', 'Health care professionals']
      ]
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: '<b>Pharmacokinetics</b> is on the <b>patient-oriented</b> side; pharmacology is product oriented.', page: 6 },
        { html: 'The slide cites Kenneth Skau, “Pharmacy Is a Science-based Profession”, 2007.', page: 6 }
      ]
    }
  ],
  full: [
    {
      id: 'sci',
      title: 'Science and practice',
      page: [6, 8],
      groups: [
        ['Orientations', [['Product oriented (drug experts) vs patient oriented (health care professionals); pharmacy is a true science-based profession.', 6]]],
        ['Cycle', [['Discoveries change practice; practice finds unmet needs for research; one identity.', 7]]],
        ['Next', [['Scope of practice and essential functions of pharmacists (chart of job areas).', 8]]]
      ]
    }
  ],
  summary: [
    'Product oriented: pharmaceutics, medicinal chemistry, pharmacology, drug discovery (drug experts).',
    'Patient oriented: pharmacokinetics, clinical pharmacy, HTA, health policy and pharmacoeconomics (health care professionals).',
    'Discoveries drive practice; practice drives research.'
  ],
  rapid: [
    ['Example discoveries that drove changes in practice', 'Antibiotics, vaccines', 7],
    ['Pharmacists in the product-oriented view', 'Drug experts', 6],
    ['Pharmacists in the patient-oriented view', 'Health care professionals', 6]
  ],
  questions: [
    ['per1-sp-pk', 'r', 6, 'On the slide, pharmacokinetics is listed under:', ['Patient oriented', 'Stated on the slide (page 6).'], ['Product oriented', 'Product oriented lists pharmaceutics, medicinal chemistry and pharmacology (page 6).'], ['Neither', 'It is listed as patient oriented (page 6).'], ['Drug discovery only', 'It is listed as patient oriented (page 6).']],
    ['per1-sp-medchem', 'r', 6, 'Medicinal chemistry belongs to which orientation of pharmacy?', ['Product oriented', 'Stated on the slide (page 6).'], ['Patient oriented', 'Patient oriented lists pharmacokinetics, clinical pharmacy, HTA, policy (page 6).'], ['Public health oriented', 'Not on the slide (page 6).'], ['Business oriented', 'Not on the slide (page 6).']],
    ['per1-sp-cycle', 'r', 7, 'According to the slide, practice contributes to science by:', ['Identifying unmet needs that guide new research', 'Stated on the slide (page 7).'], ['Replacing laboratory research', 'Not on the slide (page 7).'], ['Selling the products of research', 'Not on the slide (page 7).'], ['Setting drug prices', 'Not on the slide (page 7).']],
    ['per1-sp-ex', 'r', 7, 'Which examples does the slide give of scientific discoveries that drove changes in practice?', ['Antibiotics and vaccines', 'Stated on the slide (page 7).'], ['Mortar and pestle', 'A symbol of pharmacy (page 5).'], ['Telepharmacy and e-prescriptions', 'Not on the slide (page 7).'], ['Herbal teas', 'Not on the slide (page 7).']],
    ['per1-sp-expert', 'r', 6, 'In the product-oriented view, pharmacists are seen as:', ['Drug experts', 'Stated on the slide (page 6).'], ['Health care professionals', 'That is the patient-oriented label (page 6).'], ['Salespeople', 'Not on the slide (page 6).'], ['Regulators', 'Not on the slide (page 6).']]
  ]
};
