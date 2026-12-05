/* Chapter 9. Page numbers are the book's printed pages. Page 123 is references only; page 124 is blank. */
export default {
  number: 9,
  title: 'Pharmaceutical Excipients',
  pages: [111, 124],
  intro: {
    html: 'Excipients are the non-drug parts of a formulation. They help keep a dosage form stable and protected. Each class has one job, from lowering surface tension to helping a tablet break apart.',
    page: 111
  },
  blankPages: [123, 124],
  objectives: [
    'Match each excipient class to the dosage forms it serves.',
    'Classify surfactants and give an example of each class.',
    'Name examples of suspending agents, antioxidants, synergists and preservatives.',
    'Compare the sugar, polysaccharide and inorganic diluents, with their drawbacks.',
    'Explain the jobs of binders, disintegrants, sweeteners, glidants, lubricants, anti-adhesives and adsorbents.'
  ],
  terms: [
    ['Pharmaceutical excipients', 'Non-drug adjuncts in a formulation that aid the stability, concentration and protection of the final dosage form', 111],
    ['Surfactants', 'Excipients that lower the interfacial tension between the dispersed phase and the dispersion medium', 112],
    ['Emulsifying agents', 'Excipients that keep the dispersed phase and dispersion medium of an emulsion stable', 113],
    ['Suspending agents', 'Excipients that increase the viscosity of the continuous phase', 113],
    ['Dispersants', 'Charged excipients that raise the zeta potential and discourage aggregation', 114],
    ['Synergist', 'An excipient that enhances antioxidants by its presence alone', 114],
    ['Preservatives', 'Excipients that prevent microbial growth and large-scale chemical change', 115],
    ['Diluents', 'Inactive solids that bring up tablet weight so it can be compressed', 115],
    ['Binder', 'An additive that holds a tablet’s ingredients together before compression', 119],
    ['Disintegrants', 'Excipients that break compressed tablets into finer particles in G.I. fluid', 120],
    ['Glidants', 'Excipients that improve granule flow from the hopper into the die cavity', 121],
    ['Lubricants', 'Excipients that reduce interaction between particles and the die during compression and ejection', 121],
    ['Anti-adhesives', 'Inert excipients that stop the tablet sticking to die walls and punches', 121],
    ['Adsorbents', 'Excipients that take up fluid and moisture to keep products dry', 122]
  ],
  plan: [
    { number: '9.1', slug: 'overview-surfactants', title: 'Excipient classes and surfactants', pages: [111, 113] },
    { number: '9.2', slug: 'dispersion-agents', title: 'Emulsifying, suspending, flocculating and wetting agents', pages: [113, 114] },
    { number: '9.3', slug: 'antioxidants-preservatives', title: 'Antioxidants and preservatives', pages: [114, 115] },
    { number: '9.4', slug: 'sugar-diluents', title: 'Diluents: lactose and sugars', pages: [115, 117] },
    { number: '9.5', slug: 'starch-inorganic-diluents', title: 'Diluents: polysaccharides and inorganic compounds', pages: [117, 119] },
    { number: '9.6', slug: 'binders-disintegrants-sweeteners', title: 'Binders, disintegrants and sweeteners', pages: [119, 120] },
    { number: '9.7', slug: 'flow-aids-adsorbents', title: 'Glidants, lubricants, anti-adhesives and adsorbents', pages: [121, 122] }
  ]
};
