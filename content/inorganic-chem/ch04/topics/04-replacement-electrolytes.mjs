/* 4.4 Electrolytes for replacement therapy. Source: pp. 60–62. */
const S = (n) => `<sub>${n}</sub>`;
export default {
  slug: 'replacement-electrolytes',
  number: '4.4',
  title: 'Electrolytes for replacement therapy',
  pages: [60, 62],
  intro: { html: 'Four official salts replace lost electrolytes: sodium chloride, potassium chloride, calcium chloride and magnesium sulfate. Each has its own uses and cautions. Potassium chloride needs the most care when given by vein.', page: 60 },
  quick: [
    {
      type: 'table',
      id: 'nacl-tonicity',
      title: 'Which sodium chloride solution, when',
      page: 60,
      columns: [{ label: 'Form' }, { label: 'Use', recall: true }],
      rows: [
        ['Isotonic', 'Wet dressings; irrigating body cavities or tissues; injection when fluids and electrolytes are lost in isotonic proportions'],
        ['Hypotonic', 'Maintenance when the patient cannot take fluid and nutrients by mouth for one to three days'],
        ['Hypertonic injection', 'Loss of sodium in excess of water'],
        ['Oral', 'Heavy sweaters, such as workers and athletes, to prevent cramps']
      ]
    },
    {
      type: 'table',
      id: 'replacement-salts',
      title: 'The four replacement salts',
      page: [60, 62],
      columns: [{ label: 'Salt' }, { label: 'Main uses', recall: true }, { label: 'Caution or note', recall: true }],
      rows: [
        ['Sodium chloride (NaCl)', 'Fluid and electrolyte loss; cramp prevention; antidote to silver poisoning', 'Large amounts cause emesis, catharsis and diuresis'],
        ['Potassium chloride (KCl)', 'Drug of choice for oral potassium replacement; Ringer’s; severe hypopotassemia; digitalis antidote', 'IV only by calibrated device at a slow rate; 300 and 400 mEq/L by central route only'],
        [`Calcium chloride (CaCl${S(2)})`, 'Ringer’s; internal hemorrhage, bone disease, nervous disorders, calcium deficiency', 'Irritates veins; calcium gluconate preferred for hypocalcemia'],
        [`Magnesium sulfate (MgSO${S(4)})`, 'CNS depressant for eclampsia, hypomagnesemia with tremors and seizures, magnesium-deficient alcoholism', 'None given']
      ]
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'USP requires KCl tablets to be <b>enteric-coated</b>, yet several authorities advise against the tablets: they caused intestinal ulcers and absorb undependably.', page: 60 },
        { html: 'KCl at <b>300 and 400 mEq/L</b> goes only by a central route; patients on concentrated KCl need continuous cardiac monitoring.', page: 61 },
        { html: 'Calcium gluconate is preferred for hypocalcemia because CaCl<sub>2</sub> <b>irritates the veins</b>.', page: 61 }
      ]
    }
  ],
  full: [
    {
      id: 'sodium-chloride-rx',
      title: 'Sodium chloride (NaCl)',
      page: 60,
      official: 'USP 38 / NF 33',
      groups: [
        ['Uses', [
          'Isotonic solutions: wet dressings for irrigating body cavities or tissues, and injections when fluids and electrolytes are lost in isotonic proportions.',
          'Hypotonic solutions: maintenance therapy when patients cannot take fluid and nutrients by mouth for one to three days.',
          'Hypertonic injections: when sodium is lost in excess of water.',
          'Orally: for people who sweat heavily, such as workers and athletes, to prevent cramps. Large amounts cause emesis, catharsis and diuresis.',
          'An antidote to silver poisoning.'
        ]],
        ['Products', [
          'Sodium chloride drops (Salinase): for dry or “irrigated” (as printed) nasal passages from colds, allergies, low humidity or overuse of decongestant spray. They also rinse or moisturize the nostrils.',
          'Sodium chloride injection: supplies electrolytes and water for hydration. It can induce diuresis, depending on the patient’s condition.'
        ]]
      ]
    },
    {
      id: 'potassium-chloride-rx',
      title: 'Potassium chloride (KCl)',
      page: [60, 61],
      official: 'USP 38 / NF 33',
      groups: [
        ['Oral replacement', [
          ['The drug of choice for oral potassium replacement, preferably as a solution.', 60],
          ['It irritates the GI tract, so the solution must be well diluted.', 60],
          ['USP requires KCl tablets to be enteric-coated. Several authorities do not recommend the tablets: they have caused intestinal ulcers and their absorption is undependable.', 60]
        ]],
        ['Uses', [
          ['Part of the official Ringer’s Injection and Solution and Lactated Ringer’s Injection. The injection replenishes fluid and electrolytes; the solution is topical.', 61],
          ['KCl injection: for severe hypopotassemia, or when the patient cannot take potassium by mouth.', 61],
          ['Familial periodic paralysis (recurring, rapidly progressive, flaccid paralysis) and Meniere’s syndrome (inner-ear disease with dizziness and ear noise).', 61],
          ['An antidote in digitalis intoxication.', 61],
          ['Given with adrenal steroids, ACTH or diuretics, because these drugs lower body potassium.', 61]
        ]],
        ['Caution', [
          ['Give by vein only with a calibrated infusion device, at a slow, controlled rate, to avoid potassium intoxication.', 61],
          ['Peripheral infusion has caused pain, so a central route is recommended when possible. It dilutes the drug well in the bloodstream and avoids extravasation.', 61],
          ['The highest concentrations, 300 and 400 mEq/L, are given only by a central route.', 61],
          ['Patients on highly concentrated solutions need continuous cardiac monitoring and frequent serum potassium and acid-base tests, especially if they take digitalis.', 61]
        ]]
      ]
    },
    {
      id: 'calcium-magnesium-rx',
      title: 'Calcium chloride and magnesium sulfate',
      page: [61, 62],
      official: 'USP 38 / NF 33',
      groups: [
        [`Calcium chloride (CaCl${S(2)})`, [
          ['Uses: in Ringer’s Injection and Lactated Ringer’s Injection as electrolyte replenishers.', 61],
          ['Also for internal hemorrhages, certain bone diseases, nervous disorders and calcium deficiencies.', 61],
          ['CaCl₂ irritates the veins. Many consider calcium gluconate the treatment of choice for hypocalcemia, because it does not irritate by mouth or by vein.', 61],
          ['Calcium lactate is another non-irritating salt for calcium replacement.', 61]
        ]],
        [`Magnesium sulfate (MgSO${S(4)})`, [
          ['A CNS depressant used in eclampsia, hypomagnesemia with tremors and seizures, and magnesium-deficient alcoholism (see <a href="@ch05/laxatives-saline-cathartics#magnesium-cathartics">5.6 Magnesium sulfate</a>).', 62]
        ]]
      ]
    }
  ],
  summary: [
    'NaCl: isotonic for dressings and isotonic losses; hypotonic for 1–3 days of maintenance; hypertonic for sodium loss in excess of water; oral for cramps; silver antidote.',
    'KCl: oral drug of choice (diluted solution); in Ringer’s; digitalis antidote; given with steroids, ACTH, diuretics.',
    'KCl by vein: calibrated device, slow rate; 300 and 400 mEq/L only centrally; cardiac monitoring.',
    'CaCl₂ irritates veins, so calcium gluconate is preferred for hypocalcemia. MgSO₄: CNS depressant for eclampsia.'
  ],
  rapid: [
    ['Isotonic NaCl use', 'wet dressings, irrigation, isotonic fluid loss', 60],
    ['Hypertonic NaCl use', 'loss of sodium in excess of water', 60],
    ['Effects of large oral NaCl doses', 'emesis, catharsis, diuresis', 60],
    ['Salinase', 'sodium chloride nasal drops', 60],
    ['Oral drug of choice for potassium replacement', 'potassium chloride, preferably as solution', 60],
    ['KCl concentrations given only centrally', '300 and 400 mEq/L', 61],
    ['Non-irritating calcium salts', 'calcium gluconate, calcium lactate', 61],
    ['Magnesium sulfate use', 'CNS depressant: eclampsia, hypomagnesemia, magnesium-deficient alcoholism', 62]
  ],
  questions: [
    ['ch04-nacl-hypotonic', 'r', 60, 'When are hypotonic sodium chloride solutions prescribed?', ['For maintenance when the patient cannot take fluid and nutrients by mouth for one to three days', 'This is the book’s use (p. 60).'], ['As wet dressings for irrigating body cavities', 'That is the isotonic use (p. 60).'], ['When sodium is lost in excess of water', 'That is the hypertonic use (p. 60).'], ['To prevent cramps in heavy sweaters', 'That is the oral use (p. 60).']],
    ['ch04-nacl-athlete', 'u', 60, 'Why is sodium chloride given by mouth to athletes who sweat heavily?', ['To prevent cramps', 'The book gives this oral use (p. 60).'], ['To induce emesis', 'Emesis is an effect of large amounts, not the aim (p. 60).'], ['To treat silver poisoning', 'That is a separate antidote use (p. 60).'], ['To moisturize the nostrils', 'That is what Salinase drops do (p. 60).']],
    ['ch04-nacl-antidote', 'r', 60, 'Sodium chloride is an antidote to which poisoning?', ['Silver', 'The book gives this use (p. 60).'], ['Digitalis', 'KCl is the antidote in digitalis intoxication (p. 61).'], ['Methyl alcohol', 'Sodium bicarbonate is the methyl alcohol antidote (p. 65).'], ['Magnesium', 'Calcium gluconate is the antidote to magnesium toxicity (p. 7).']],
    ['ch04-kcl-tablets', 'u', 60, 'Why do several authorities not recommend potassium chloride tablets?', ['They have caused intestinal ulcers and their absorption is undependable', 'These are the book’s reasons (p. 60).'], ['USP forbids enteric coating', 'USP requires the tablets to be enteric-coated (p. 60).'], ['KCl is not used for oral replacement', 'KCl, preferably in solution, is the oral drug of choice (p. 60).'], ['The tablets are too dilute', 'The book says the solution must be well diluted because KCl irritates the GI tract (p. 60).']],
    ['ch04-kcl-central', 'u', 61, 'How must a 400 mEq/L potassium chloride infusion be given?', ['Only by a central route', 'The highest concentrations go only by a central route (p. 61).'], ['Rapidly through a peripheral vein', 'The book calls for a slow, controlled rate and a central route (p. 61).'], ['As enteric-coated tablets', 'This concentration is an infusion given centrally (p. 61).'], ['By intramuscular injection', 'The book gives a central IV route (p. 61).']],
    ['ch04-kcl-digitalis', 'r', 61, 'Potassium chloride is an antidote in which intoxication?', ['Digitalis', 'The book gives this use (p. 61).'], ['Silver', 'Sodium chloride is the silver antidote (p. 60).'], ['Methyl alcohol', 'Sodium bicarbonate is the methyl alcohol antidote (p. 65).'], ['Magnesium', 'Calcium gluconate is the antidote to magnesium toxicity (p. 7).']],
    ['ch04-cacl2-gluconate', 'u', 61, 'Why do many prefer calcium gluconate to calcium chloride for hypocalcemia?', ['Calcium chloride irritates the veins, while calcium gluconate does not irritate by mouth or by vein', 'This is the book’s reason (p. 61).'], ['Calcium gluconate is in Ringer’s Injection', 'Ringer’s contains calcium chloride (p. 61).'], ['Calcium chloride cannot be given by vein', 'Calcium chloride is in Ringer’s Injection (p. 61).'], ['Calcium chloride is a CNS depressant', 'Magnesium sulfate is the CNS depressant (p. 62).']],
    ['ch04-mgso4', 'r', 62, 'Magnesium sulfate is used as a CNS depressant in which condition?', ['Eclampsia', 'The book lists eclampsia (p. 62).'], ['Meniere’s syndrome', 'KCl is indicated in Meniere’s syndrome (p. 61).'], ['Familial periodic paralysis', 'KCl is indicated in familial periodic paralysis (p. 61).'], ['Gastric hyperacidity', 'Sodium bicarbonate treats gastric hyperacidity (p. 65).']],
    ['ch04-ev-cacl2', 'ev', 61, 'For routine hypocalcemia, a prescriber orders calcium chloride injection. The better choice is:', ['Calcium gluconate, because calcium chloride irritates the veins', 'Calcium gluconate is preferred for hypocalcemia (p. 61).'], ['Magnesium sulfate, because it raises calcium', 'Magnesium sulfate is for eclampsia and hypomagnesemia (p. 60).'], ['Potassium chloride, because it is the drug of choice', 'KCl replaces potassium (p. 60).'], ['Calcium chloride as ordered, because it never irritates', 'Calcium chloride irritates the veins (p. 61).']]
  ]
};
