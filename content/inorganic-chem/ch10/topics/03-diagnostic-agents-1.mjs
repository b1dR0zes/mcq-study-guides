/* 10.3 Diagnostic radionuclides: bismuth to mercury. Source: p. 128. */
export default {
  slug: 'diagnostic-agents-1',
  number: '10.3',
  title: 'Diagnostic radionuclides: bismuth to mercury',
  pages: [128, 128],
  intro: { html: 'The book lists diagnostic radionuclides alphabetically with their uses. This first half runs from bismuth-213 to mercury-197. A few entries are oddly placed, as the notes explain.', page: 128 },
  quick: [
    {
      type: 'table',
      id: 'diagnostic-early-table',
      title: 'Diagnostic agents: bismuth to indium',
      page: 128,
      columns: [{ label: 'Agent' }, { label: 'Use', recall: true }],
      rows: [
        ['Bismuth-213', 'Targeted alpha therapy (TAT), especially in cancers'],
        ['Chromium-51', 'Label red blood cells; quantify gastrointestinal protein loss'],
        ['Cobalt-57', 'Marker to estimate organ size; in-vitro diagnostic kits'],
        ['Copper-64', 'Genetic diseases of copper metabolism, such as Wilson’s and Menke’s disease'],
        ['Cyclotron radioisotopes (C-11, N-13, O-15, F-18)', 'PET positron emitters: brain, epileptic focus, dementia, cardiology; F-18 in FDG for cancers'],
        ['Gallium-67', 'Tumor imaging; localizing inflammatory lesions (infections)'],
        ['Holmium-166', 'Diagnose and treat liver tumors'],
        ['Indium-11 (as printed)', 'Specialist studies: brain, infection, colon transit']
      ]
    },
    {
      type: 'table',
      id: 'diagnostic-iodine-table',
      title: 'Diagnostic agents: iodine to mercury',
      page: 128,
      columns: [{ label: 'Agent' }, { label: 'Use', recall: true }],
      rows: [
        ['Iodine-123', 'Increasingly, to diagnose thyroid function'],
        ['Iodine-125', 'Kidney filtration rate; deep vein thrombosis in the leg; radioimmunoassay of hormones'],
        ['Iodine-131', 'Thyroid imaging; abnormal liver function, renal blood flow, urinary tract obstruction'],
        ['Iopanoic acid', 'Examine the gall bladder and biliary tract'],
        ['Iron-59', 'Iron metabolism in the spleen'],
        ['Krypton-81m', 'Gas for functional images of pulmonary ventilation; early diagnosis of lung disease'],
        ['Lutetium-177', 'Emits just enough gamma for imaging'],
        ['Mercury-197 chlormerodrin', 'Intraocular tumors; renal function']
      ]
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Three iodines, three jobs: <b>I-123</b> thyroid function, <b>I-125</b> kidney filtration and deep vein thrombosis, <b>I-131</b> thyroid imaging.', page: 128 },
        { html: 'Fluorine-18 is used in <b>FDG</b> to detect cancers by PET.', page: 128 },
        { html: 'Bismuth-213 is listed with diagnostic agents, but its use is <b>therapy</b>.', page: 128 }
      ]
    }
  ],
  full: [
    {
      id: 'diagnostic-early',
      title: 'Bismuth to holmium',
      page: 128,
      groups: [
        ['Agents and uses', [
          'Bismuth-213: targeted alpha therapy (TAT), especially in cancers.',
          'Chromium-51: labels red blood cells and quantifies gastrointestinal protein loss.',
          'Cobalt-57: a marker to estimate organ size, and in in-vitro diagnostic kits.',
          'Copper-64: studies genetic diseases of copper metabolism, such as Wilson’s and Menke’s disease.',
          'Cyclotron radioisotopes (carbon-11, nitrogen-13, oxygen-15, fluorine-18): positron emitters in PET for brain physiology and pathology, especially to localize an epileptic focus, and for dementia, psychiatry, neuropharmacology and cardiology studies.',
          'Fluorine-18 in FDG detects cancers and monitors their treatment by PET.',
          'Gallium-67: tumor imaging and localizing inflammatory lesions (infections).',
          'Holmium-166: diagnoses and treats liver tumors.'
        ], [{ type: 'booknote', id: 'bi-note', html: 'Bismuth-213 sits in the diagnostic table, yet its listed use, targeted alpha therapy, is a treatment. The site keeps it where the book puts it, and no question asks whether it is diagnostic or therapeutic.', page: 128 }]]
      ]
    },
    {
      id: 'diagnostic-iodine',
      title: 'Indium to mercury',
      page: 128,
      groups: [
        ['Agents and uses', [
          'Indium-11, as printed: specialist diagnostic studies such as brain studies, infection and colon transit studies.',
          'Iodine-123: increasingly used to diagnose thyroid function (see <a href="@ch03/iodine#iodine-products-notes">Ch 3 Iodine</a>).',
          'Iodine-125: evaluates kidney filtration rate and diagnoses deep vein thrombosis in the leg; in radioimmunoassay, shows hormones present in tiny quantities.',
          'Iodine-131: thyroid imaging, and diagnosis of abnormal liver function, renal blood flow and urinary tract obstruction.',
          'Iopanoic acid: examines the gall bladder and biliary tract.',
          'Iron-59: studies iron metabolism in the spleen.',
          'Krypton-81m gas: functional images of pulmonary ventilation, such as in asthmatic patients, and early diagnosis of lung disease.',
          'Lutetium-177: emits just enough gamma for imaging. Mercury-197 chlormerodrin: diagnoses intraocular tumors and determines renal function.'
        ], [{ type: 'booknote', id: 'odd-entries-note', html: 'Two entries here are unusual as printed. “Indium-11” appears nowhere else in the book, and iopanoic acid is listed among the radionuclides although no isotope is named. The site keeps both as printed, and no question tests either.', page: 128 }]]
      ]
    }
  ],
  summary: [
    'Bismuth-213: targeted alpha therapy. Chromium-51: red blood cells, GI protein loss. Cobalt-57: organ size, in-vitro kits. Copper-64: Wilson’s and Menke’s disease.',
    'Cyclotron PET emitters (carbon-11, nitrogen-13, oxygen-15, fluorine-18): brain, epilepsy, dementia, cardiology; F-18 in FDG for cancer. Gallium-67: tumors and infection. Holmium-166: liver tumors.',
    'Iodine-123: thyroid function. Iodine-125: kidney filtration, deep vein thrombosis, radioimmunoassay. Iodine-131: thyroid imaging, liver, renal blood flow.',
    'Iopanoic acid: gall bladder. Iron-59: iron in the spleen. Krypton-81m: lung ventilation. Mercury-197 chlormerodrin: intraocular tumors, renal function.'
  ],
  rapid: [
    ['Radionuclide to label red blood cells', 'chromium-51', 128],
    ['Radionuclide for Wilson’s and Menke’s disease', 'copper-64', 128],
    ['PET tracer used to detect cancers', 'fluorine-18 in FDG', 128],
    ['Radionuclide for iron metabolism in the spleen', 'iron-59', 128],
    ['Gas for pulmonary ventilation images', 'krypton-81m', 128],
    ['Radionuclide to diagnose intraocular tumors', 'mercury-197 chlormerodrin', 128]
  ],
  questions: [
    ['ch10-d1-cr51', 'r', 128, 'Which radionuclide labels red blood cells and quantifies gastrointestinal protein loss?', ['Chromium-51', 'This is its listed use (p. 128).'], ['Iron-59', 'It studies iron metabolism in the spleen (p. 128).'], ['Copper-64', 'It studies diseases of copper metabolism (p. 128).'], ['Gallium-67', 'It images tumors and infections (p. 128).']],
    ['ch10-d1-cu64', 'a', 128, 'A patient may have Wilson’s disease. Which radionuclide does the book link to such studies?', ['Copper-64', 'It studies genetic diseases of copper metabolism (p. 128).'], ['Cobalt-57', 'It estimates organ size (p. 128).'], ['Iodine-123', 'It diagnoses thyroid function (p. 128).'], ['Krypton-81m', 'It images lung ventilation (p. 128).']],
    ['ch10-d1-pet', 'u', 128, 'What do carbon-11, nitrogen-13, oxygen-15 and fluorine-18 have in common in the book’s table?', ['They are cyclotron positron emitters used in PET', 'This is the book’s grouping (p. 128).'], ['They are alpha emitters for targeted therapy', 'That is bismuth-213 (p. 128).'], ['They are generator parents', 'Molybdenum-99 is a generator parent (p. 129).'], ['They are radiopaque contrast media', 'Barium sulfate is the contrast agent the book describes (p. 131).']],
    ['ch10-d1-fdg', 'r', 128, 'Which isotope is used in FDG to detect cancers with PET?', ['Fluorine-18', 'The book names F-18 in FDG (p. 128).'], ['Carbon-11', 'The book names F-18 for FDG (p. 128).'], ['Oxygen-15', 'The book names F-18 for FDG (p. 128).'], ['Iodine-131', 'It is used for thyroid imaging (p. 128).']],
    ['ch10-d1-i125', 'u', 128, 'Which diagnostic use does the book give for iodine-125?', ['Evaluating kidney filtration rate and diagnosing deep vein thrombosis', 'These are its listed uses (p. 128).'], ['Diagnosing thyroid function', 'That is iodine-123 (p. 128).'], ['Studying iron metabolism', 'That is iron-59 (p. 128).'], ['Imaging lung ventilation', 'That is krypton-81m (p. 128).']],
    ['ch10-d1-kr', 'r', 128, 'Which agent gives functional images of pulmonary ventilation, such as in asthmatic patients?', ['Krypton-81m gas', 'This is its listed use (p. 128).'], ['Mercury-197 chlormerodrin', 'It diagnoses intraocular tumors and renal function (p. 128).'], ['Holmium-166', 'It diagnoses and treats liver tumors (p. 128).'], ['Chromium-51', 'It labels red blood cells (p. 128).']],
    ['ch10-d1-ga67', 'r', 128, 'Which radionuclide images tumors and localizes inflammatory lesions?', ['Gallium-67', 'This is its listed use (p. 128).'], ['Copper-64', 'It studies copper metabolism diseases (p. 128).'], ['Iron-59', 'It studies iron metabolism in the spleen (p. 128).'], ['Cobalt-57', 'It estimates organ size (p. 128).']]
  ]
};
