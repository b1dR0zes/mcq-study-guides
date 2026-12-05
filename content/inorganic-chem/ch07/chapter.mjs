/* Chapter 7. Page numbers are the book's printed pages. Page 100 is references only. */
export default {
  number: 7,
  title: 'Dental Products',
  pages: [95, 100],
  intro: {
    html: 'Dental products clean and protect the teeth and their accessories. The pharmacist’s interest is in four groups: polishing, cleaning, desensitizing and anticaries agents, with fluoride at the center.',
    page: 95
  },
  blankPages: [100],
  objectives: [
    'Name the main toothpaste ingredient groups, with an example of each.',
    'Describe the parts of a tooth and how dental caries forms.',
    'Explain dental fluorosis and the fluoride levels linked to it.',
    'Compare sodium fluoride and stannous fluoride as topical anticaries agents.',
    'Recall the make-up and grades of pumice and how desensitizing agents act.'
  ],
  terms: [
    ['Dental products', 'Articles that clean and protect the teeth and accessories such as dentures, crowns and implants', 95],
    ['Tartar', 'Calcium and magnesium from saliva deposited on the teeth', 95],
    ['Enamel', 'The hardest, white outer part of the tooth, mostly calcium phosphate', 96],
    ['Dentin', 'Layer under the enamel, made of living cells that secrete a hard mineral', 96],
    ['Cementum', 'Connective tissue binding the tooth roots to the gums and jawbone', 96],
    ['Dental caries', 'Tooth decay, attributed to Streptococcus mutans', 96],
    ['Dental fluorosis', 'Mottled enamel from too much fluoride in the tissue fluids', 97],
    ['Pumice', 'Volcanic dental abrasive of aluminum, potassium and sodium silicates', 98],
    ['Desensitizing agent', 'A product that reduces the sensitivity of the teeth', 99]
  ],
  plan: [
    { number: '7.1', slug: 'toothpaste-ingredients', title: 'Dental products and toothpaste ingredients', pages: [95, 95] },
    { number: '7.2', slug: 'teeth-caries-fluorosis', title: 'Teeth, caries and fluorosis', pages: [96, 97] },
    { number: '7.3', slug: 'anticaries-fluorides', title: 'Anticaries fluorides', pages: [97, 98] },
    { number: '7.4', slug: 'dentifrices-desensitizers', title: 'Dentifrices, pumice and desensitizers', pages: [98, 99] }
  ]
};
