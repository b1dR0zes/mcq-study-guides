/* 4.3 Magnesium, phosphate and bicarbonate. Source: pp. 58–59. */
export default {
  slug: 'magnesium-phosphate-bicarbonate',
  number: '4.3',
  title: 'Magnesium, phosphate and bicarbonate',
  pages: [58, 59],
  intro: { html: 'Magnesium and phosphate are stored mostly in bone and work inside the cells. Bicarbonate is the body’s most important buffer. Its loss or excess gives metabolic acidosis or alkalosis.', page: 58 },
  quick: [
    {
      type: 'numbers',
      id: 'mg-po4-numbers',
      items: [
        { n: '50%', label: 'Magnesium in bones', page: 58 },
        { n: '49%', label: 'Magnesium in intracellular fluid (1% extracellular)', page: 58 },
        { n: '85%', label: 'Phosphate in bones (roughly)', page: 58 },
        { n: '15%', label: 'Phosphate in intracellular fluid (about)', page: 58 }
      ]
    },
    {
      type: 'table',
      id: 'mg-po4-disorders',
      title: 'Magnesium and phosphate disorders',
      page: [58, 59],
      columns: [{ label: 'Condition' }, { label: 'Cutoff', recall: true }, { label: 'Key causes', recall: true }, { label: 'Symptoms', recall: true }],
      rows: [
        ['Hypomagnesemia', 'Below 1.4 mEq/L', 'Alcoholism, large burns, chronic diarrhea, polyuria, hypercalcemia, hyperaldosteronism, malabsorption', 'Hyperirritability, tetany-like signs, increased tendon reflexes, hypertension, dysrhythmias'],
        ['Hypermagnesemia', 'Above 1.8 mEq/L', 'Renal failure, excessive intake, hypothyroidism, Addison’s disease, milk alkali syndrome', 'CNS depression, lethargy, paralysis, lost deep tendon reflexes, hypotension, heart block, respiratory depression'],
        ['Hypophosphatemia', 'Below 1.16 mEq/L', 'Vitamin D deficiency (rickets), hyperparathyroidism, poor tubular reabsorption', 'Muscle weakness, tremors, bone pain, tissue hypoxia, weak pulse, hyperventilation, anorexia'],
        ['Hyperphosphatemia', 'Above 3.23 mEq/L', 'Shift out of cells, more GI intake or IV phosphorus, reduced renal excretion', 'Tetany, flaccid paralysis, muscular weakness, tachycardia, nausea, diarrhea, abdominal cramps']
      ]
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Hyperparathyroidism <b>lowers</b> serum phosphate: more parathyroid hormone blocks renal tubular phosphate reabsorption.', page: 59 },
        { html: 'Too much <b>baking soda</b> or antacids for peptic ulcers can cause metabolic <b>alkalosis</b>.', page: 59 },
        { html: 'Hypomagnesemia <b>raises</b> tendon reflexes; hypermagnesemia <b>abolishes</b> deep tendon reflexes.', page: 58 }
      ]
    }
  ],
  full: [
    {
      id: 'magnesium',
      title: 'Magnesium (Mg²⁺)',
      page: 58,
      groups: [
        ['Roles and sources', [
          'Distributed in bones (50%) and body fluids (49% intracellular, 1% extracellular).',
          'The book calls it the second most abundant cation in the body; page 7 calls it the second most abundant intracellular cation.',
          'It influences neuromuscular activity, helps other electrolytes with cardiac contraction, activates many enzymes, and affects the use of potassium, calcium and protein (see <a href="@ch01/alkaline-earth-metals#magnesium">1.4 Magnesium</a>).',
          'Food sources: green vegetables, whole grains, fish and seafood, and nuts.'
        ]],
        ['Hypomagnesemia', [
          'Serum magnesium below 1.4 mEq/L.',
          'Causes: alcoholism; burns over a large area; chronic diarrhea; polyuria, as in uncontrolled diabetes and recovery from acute kidney failure.',
          'More causes: hypercalcemia; hyperaldosteronism; malabsorption syndromes such as celiac disease and inflammatory bowel disease.',
          'Symptoms: hyperirritability, tetany-like symptoms, increased tendon reflexes, hypertension, cardiac dysrhythmias.'
        ]],
        ['Hypermagnesemia', [
          'Serum magnesium above 1.8 mEq/L.',
          'Causes: renal failure; excessive intake; hypothyroidism; Addison’s disease; familial hypocalciuric hypercalcemia; milk alkali syndrome; depression.',
          'Symptoms: CNS depression; lethargy, drowsiness, weakness, paralysis, loss of deep tendon reflexes.',
          'Also: hypotension, complete heart block, flushing and respiratory depression.'
        ]]
      ]
    },
    {
      id: 'phosphorus',
      title: 'Phosphorus (as phosphate)',
      page: [58, 59],
      groups: [
        ['Roles and sources', [
          ['Present in the body as phosphate, the principal anion of the intracellular fluid. About 15% is intracellular and roughly 85% is in bone.', 58],
          ['Functions: neuromuscular activity, durable bones and teeth, ATP formation, use of B vitamins, transmission of hereditary traits.', 58],
          ['Also: metabolism of carbohydrates, proteins and fats, and a part in acid-base balance.', 58],
          ['Food sources: whole grains, cereal, cheese, milk, eggs, dry beans, beef, pork, fish, poultry and most carbonated beverages.', 58]
        ]],
        ['Hypophosphatemia', [
          ['Serum phosphate below 1.16 mEq/L.', 59],
          ['Cause: vitamin D deficiency (rickets), probably from decreased intestinal calcium absorption.', 59],
          ['Cause: hyperparathyroidism. More parathyroid hormone inhibits renal tubular phosphate reabsorption, so urinary phosphate rises and serum phosphate falls.', 59],
          ['Cause: poor tubular phosphate reabsorption from other causes, such as infection or cancers, and possibly long-term aluminum.', 59],
          ['Symptoms: muscle weakness, tremors, bone pain, tissue hypoxia, weak pulse, hyperventilation, anorexia.', 59]
        ], [{ type: 'booknote', id: 'aluminum-note', html: 'The printed list of causes breaks off at “possible long term aluminum”, so the book does not finish the thought. The site adds nothing to it, and no question tests it.', page: 59 }]],
        ['Hyperphosphatemia', [
          ['Serum phosphorus above 3.23 mEq/L.', 59],
          ['Causes: phosphorus moving from the cells to the extracellular fluid; increased GI intake and absorption; IV phosphorus.', 59],
          ['Cause: reduced renal excretion, from decreased glomerular filtration or tubular reabsorption.', 59],
          ['Symptoms: tetany, flaccid paralysis, muscular weakness, tachycardia, nausea, diarrhea, abdominal cramps.', 59]
        ]]
      ]
    },
    {
      id: 'bicarbonate',
      title: 'Bicarbonate (HCO₃⁻)',
      page: 59,
      groups: [
        ['Role', [
          'Combined with carbonic acid, bicarbonate is the body’s most important buffer.',
          'It is the second most prevalent anion in the extracellular fluid.',
          'Its clinical disorders are metabolic acidosis and metabolic alkalosis.'
        ]],
        ['Metabolic acidosis', [
          'Results when acid is added to body fluids or bicarbonate is lost.',
          'In starvation and uncontrolled diabetes mellitus, no glucose is available to burn. Plasma bicarbonate is used up neutralizing the ketones made when body fat is broken down for energy.',
          'It also occurs when carbohydrates are burned without enough oxygen, as in heart failure or shock.'
        ]],
        ['Metabolic alkalosis', [
          'Results from a large loss of acid or a rise in bicarbonate.',
          'Acid loss may come from heavy vomiting, insufficient replacement of minerals, or too many adrenal hormones.',
          'Using too much baking soda and other antacids to treat peptic ulcers can also cause it.',
          'Symptoms given: breathing difficulty, headache, drowsiness, irritability, nausea, vomiting and rapid heartbeat. Severe cases can lead to coma or death.'
        ]]
      ]
    }
  ],
  summary: [
    'Magnesium: 50% bone, 49% intracellular, 1% extracellular. Hypomagnesemia below 1.4 mEq/L (alcoholism); hypermagnesemia above 1.8 mEq/L (CNS depression).',
    'Phosphate: principal intracellular anion; about 15% in cells, 85% in bone. Hypophosphatemia below 1.16 mEq/L; hyperphosphatemia above 3.23 mEq/L.',
    'Bicarbonate: most important buffer with carbonic acid; second most prevalent extracellular anion.',
    'Metabolic acidosis: acid added or bicarbonate lost (diabetes, starvation, shock). Metabolic alkalosis: acid lost or bicarbonate gained (vomiting, baking soda).'
  ],
  rapid: [
    ['Magnesium distribution', '50% bone, 49% intracellular, 1% extracellular', 58],
    ['Hypermagnesemia cutoff', 'above 1.8 mEq/L', 58],
    ['Principal intracellular anion', 'phosphate', 58],
    ['Hyperphosphatemia cutoff', 'above 3.23 mEq/L', 59],
    ['Second most prevalent extracellular anion', 'bicarbonate', 59],
    ['Metabolic acidosis cause', 'acid added to body fluids or bicarbonate lost', 59],
    ['Metabolic alkalosis cause', 'large acid loss or raised bicarbonate', 59],
    ['Magnesium food sources', 'green vegetables, whole grains, fish and seafood, nuts', 58]
  ],
  questions: [
    ['ch04-mg-dist', 'r', 58, 'How is body magnesium distributed, according to the book?', ['50% in bone, 49% intracellular, 1% extracellular', 'This is the book’s split (p. 58).'], ['99% in teeth and bones, 1% in body fluids', 'This is calcium’s split (p. 57).'], ['About 85% in bone, 15% intracellular', 'This is phosphate’s split (p. 58).'], ['Large amounts in the GI tract, about 3% extracellular', 'This is potassium (p. 57).']],
    ['ch04-mg-hyper', 'r', 58, 'Hypermagnesemia is a serum magnesium level above what value?', ['1.8 mEq/L', 'The book’s cutoff is 1.8 mEq/L (p. 58).'], ['1.4 mEq/L', 'Below 1.4 mEq/L is hypomagnesemia (p. 58).'], ['5.2 mEq/L', 'Above 5.2 mEq/L is hyperkalemia (p. 57).'], ['3.23 mEq/L', 'Above 3.23 mEq/L is hyperphosphatemia (p. 59).']],
    ['ch04-mg-alcohol', 'a', 58, 'A patient with alcoholism and chronic diarrhea shows tetany-like symptoms, increased tendon reflexes and dysrhythmias. Which disorder fits?', ['Hypomagnesemia', 'These causes and symptoms are in the hypomagnesemia row (p. 58).'], ['Hypermagnesemia', 'Hypermagnesemia causes CNS depression and loss of deep tendon reflexes (p. 58).'], ['Hypercalcemia', 'Hypercalcemia gives flabby muscles and heart block (p. 57).'], ['Hyperkalemia', 'Hyperkalemia gives bradycardia and oliguria (p. 57).']],
    ['ch04-po4-anion', 'r', 58, 'Which ion is the principal anion of the intracellular fluid?', ['Phosphate', 'The book names phosphate (p. 58).'], ['Chloride', 'Chloride is the major extracellular anion (p. 56).'], ['Bicarbonate', 'Bicarbonate is the second most prevalent extracellular anion (p. 59).'], ['Sulfate', 'The book names phosphate as the principal intracellular anion (p. 58).']],
    ['ch04-po4-pth', 'u', 59, 'Why does hyperparathyroidism lower serum phosphate?', ['More parathyroid hormone inhibits renal tubular phosphate reabsorption, so more is lost in urine', 'This is the book’s mechanism (p. 59).'], ['Parathyroid hormone blocks phosphate absorption from food', 'The book’s mechanism is in the kidney tubule (p. 59).'], ['Parathyroid hormone moves phosphate into the cells', 'The book’s mechanism is renal tubular reabsorption (p. 59).'], ['Parathyroid hormone causes vitamin D excess', 'The book links vitamin D deficiency, not excess, to low phosphate (p. 59).']],
    ['ch04-hco3-buffer', 'r', 59, 'Combined with carbonic acid, which ion is the body’s most important buffer?', ['Bicarbonate', 'The book gives bicarbonate this role (p. 59).'], ['Phosphate', 'Phosphate is the principal intracellular anion (p. 58).'], ['Chloride', 'Chloride is the major extracellular anion (p. 56).'], ['Ammonium', 'Ammonium salts treat metabolic alkalosis (p. 64).']],
    ['ch04-hco3-diabetes', 'u', 59, 'Why does uncontrolled diabetes lead to metabolic acidosis, according to the book?', ['With no glucose to burn, fat is broken down and plasma bicarbonate is used up neutralizing the ketones', 'This is the book’s explanation (p. 59).'], ['Too much baking soda is taken', 'Excess baking soda causes metabolic alkalosis (p. 59).'], ['Heavy vomiting removes acid', 'Acid loss from vomiting causes metabolic alkalosis (p. 59).'], ['Too many adrenal hormones are made', 'Excess adrenal hormones cause acid loss and alkalosis (p. 59).']],
    ['ch04-hco3-antacid', 'a', 59, 'A patient treating a peptic ulcer takes too much baking soda and other antacids. Which condition can result?', ['Metabolic alkalosis', 'The book names this cause of metabolic alkalosis (p. 59).'], ['Metabolic acidosis', 'Metabolic acidosis comes from added acid or lost bicarbonate (p. 59).'], ['Respiratory acidosis', 'Respiratory acidosis is a primary carbonic acid excess (p. 63).'], ['Hypermagnesemia', 'Hypermagnesemia causes include renal failure and excessive intake (p. 58).']]
  ]
};
