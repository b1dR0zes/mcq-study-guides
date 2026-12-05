/* Chapter 3. Page numbers are the book's printed pages. Page 53 is references only; page 54 is blank. */
export default {
  number: 3,
  title: 'Essential, Trace, and Nonessential Ions',
  pages: [41, 54],
  intro: {
    html: 'Essential ions have special biochemical jobs the body cannot do without. Trace ions are needed only in minute amounts but still matter. Nonessential ions are not needed, though some help as drugs and some are toxic at environmental levels.',
    page: 41
  },
  blankPages: [53, 54],
  objectives: [
    'Tell essential, trace and nonessential ions apart.',
    'Recall the RDA, food sources, functions, deficiency signs and toxicity of each essential and trace ion.',
    'Compare the official iron compounds by their elemental iron content.',
    'Match each official iodine product with its use.',
    'Recall each nonessential ion’s compounds, uses and named toxicity.'
  ],
  terms: [
    ['Essential ions', 'Ions the body needs for normal function, with specialized biochemical roles', 41],
    ['Trace ions', 'Ions needed in minute quantities that are still important to physiology', 41],
    ['Nonessential ions', 'Ions not generally needed by the body; some act as drugs, some are toxic', 41],
    ['Hemochromatosis', 'Excess iron building up in tissues', 43],
    ['Koilonychia', 'Spoon nails, a sign of hypochromic anemia in iron deficiency', 42],
    ['Angular stomatitis', 'Inflammation of the corners of the mouth', 42],
    ['Wilson’s disease', 'Genetic disease with excess copper in brain, liver and kidney', 45],
    ['Iodism', 'Too much iodine: salivary gland pain, watery eyes, worse acne', 46],
    ['Atelectasis', 'Collapse of the expanded lung', 47],
    ['Perosis', 'Slipping of the Achilles tendon with joint deformity (birds, manganese deficiency)', 48],
    ['Manganism', 'Chronic manganese poisoning with mental and movement disturbances', 48],
    ['Fluorosis', 'Mottling of teeth from too much fluoride', 49],
    ['Mees’ lines', 'White spots (leukonychia) in the fingernails from arsenic', 50],
    ['Argyria', 'Skin discoloration from silver', 51],
    ['Plumbism', 'Cumulative lead poisoning that inhibits heme synthesis', 51],
    ['Hydrargyria', 'Acute mercury poisoning from swallowing a soluble mercuric salt', 52]
  ],
  plan: [
    { number: '3.1', slug: 'ion-classes-iron', title: 'Ion classes and iron', pages: [41, 44] },
    { number: '3.2', slug: 'copper-zinc', title: 'Copper and zinc', pages: [44, 45] },
    { number: '3.3', slug: 'iodine', title: 'Iodine', pages: [46, 47] },
    { number: '3.4', slug: 'chromium-to-selenium', title: 'Chromium, manganese, molybdenum and selenium', pages: [47, 49] },
    { number: '3.5', slug: 'nonessential-fluoride-to-aluminum', title: 'Nonessential ions: fluoride to aluminum', pages: [49, 51] },
    { number: '3.6', slug: 'nonessential-silver-to-strontium', title: 'Nonessential ions: silver to strontium', pages: [51, 52] }
  ]
};
