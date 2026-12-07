/* 4.1 Body fluids, sodium and chloride. Source: pp. 55–56. */
export default {
  slug: 'body-fluids-sodium-chloride',
  number: '4.1',
  title: 'Body fluids, sodium and chloride',
  pages: [55, 56],
  intro: { html: 'Body fluids keep cells and tissues in a constant environment. They sit in three compartments, each with its own mix of ions. Sodium and chloride are the main ions outside the cells.', page: 55 },
  quick: [
    {
      type: 'diagram',
      id: 'compartments-diagram',
      art: 'compartments',
      title: 'The three body fluid compartments',
      page: [55, 56],
      caption: 'Simplified drawing: a cell, the fluid around it and a blood vessel.',
      labels: { intracellular: 'Intracellular', intracellularIons: 'K⁺, Mg²⁺, phosphate', interstitial: 'Interstitial', plasma: 'Plasma and vascular', extracellular: 'Extracellular: Na⁺, Cl⁻, bicarbonate' }
    },
    {
      type: 'table',
      id: 'compartments',
      title: 'Where the ions sit',
      page: 55,
      columns: [{ label: 'Fluid' }, { label: 'Made of', recall: true }, { label: 'Main ions', recall: true }],
      rows: [
        ['Intracellular', 'Fluid inside the cells', 'Potassium, magnesium, phosphate'],
        ['Extracellular', 'Interstitial fluid plus plasma-and-vascular fluid', 'Sodium, chloride, bicarbonate']
      ]
    },
    {
      type: 'table',
      id: 'na-cl-disorders',
      title: 'Sodium and chloride disorders',
      page: 56,
      columns: [{ label: 'Condition' }, { label: 'Definition', recall: true }, { label: 'Key causes', recall: true }, { label: 'Symptoms', recall: true }],
      rows: [
        ['Hyponatremia', 'Serum sodium below 135 mEq/L; severe below 125 mEq/L', 'Extreme urine loss (diabetes insipidus), metabolic acidosis, Addison’s disease, diarrhea and vomiting, kidney damage', 'Nausea, headaches, muscular weakness'],
        ['Hypernatremia', 'Serum sodium above 145 mmol/L', 'Cushing’s syndrome, severe dehydration, some brain injuries, excess sodium salts', 'Nausea, tachycardia, restlessness, flushed dry skin'],
        ['Hypochloremia', 'Low blood chloride (normal 97 to 107 mEq/L)', 'Salt-losing nephritis, metabolic acidosis, prolonged vomiting', 'Hyperexcitable nerves and muscles; slow, shallow breathing; low blood pressure'],
        ['Hyperchloremia', 'High blood chloride (normal 97 to 107 mEq/L)', 'Dehydration, low renal blood flow in congestive heart failure, severe renal damage, excess chloride intake', 'Weakness, lethargy, unconsciousness; deep, rapid, vigorous breathing']
      ]
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Breathing is <b>slow and shallow</b> in hypochloremia but <b>deep, rapid and vigorous</b> in hyperchloremia.', page: 56 },
        { html: 'Hyponatremia counts as <b>severe</b> once serum sodium falls below 125 mEq/L.', page: 56 },
        { html: 'Chloride is partly responsible for the <b>acidity of gastric juice</b>.', page: 56 }
      ]
    }
  ],
  full: [
    {
      id: 'body-fluids',
      title: 'Body fluid compartments',
      page: 55,
      groups: [
        ['Three compartments', [
          'Body fluids are solutions of inorganic and organic solutes. They keep internal homeostasis so cells and tissues have a constant environment.',
          'The three kinds are (1) intracellular, (2) interstitial, and (3) plasma and vascular. Each has its own electrolyte concentrations.',
          'Membranes separate the compartments. They let water and many solutes through but are almost impermeable to certain ions.'
        ]],
        ['Which ions where', [
          'Intracellular fluid holds potassium, magnesium and phosphate ions.',
          'Extracellular fluid, made of interstitial and plasma-and-vascular fluid, holds sodium, chloride and bicarbonate ions.',
          'For an electrolyte imbalance, products given may include electrolytes, acids and bases, blood products, carbohydrates, proteins and amino acids.'
        ]]
      ]
    },
    {
      id: 'sodium-chloride',
      title: 'Sodium (Na⁺) and chloride (Cl⁻)',
      page: 56,
      groups: [
        ['Roles', [
          'Sodium is the principal extracellular cation; chloride is the major extracellular anion.',
          'Sodium matters in neuromuscular activity and in the Na⁺-K⁺ pump (see <a href="@ch01/alkali-metals#sodium">1.2 Sodium</a>).',
          'Both are largely responsible for the osmolality of vascular fluids and for regulating acid-base balance.',
          'Chloride is partly responsible for the acidity of gastric juice.'
        ]],
        ['Food sources', [
          'Sodium: bacon, corned beef, ham, catsup, potato chips, pretzels, pickles, olives, soda crackers, tomato juice, beef cube, dill, decaffeinated coffee.',
          'Chloride: cheese, milk, crab, fish, dates.'
        ]],
        ['Hyponatremia', [
          'Serum sodium below 135 mEq/L; severe below 125 mEq/L.',
          'Causes: extreme urine loss as in diabetes insipidus; metabolic acidosis; Addison’s disease, with decreased excretion of antidiuretic hormone; aldosterone; diarrhea and vomiting; kidney damage.',
          'Symptoms: nausea, headaches, muscular weakness.'
        ]],
        ['Hypernatremia', [
          'Serum sodium rising above 145 mmol/L.',
          'Causes: hyperadrenalism (Cushing’s syndrome) with increased aldosterone production; severe dehydration; certain brain injuries; excess treatment with sodium salts.',
          'Symptoms: nausea, tachycardia, restlessness, flushed dry skin.'
        ]],
        ['Hypochloremia', [
          'Abnormally low blood chloride. Normal serum chloride is 97 to 107 mEq/L.',
          'Cause: salt-losing nephritis with chronic pyelonephritis, likely from poor tubular reabsorption of chloride.',
          'Cause: metabolic acidosis, as in diabetes mellitus and renal failure, where acetoacetate and phosphate replace chloride.',
          'Cause: prolonged vomiting, losing chloride in gastric HCl.',
          'Symptoms: hyperexcitable nerves and muscles; slow, shallow breathing; low blood pressure with severe chloride and extracellular fluid losses.'
        ]],
        ['Hyperchloremia', [
          'Abnormally high blood chloride (normal 97 to 107 mEq/L).',
          'Causes: dehydration; decreased renal blood flow in congestive heart failure; severe renal damage; excessive chloride intake.',
          'Symptoms: weakness, lethargy, unconsciousness; deep, rapid, vigorous breathing.'
        ]]
      ]
    }
  ],
  summary: [
    'Three compartments: intracellular (K⁺, Mg²⁺, phosphate) and extracellular, which is interstitial plus plasma-and-vascular (Na⁺, Cl⁻, bicarbonate).',
    'Sodium: principal extracellular cation; chloride: major extracellular anion and partly behind gastric acidity.',
    'Hyponatremia below 135 mEq/L (severe below 125); hypernatremia above 145 mmol/L.',
    'Normal chloride 97 to 107 mEq/L. Hypochloremia: slow, shallow breathing. Hyperchloremia: deep, rapid breathing.'
  ],
  rapid: [
    ['Principal extracellular cation', 'sodium', 56],
    ['Major extracellular anion', 'chloride', 56],
    ['Ions in intracellular fluid', 'potassium, magnesium, phosphate', 55],
    ['Ions in extracellular fluid', 'sodium, chloride, bicarbonate', 55],
    ['Hyponatremia counts as severe below', '125 mEq/L', 56],
    ['Normal serum chloride', '97 to 107 mEq/L', 56],
    ['Chloride food sources', 'cheese, milk, crab, fish, dates', 56],
    ['Hypernatremia symptoms', 'nausea, tachycardia, restlessness, flushed dry skin', 56]
  ],
  questions: [
    ['ch04-bf-icf', 'r', 55, 'Which ions does the intracellular fluid hold?', ['Potassium, magnesium and phosphate', 'The book places these inside the cells (p. 55).'], ['Sodium, chloride and bicarbonate', 'These are the extracellular ions (p. 55).'], ['Sodium, potassium and chloride', 'Sodium and chloride are extracellular (p. 55).'], ['Calcium, chloride and bicarbonate', 'Chloride and bicarbonate are extracellular (p. 55).']],
    ['ch04-bf-compartments', 'r', 55, 'What are the three kinds of body fluid?', ['Intracellular, interstitial, and plasma and vascular', 'These are the three compartments (p. 55).'], ['Intracellular, gastric and urinary', 'The book’s three are intracellular, interstitial, and plasma and vascular (p. 55).'], ['Plasma, lymph and bile', 'The book’s three are intracellular, interstitial, and plasma and vascular (p. 55).'], ['Interstitial, cerebrospinal and synovial', 'The book’s three are intracellular, interstitial, and plasma and vascular (p. 55).']],
    ['ch04-na-hypo', 'r', 56, 'Hyponatremia is a serum sodium level below what value?', ['135 mEq/L', 'The book’s cutoff is 135 mEq/L (p. 56).'], ['125 mEq/L', 'Below 125 mEq/L marks severe hyponatremia (p. 56).'], ['145 mmol/L', 'Above 145 mmol/L is hypernatremia (p. 56).'], ['97 mEq/L', '97 mEq/L is the low end of normal chloride (p. 56).']],
    ['ch04-cl-gastric', 'r', 56, 'Which ion is partly responsible for the acidity of gastric juice?', ['Chloride', 'The book states this for chloride (p. 56).'], ['Sodium', 'Sodium works in neuromuscular activity and the Na⁺-K⁺ pump (p. 56).'], ['Bicarbonate', 'Bicarbonate is the body’s most important buffer with carbonic acid (p. 59).'], ['Potassium', 'Potassium is the major intracellular cation (p. 57).']],
    ['ch04-cl-breathing', 'u', 56, 'How does breathing differ between hypochloremia and hyperchloremia?', ['Slow and shallow in hypochloremia; deep, rapid and vigorous in hyperchloremia', 'These are the book’s symptoms (p. 56).'], ['Deep and rapid in hypochloremia; slow and shallow in hyperchloremia', 'This reverses the book (p. 56).'], ['Slow and shallow in both', 'Hyperchloremia gives deep, rapid, vigorous breathing (p. 56).'], ['Breathing is unaffected in both', 'Both list a breathing change (p. 56).']],
    ['ch04-na-cushing', 'r', 56, 'Cushing’s syndrome with increased aldosterone production is a cause of which disorder?', ['Hypernatremia', 'Hyperadrenalism (Cushing’s syndrome) is a cause of hypernatremia (p. 56).'], ['Hyponatremia', 'Hyponatremia is linked to Addison’s disease, not Cushing’s (p. 56).'], ['Hypochloremia', 'Hypochloremia comes from nephritis, metabolic acidosis and vomiting (p. 56).'], ['Hypokalemia', 'Hypokalemia causes include vomiting, burns and thiazide overuse (p. 57).']],
    ['ch04-cl-vomit', 'r', 56, 'Prolonged vomiting, with chloride lost in gastric HCl, leads to which condition?', ['Hypochloremia', 'Prolonged vomiting is a cause of hypochloremia (p. 56).'], ['Hyperchloremia', 'Hyperchloremia comes from dehydration, heart failure, renal damage and excess intake (p. 56).'], ['Hypercalcemia', 'The book gives primary hyperparathyroidism as its cause (p. 57).'], ['Hypermagnesemia', 'Its causes include renal failure and excessive intake (p. 58).']],
    ['ch04-ap-na122', 'ap', 56, 'A patient’s serum sodium is 122 mEq/L. This is:', ['Severe hyponatremia', 'Hyponatremia is below 135 mEq/L and severe below 125 mEq/L (p. 56).'], ['Mild hyponatremia', '122 is below the 125 mEq/L cut-off for severe (p. 56).'], ['Normal', 'Below 135 mEq/L is hyponatremia (p. 56).'], ['Hypernatremia', 'Hypernatremia is above 145 mmol/L (p. 56).']]
  ]
};
