/* 4.5 Physiological acid-base balance. Source: pp. 62–63. */
const S = (n) => `<sub>${n}</sub>`;
const HCO3 = `HCO${S(3)}<sup>−</sup>`;
const H2CO3 = `H${S(2)}CO${S(3)}`;
export default {
  slug: 'acid-base-balance',
  number: '4.5',
  title: 'Physiological acid-base balance',
  pages: [62, 63],
  intro: { html: 'Three buffer systems hold blood pH between 7.35 and 7.45. The kidneys excrete acid through the sodium-hydrogen exchange, and the lungs excrete carbon dioxide. When one system fails, the others compensate.', page: 62 },
  quick: [
    {
      type: 'diagram',
      id: 'acid-base-grid',
      art: 'acidbase',
      title: 'The four acid-base imbalances',
      page: 63,
      caption: 'Metabolic imbalances start with bicarbonate; respiratory imbalances start with carbonic acid.',
      labels: { acidosis: 'Acidosis: pH below 7.35', alkalosis: 'Alkalosis: pH above 7.45', metabolic: 'Metabolic', respiratory: 'Respiratory', metAcid: `Primary ${HCO3} deficit`, metAcidText: 'Diabetic acidosis, renal failure, diarrhea', metAlk: `Primary ${HCO3} excess`, metAlkText: 'Excess alkali, vomiting, potassium ions', respAcid: `Primary ${H2CO3} excess`, respAcidText: 'Cardiac disease, lung damage, drowning', respAlk: `Primary ${H2CO3} deficit`, respAlkText: 'Fever, hysteria, anoxia, salicylate poisoning' }
    },
    {
      type: 'numbers',
      id: 'ph-limits',
      items: [
        { n: 'Below 7.35', label: 'pH of acidosis', page: 62 },
        { n: 'Above 7.45', label: 'pH of alkalosis', page: 62 }
      ]
    },
    {
      type: 'table',
      id: 'buffer-systems',
      title: 'The body’s three buffer systems',
      page: 62,
      columns: [{ label: 'Buffer system' }, { label: 'Where found', recall: true }],
      rows: [
        [`Bicarbonate / carbonic acid (HCO${S(3)}/${H2CO3})`, 'Plasma and kidneys'],
        [`Monohydrogen / dihydrogen phosphate (HPO${S(4)}/H${S(2)}PO${S(4)})`, 'Cells and kidneys'],
        ['Hemoglobin and proteins', 'Red blood cells; the most effective system for the carbonic acid made by metabolism']
      ]
    },
    {
      type: 'flow',
      id: 'kidney-acid',
      title: 'How the kidneys excrete acid',
      page: 62,
      steps: [
        { title: 'Glomerular filtration', text: 'Sodium salts of mineral and organic acids leave the plasma.' },
        { title: 'Carbonic acid forms', text: 'In the tubule cells, carbonic anhydrase joins carbon dioxide and water.' },
        { title: 'Sodium-hydrogen exchange', text: `Filtered sodium reacts with carbonic acid: Na + ${H2CO3} → NaHCO${S(3)} + H<sup>+</sup>.` },
        { title: 'Bicarbonate returns', text: 'Sodium bicarbonate goes back to the plasma.' },
        { title: 'Acid leaves', text: 'The protons enter the tubular fluid and form acids with the anions of the sodium salts.' }
      ]
    },
    {
      type: 'table',
      id: 'compensation',
      title: 'Compensation in the four imbalances',
      page: 63,
      columns: [{ label: 'Condition' }, { label: 'Primary change and causes', recall: true }, { label: 'Buffer', recall: true }, { label: 'Lungs', recall: true }, { label: 'Kidneys', recall: true }],
      rows: [
        ['Metabolic acidosis', `${HCO3} deficit (diabetic acidosis, renal failure, diarrhea)`, `${HCO3}/${H2CO3}`, `Hyperventilation: more ${H2CO3} excreted as CO${S(2)}`, `More acid excretion by Na<sup>+</sup>-H<sup>+</sup> exchange; more NH${S(3)} formation and ${HCO3} reabsorption`],
        ['Metabolic alkalosis', `${HCO3} excess (excess alkali, vomiting, potassium ions)`, `${HCO3}/${H2CO3}`, `CO${S(2)} retention: ${H2CO3} rises`, `Less Na<sup>+</sup>-H<sup>+</sup> exchange; less NH${S(3)} formation; reabsorption of ${HCO3} (as printed)`],
        ['Respiratory acidosis', `${H2CO3} excess (cardiac disease, lung damage, drowning)`, 'Hemoglobin and protein', `More CO${S(2)} excreted through the lungs`, 'Same as metabolic acidosis'],
        ['Respiratory alkalosis', `${H2CO3} deficit (fever, hysteria, anoxia, salicylate poisoning)`, 'Same as metabolic alkalosis', 'Same as metabolic alkalosis', 'Same as metabolic alkalosis']
      ]
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Metabolic imbalances start with a <b>bicarbonate</b> change; respiratory imbalances start with a <b>carbonic acid</b> change.', page: 63 },
        { html: 'Hemoglobin and proteins in red cells, not bicarbonate, are the most effective buffer for the carbonic acid made by metabolism.', page: 62 },
        { html: 'In metabolic acidosis the lungs <b>hyperventilate</b>; in metabolic alkalosis they <b>retain CO<sub>2</sub></b>.', page: 63 }
      ]
    }
  ],
  full: [
    {
      id: 'buffers-ph',
      title: 'Buffers and pH limits',
      page: 62,
      groups: [
        ['Buffer systems', [
          'Bicarbonate / carbonic acid, found in the plasma and kidneys.',
          'Monohydrogen phosphate / dihydrogen phosphate, found in the cells and kidneys.',
          'Hemoglobin and proteins, in the red blood cells: the most effective system for buffering the carbonic acid made during metabolism.'
        ]],
        ['pH limits', [
          'Acidosis: acid levels rise or alkali levels fall, dropping pH below 7.35.',
          'Alkalosis: alkali levels rise above normal, raising pH above 7.45.'
        ]]
      ]
    },
    {
      id: 'kidney-excretion',
      title: 'Acid excretion in the kidneys',
      page: [62, 63],
      groups: [
        ['Steps', [
          [`Glomerular filtration removes the sodium salts of mineral and organic acids from the plasma.`, 62],
          [`Sodium from the filtrate reacts in the tubule cells with carbonic acid, which carbonic anhydrase makes from carbon dioxide and water. This is the sodium-hydrogen exchange: Na + ${H2CO3} → NaHCO${S(3)} + H<sup>+</sup>.`, 62],
          ['The sodium bicarbonate returns to the plasma; the book describes it as having been excreted from the lungs as CO₂.', 62],
          ['The protons enter the tubular fluid and form acids with the anions of the sodium salts.', 62]
        ]],
        ['Three mechanisms working together', [
          ['The buffers of the body fluids and red blood cells.', 63],
          ['Pulmonary excretion of excess CO₂.', 63],
          ['Rapid excretion of whichever is in excess, acid or base.', 63]
        ]]
      ]
    },
    {
      id: 'compensation-notes',
      title: 'Compensatory mechanisms',
      page: 63,
      groups: [
        ['Metabolic imbalances', [
          `Metabolic acidosis: a primary ${HCO3} deficit, as in diabetic acidosis, renal failure and diarrhea. Buffer: ${HCO3}/${H2CO3}.`,
          `Lungs hyperventilate to excrete more ${H2CO3} as CO${S(2)}. Kidneys raise acid excretion by Na<sup>+</sup>-H<sup>+</sup> exchange, NH${S(3)} formation and ${HCO3} reabsorption.`,
          `Metabolic alkalosis: a primary ${HCO3} excess, from excess alkali, vomiting or potassium ions. Buffer: ${HCO3}/${H2CO3}.`,
          `Lungs retain CO${S(2)}, raising ${H2CO3}. Kidneys decrease Na<sup>+</sup>-H<sup>+</sup> exchange and NH${S(3)} formation; the table prints “reabsorption of ${HCO3}”.`
        ]],
        ['Respiratory imbalances', [
          `Respiratory acidosis: a primary ${H2CO3} excess, as in cardiac disease, lung damage and drowning. Buffer: hemoglobin and protein.`,
          'Lungs: increased CO₂ excretion. Kidneys: same as metabolic acidosis.',
          `Respiratory alkalosis: a primary ${H2CO3} deficit, as in fever, hysteria, anoxia and salicylate poisoning.`,
          'Buffer, lungs and kidneys: all the same as metabolic alkalosis.'
        ], [{ type: 'booknote', id: 'table-note', html: 'In the printed table the cells of the two respiratory rows do not line up with their row labels. The site reads each column in order from top to bottom, so these cells are a best reading of the layout. No question tests the lung or kidney cells of the respiratory rows.', page: 63 }]]
      ]
    }
  ],
  summary: [
    'Buffers: bicarbonate/carbonic acid (plasma, kidneys); phosphate pair (cells, kidneys); hemoglobin and proteins (red cells, most effective for metabolic carbonic acid).',
    'Acidosis: pH below 7.35. Alkalosis: pH above 7.45.',
    'Kidneys: filtration, then sodium-hydrogen exchange (Na + H₂CO₃ → NaHCO₃ + H⁺); bicarbonate returns to plasma, protons leave as acids.',
    'Metabolic imbalances change bicarbonate first; respiratory imbalances change carbonic acid first.'
  ],
  rapid: [
    ['Buffer found in plasma and kidneys', 'bicarbonate / carbonic acid', 62],
    ['Buffer found in cells and kidneys', 'monohydrogen / dihydrogen phosphate', 62],
    ['Most effective buffer for metabolic carbonic acid', 'hemoglobin and proteins in red blood cells', 62],
    ['Enzyme making carbonic acid in tubule cells', 'carbonic anhydrase', 62],
    ['Primary change in metabolic acidosis', 'bicarbonate deficit', 63],
    ['Primary change in respiratory acidosis', 'carbonic acid excess', 63],
    ['Causes of respiratory acidosis', 'cardiac disease, lung damage, drowning', 63],
    ['Causes of respiratory alkalosis', 'fever, hysteria, anoxia, salicylate poisoning', 63]
  ],
  questions: [
    ['ch04-ab-ph', 'r', 62, 'Acidosis is a drop in pH below what value?', ['7.35', 'The book’s cutoff is 7.35 (p. 62).'], ['7.45', 'Above 7.45 is alkalosis (p. 62).'], ['7.0', 'The book’s cutoff is 7.35 (p. 62).'], ['7.40', 'The book’s cutoff is 7.35 (p. 62).']],
    ['ch04-ab-rbc', 'r', 62, 'Which buffer system is the most effective for the carbonic acid made during metabolism?', ['Hemoglobin and proteins in the red blood cells', 'The book names this system (p. 62).'], ['Bicarbonate / carbonic acid', 'This system is found in the plasma and kidneys (p. 62).'], ['Monohydrogen / dihydrogen phosphate', 'This system is found in the cells and kidneys (p. 62).'], ['Ammonium chloride', 'Ammonium chloride is a drug for alkalosis (p. 66).']],
    ['ch04-ab-phosphate-site', 'r', 62, 'Where is the monohydrogen / dihydrogen phosphate buffer found?', ['In the cells and kidneys', 'This is where the book places it (p. 62).'], ['In the plasma and kidneys', 'That is the bicarbonate / carbonic acid system (p. 62).'], ['In the red blood cells', 'Hemoglobin and proteins buffer in the red cells (p. 62).'], ['In the gastric juice', 'The book places it in the cells and kidneys (p. 62).']],
    ['ch04-ab-exchange', 'r', 62, 'In the sodium-hydrogen exchange, what does filtered sodium react with in the tubule cells?', ['Carbonic acid made by carbonic anhydrase from CO₂ and water', 'The book’s reaction is Na + H₂CO₃ → NaHCO₃ + H⁺ (p. 62).'], ['Ammonia', 'NH₃ formation is a separate renal response in the table (p. 63).'], ['Chloride', 'The book’s reaction is with carbonic acid (p. 62).'], ['Dihydrogen phosphate', 'The book’s reaction is with carbonic acid (p. 62).']],
    ['ch04-ab-metacid-lungs', 'u', 63, 'How do the lungs respond in metabolic acidosis?', ['They hyperventilate, excreting more carbonic acid as CO₂', 'This is the table’s respiratory response (p. 63).'], ['They retain CO₂', 'CO₂ retention is the response in metabolic alkalosis (p. 63).'], ['They form more NH₃', 'NH₃ formation is a kidney response (p. 63).'], ['They reabsorb bicarbonate', 'Bicarbonate reabsorption is a kidney response (p. 63).']],
    ['ch04-ab-diarrhea', 'r', 63, 'Which acid-base imbalance is a primary bicarbonate deficit, as in severe diarrhea?', ['Metabolic acidosis', 'Diarrhea is a listed cause of this primary HCO₃⁻ deficit (p. 63).'], ['Metabolic alkalosis', 'Metabolic alkalosis is a primary HCO₃⁻ excess (p. 63).'], ['Respiratory acidosis', 'Respiratory acidosis is a primary H₂CO₃ excess (p. 63).'], ['Respiratory alkalosis', 'Respiratory alkalosis is a primary H₂CO₃ deficit (p. 63).']],
    ['ch04-ab-salicylate', 'r', 63, 'Salicylate poisoning is a cause of which acid-base imbalance?', ['Respiratory alkalosis', 'Salicylate poisoning is a listed cause of a primary H₂CO₃ deficit (p. 63).'], ['Respiratory acidosis', 'Its causes are cardiac disease, lung damage and drowning (p. 63).'], ['Metabolic acidosis', 'Its causes are diabetic acidosis, renal failure and diarrhea (p. 63).'], ['Metabolic alkalosis', 'Its causes are excess alkali, vomiting and potassium ions (p. 63).']],
    ['ch04-an-diarrhea', 'an', 63, 'Severe diarrhea leaves a patient with a bicarbonate deficit and fast breathing. The best interpretation is:', ['Metabolic acidosis, with the lungs hyperventilating to excrete H₂CO₃ as CO₂', 'Metabolic imbalances start with a bicarbonate change; the lungs compensate (p. 63).'], ['Respiratory acidosis', 'Respiratory acidosis starts with an H₂CO₃ excess (p. 63).'], ['Metabolic alkalosis, with CO₂ retention', 'Alkalosis is a bicarbonate excess (p. 63).'], ['Respiratory alkalosis from fever', 'The starting change here is a bicarbonate deficit (p. 63).']]
  ]
};
