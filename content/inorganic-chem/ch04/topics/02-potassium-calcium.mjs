/* 4.2 Potassium and calcium. Source: p. 57. */
export default {
  slug: 'potassium-calcium',
  number: '4.2',
  title: 'Potassium and calcium',
  pages: [57, 57],
  intro: { html: 'Potassium is the main cation inside the cells and drives nerves and muscles. Calcium sits almost entirely in teeth and bones. Each has a low and a high disorder with its own cutoff.', page: 57 },
  quick: [
    {
      type: 'numbers',
      id: 'k-ca-numbers',
      items: [
        { n: 'About 3%', label: 'Share of body potassium in the extracellular fluid', page: 57 },
        { n: '99%', label: 'Share of body calcium in teeth and bones', page: 57 },
        { n: '1%', label: 'Share of calcium in extracellular and intracellular fluid together', page: 57 }
      ]
    },
    {
      type: 'table',
      id: 'k-ca-disorders',
      title: 'Potassium and calcium disorders',
      page: 57,
      columns: [{ label: 'Condition' }, { label: 'Cutoff', recall: true }, { label: 'Key causes', recall: true }, { label: 'Symptoms', recall: true }],
      rows: [
        ['Hypokalemia', 'Below 3.5 mEq/L', 'Vomiting, diarrhea, burns, hemorrhages, diabetic coma; potassium-free IV fluids; thiazide overuse; alkalosis', 'Abdominal distention, less peristalsis, vertigo, malaise, muscular weakness'],
        ['Hyperkalemia', 'Above 5.2 mEq/L', 'Certain types of kidney damage', 'Abdominal cramps, bradycardia, oliguria or anuria, muscle cramps'],
        ['Hypocalcemia', 'Below 4.25 mEq/L', 'Hypoparathyroidism, vitamin D deficiency, osteoblastic metastasis, steatorrhea, Cushing’s syndrome, acute pancreatitis, acute hyperphosphatemia', 'Anxiety, irritability, tetany, weak cardiac contractions, poor clotting, fractures'],
        ['Hypercalcemia', 'Above 5.25 mEq/L', 'Primary hyperparathyroidism', 'Depression, flabby muscles, heart block, cardiac arrest in systole, fractures, bone pain, kidney stones']
      ]
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Overuse of <b>thiazide diuretics</b> and <b>alkalosis</b> are both causes of hypokalemia.', page: 57 },
        { html: 'Hyperkalemia slows the heart (<b>bradycardia</b>); hypercalcemia can cause <b>cardiac arrest in systole</b>.', page: 57 },
        { html: 'In hypocalcemia the blood <b>does not clot normally</b>.', page: 57 }
      ]
    }
  ],
  full: [
    {
      id: 'potassium',
      title: 'Potassium (K⁺)',
      page: 57,
      groups: [
        ['Roles and sources', [
          'Potassium is the major intracellular cation. Large amounts are found in the gastrointestinal tract and about 3% in the extracellular fluid.',
          'It promotes the transmission and conduction of nerve impulses and the contraction of skeletal, cardiac and smooth muscle.',
          'It helps regulate intracellular osmolality and maintain acid-base balance (see <a href="@ch01/alkali-metals#potassium">1.2 Potassium</a>).',
          'It promotes enzyme action for cellular metabolism.',
          'Food sources: vegetables, fruits, dry fruits, nuts and milk.'
        ]],
        ['Hypokalemia', [
          'Serum potassium below 3.5 mEq/L.',
          'Causes: vomiting, diarrhea, burns, hemorrhages, diabetic coma; IV infusion of solutions lacking potassium; overuse of thiazide diuretics; alkalosis.',
          'Symptoms: abdominal distention, decreased peristalsis, vertigo, malaise and muscular weakness.'
        ]],
        ['Hyperkalemia', [
          'Serum potassium above 5.2 mEq/L.',
          'Cause: certain types of kidney damage.',
          'Symptoms: abdominal cramps, bradycardia, oliguria or anuria, and muscle cramps.'
        ]]
      ]
    },
    {
      id: 'calcium',
      title: 'Calcium (Ca²⁺)',
      page: 57,
      groups: [
        ['Roles and sources', [
          'Found in teeth and bones (99%), with only 1% in extracellular and intracellular fluid together.',
          'Functions: neuromuscular activity, cardiac contraction, cell permeability, blood clotting, and building bones and teeth (see <a href="@ch01/alkaline-earth-metals#calcium">1.4 Calcium</a>).',
          'Food sources: milk, cheese, vegetables (beans and greens), meats and salmon.'
        ]],
        ['Hypocalcemia', [
          'Serum calcium below 4.25 mEq/L.',
          'Causes: hypoparathyroidism; vitamin D deficiency; osteoblastic metastasis (spreading bone cancer); steatorrhea (fatty stool); Cushing’s syndrome (hyperactive adrenal cortex); acute pancreatitis; acute hyperphosphatemia.',
          'Symptoms: anxiety, irritability, tetany, weak cardiac contractions, blood that does not clot normally, and fractures.'
        ]],
        ['Hypercalcemia', [
          'Serum calcium above 5.25 mEq/L.',
          'Cause: primary hyperparathyroidism.',
          'Symptoms: depression or apathy, flabby muscles, signs of heart block, cardiac arrest in systole, pathologic fractures.',
          'Also: deep pain over bony areas, thinning of bones, and calcium stones in the kidneys.'
        ]]
      ]
    }
  ],
  summary: [
    'Potassium: major intracellular cation; about 3% in extracellular fluid; nerves, muscle contraction, osmolality, acid-base, enzymes.',
    'Hypokalemia below 3.5 mEq/L (vomiting, thiazides, alkalosis); hyperkalemia above 5.2 mEq/L (kidney damage; bradycardia).',
    'Calcium: 99% in teeth and bones; nerves, heart, clotting, bone.',
    'Hypocalcemia below 4.25 mEq/L (tetany, poor clotting); hypercalcemia above 5.25 mEq/L (primary hyperparathyroidism).'
  ],
  rapid: [
    ['Major intracellular cation', 'potassium', 57],
    ['Potassium share in extracellular fluid', 'about 3%', 57],
    ['Hyperkalemia cause', 'certain types of kidney damage', 57],
    ['Potassium food sources', 'vegetables, fruits, dry fruits, nuts, milk', 57],
    ['Calcium share in teeth and bones', '99%', 57],
    ['Hypocalcemia cutoff', 'below 4.25 mEq/L', 57],
    ['Hypercalcemia cause', 'primary hyperparathyroidism', 57],
    ['Calcium food sources', 'milk, cheese, beans and greens, meats, salmon', 57]
  ],
  questions: [
    ['ch04-k-major', 'r', 57, 'Which is the major intracellular cation?', ['Potassium', 'The book names potassium (p. 57).'], ['Sodium', 'Sodium is the principal extracellular cation (p. 56).'], ['Chloride', 'Chloride is the major extracellular anion (p. 56).'], ['Phosphate', 'Phosphate is the principal intracellular anion (p. 58).']],
    ['ch04-k-hypo-cutoff', 'r', 57, 'Hypokalemia is a serum potassium level below what value?', ['3.5 mEq/L', 'The book’s cutoff is 3.5 mEq/L (p. 57).'], ['5.2 mEq/L', 'Above 5.2 mEq/L is hyperkalemia (p. 57).'], ['4.25 mEq/L', '4.25 mEq/L is the hypocalcemia cutoff (p. 57).'], ['1.4 mEq/L', '1.4 mEq/L is the hypomagnesemia cutoff (p. 58).']],
    ['ch04-k-thiazide', 'r', 57, 'Overuse of thiazide diuretics is a cause of which disorder?', ['Hypokalemia', 'Thiazide overuse is a cause of hypokalemia (p. 57).'], ['Hyperkalemia', 'Hyperkalemia comes from certain kidney damage (p. 57).'], ['Hypercalcemia', 'Hypercalcemia comes from primary hyperparathyroidism (p. 57).'], ['Hypernatremia', 'Hypernatremia comes from Cushing’s, dehydration, brain injury and excess sodium salts (p. 56).']],
    ['ch04-k-hyper-signs', 'r', 57, 'Which disorder has bradycardia, oliguria and muscle cramps among its signs?', ['Hyperkalemia', 'These are hyperkalemia symptoms, and kidney damage is its cause (p. 57).'], ['Hypokalemia', 'Hypokalemia gives abdominal distention, less peristalsis and weakness (p. 57).'], ['Hypercalcemia', 'Hypercalcemia gives flabby muscles, heart block and kidney stones (p. 57).'], ['Hyponatremia', 'Hyponatremia gives nausea, headaches and weakness (p. 56).']],
    ['ch04-ca-distribution', 'r', 57, 'Where is 99% of the body’s calcium found?', ['In teeth and bones', 'Only 1% is in the body fluids (p. 57).'], ['In the extracellular fluid', 'Extracellular and intracellular fluid together hold only 1% (p. 57).'], ['In the intracellular fluid', 'Extracellular and intracellular fluid together hold only 1% (p. 57).'], ['In the gastrointestinal tract', 'The book places large amounts of potassium there (p. 57).']],
    ['ch04-ca-hyper-cause', 'r', 57, 'Which is a cause of hypercalcemia?', ['Primary hyperparathyroidism', 'This is the cause in the book’s table (p. 57).'], ['Hypoparathyroidism', 'Hypoparathyroidism causes hypocalcemia (p. 57).'], ['Vitamin D deficiency', 'Vitamin D deficiency causes hypocalcemia (p. 57).'], ['Acute pancreatitis', 'Acute pancreatitis causes hypocalcemia (p. 57).']],
    ['ch04-ca-hypo-signs', 'r', 57, 'Which group of signs fits hypocalcemia?', ['Tetany, weak cardiac contractions and abnormal blood clotting', 'These are hypocalcemia symptoms (p. 57).'], ['Flabby muscles and calcium stones in the kidneys', 'These are hypercalcemia symptoms (p. 57).'], ['Bradycardia and oliguria', 'These are hyperkalemia symptoms (p. 57).'], ['Flushed dry skin and restlessness', 'These are hypernatremia symptoms (p. 56).']],
    ['ch04-ap-k', 'ap', 57, 'A patient on long-term thiazide diuretics has a serum potassium of 3.1 mEq/L. The disorder and the oral replacement of choice are:', ['Hypokalemia; potassium chloride', 'Below 3.5 mEq/L is hypokalemia, and thiazides cause it (p. 57); KCl is the oral drug of choice (p. 60).'], ['Hyperkalemia; potassium chloride', 'Hyperkalemia is above 5.2 mEq/L (p. 57).'], ['Hypokalemia; calcium chloride', 'Calcium chloride replaces calcium (p. 60).'], ['Hypocalcemia; calcium gluconate', 'The low value is potassium (p. 57).']]
  ]
};
