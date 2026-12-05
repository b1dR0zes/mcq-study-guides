/* Chapter 4. Page numbers are the book's printed pages. Page 67 is references only; page 68 is blank. */
export default {
  number: 4,
  title: 'Major Intracellular and Extracellular Electrolytes',
  pages: [55, 68],
  intro: {
    html: 'Body fluids carry the ions that keep cells in a steady environment. This chapter covers the six major physiological ions, the electrolytes used to replace them, and how the body and drugs keep acid-base balance.',
    page: 55
  },
  blankPages: [67, 68],
  objectives: [
    'Name the three body fluid compartments and the ions each holds.',
    'Recall the cutoff, causes and symptoms of each electrolyte disorder.',
    'Match each replacement electrolyte with its uses and cautions.',
    'Explain the body’s buffer systems and how the kidneys excrete acid.',
    'Tell the four acid-base imbalances apart by their primary change and compensation.',
    'Match each acid-base therapy salt and combination infusion with its uses.'
  ],
  terms: [
    ['Intracellular fluid', 'Fluid inside the cells; holds potassium, magnesium and phosphate ions', 55],
    ['Extracellular fluid', 'Interstitial plus plasma-and-vascular fluid; holds sodium, chloride and bicarbonate ions', 55],
    ['Hyponatremia', 'Serum sodium below 135 mEq/L; severe below 125 mEq/L', 56],
    ['Hypernatremia', 'Serum sodium above 145 mmol/L', 56],
    ['Hypokalemia', 'Serum potassium below 3.5 mEq/L', 57],
    ['Hyperkalemia', 'Serum potassium above 5.2 mEq/L', 57],
    ['Hypocalcemia', 'Serum calcium below 4.25 mEq/L', 57],
    ['Hypercalcemia', 'Serum calcium above 5.25 mEq/L', 57],
    ['Hypomagnesemia', 'Serum magnesium below 1.4 mEq/L', 58],
    ['Hypophosphatemia', 'Serum phosphate below 1.16 mEq/L', 59],
    ['Acidosis', 'A drop in pH below 7.35', 62],
    ['Alkalosis', 'A rise in pH above 7.45', 62],
    ['Sodium-hydrogen exchange', 'Kidney reaction where sodium meets carbonic acid in tubule cells, giving NaHCO₃ and H⁺', 62],
    ['Potassium triplex', 'Potassium acetate, bicarbonate and citrate together', 65],
    ['Muriate of Hartshorn', 'Ammonium chloride', 66]
  ],
  plan: [
    { number: '4.1', slug: 'body-fluids-sodium-chloride', title: 'Body fluids, sodium and chloride', pages: [55, 56] },
    { number: '4.2', slug: 'potassium-calcium', title: 'Potassium and calcium', pages: [57, 57] },
    { number: '4.3', slug: 'magnesium-phosphate-bicarbonate', title: 'Magnesium, phosphate and bicarbonate', pages: [58, 59] },
    { number: '4.4', slug: 'replacement-electrolytes', title: 'Electrolytes for replacement therapy', pages: [60, 62] },
    { number: '4.5', slug: 'acid-base-balance', title: 'Physiological acid-base balance', pages: [62, 63] },
    { number: '4.6', slug: 'acid-base-therapy', title: 'Acid-base therapy and combination infusions', pages: [64, 66] }
  ]
};
