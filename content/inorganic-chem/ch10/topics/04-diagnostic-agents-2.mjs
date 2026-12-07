/* 10.4 Technetium-99m and other diagnostic agents. Source: pp. 127, 129. */
export default {
  slug: 'diagnostic-agents-2',
  number: '10.4',
  title: 'Technetium-99m and other diagnostic agents',
  pages: [127, 129],
  intro: { html: 'Technetium-99m is the workhorse, found in 75% of radiopharmaceuticals. It comes from a molybdenum-99 generator and is chelated to a different carrier for each organ.', page: 127 },
  quick: [
    {
      type: 'flow',
      id: 'generator-flow',
      title: 'From generator to organ scan',
      page: 129,
      steps: [
        { title: 'Parent', text: 'Molybdenum-99 serves as the parent in a generator.' },
        { title: 'Technetium-99m', text: 'The generator produces technetium-99m.' },
        { title: 'Chelation', text: 'Its versatile chemistry lets it be chelated to many compounds.' },
        { title: 'Targeted scan', text: 'Each carrier targets an organ: bicisate (brain), pertechnetate (thyroid), mebrofenin (liver and bile), medronate (bone), sestamibi (heart).' }
      ]
    },
    {
      type: 'table',
      id: 'tc-agents',
      title: 'Technetium-99m agents',
      page: 129,
      columns: [{ label: 'Agent' }, { label: 'Use', recall: true }],
      rows: [
        ['Technetium-99m bicisate', 'Evaluate stroke; off-label, brain disorders, especially brain perfusion'],
        ['Technetium-99m pertechnetate', 'Image thyroid, Meckel’s diverticulum and salivary glands; detect blood-brain barrier disruption'],
        ['Technetium-99m mebrofenin', 'Hepatobiliary imaging'],
        ['Technetium-99m medronate', 'Bone imaging'],
        ['Technetium-99m sestamibi', 'Myocardial perfusion agent: coronary artery disease, myocardial function']
      ]
    },
    {
      type: 'table',
      id: 'other-diagnostic',
      title: 'Other diagnostic agents',
      page: 129,
      columns: [{ label: 'Agent' }, { label: 'Use', recall: true }],
      rows: [
        ['Potassium-42', 'Exchangeable potassium in coronary blood flow'],
        ['Rhenium-188', 'Beta irradiation of coronary arteries from an angioplasty balloon'],
        ['Rubidium-82', 'PET agent in myocardial perfusion imaging'],
        ['Selenium-75', 'As seleno-methionine: digestive enzyme production; pancreatic tumors'],
        ['Sodium-24', 'Study electrolytes in the body'],
        ['Thallium-201', 'Coronary artery disease, heart muscle death; locating low-grade lymphomas'],
        ['Xenon-133', 'Pulmonary ventilation studies'],
        ['Ytterbium-169 / -177', '169: cerebrospinal fluid studies; 177: progenitor of lutetium-177']
      ]
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Technetium-99m is in <b>75%</b> of all radiopharmaceuticals.', page: 127 },
        { html: 'Two heart perfusion agents: <b>rubidium-82</b> (PET) and <b>technetium-99m sestamibi</b>.', page: 129 },
        { html: '<b>Molybdenum-99</b> is the generator parent of technetium-99m.', page: 129 }
      ]
    }
  ],
  full: [
    {
      id: 'technetium',
      title: 'Technetium-99m',
      page: [127, 129],
      groups: [
        ['The workhorse', [
          ['Technetium-99m is the most commonly used atom in radiopharmaceuticals: 75% of all radiopharmaceuticals contain it.', 127],
          ['Its versatile chemistry lets it be chelated with many compounds (see <a href="@ch10/effects-dose-labeling#radiolabeling">10.2 Radiolabeling</a>).', 127],
          ['Molybdenum-99 serves as the “parent” in a generator that produces technetium-99m.', 129]
        ]],
        ['Technetium-99m agents', [
          ['Bicisate: evaluates stroke; off-label, evaluates various brain disorders, especially brain perfusion.', 129],
          ['Pertechnetate: images the thyroid, Meckel’s diverticulum (stomach tissue in the intestine) and salivary glands; detects processes that disrupt the blood-brain barrier.', 129],
          ['Mebrofenin: hepatobiliary imaging.', 129],
          ['Medronate: bone imaging.', 129],
          ['Sestamibi: a myocardial perfusion agent to detect coronary artery disease and evaluate myocardial function.', 129]
        ]]
      ]
    },
    {
      id: 'diagnostic-late',
      title: 'Other diagnostic agents',
      page: 129,
      groups: [
        ['Agents and uses', [
          'Potassium-42: determines exchangeable potassium in coronary blood flow.',
          'Rhenium-188: beta-irradiates coronary arteries from an angioplasty balloon.',
          'Rubidium-82: a PET agent in myocardial perfusion imaging.',
          'Selenium-75, as seleno-methionine: studies digestive enzyme production and diagnoses pancreatic tumors and growths.',
          'Sodium-24: studies electrolytes in the body.',
          'Strontium-92, as printed: the “parent” in a generator that produces rubidium-82.',
          'Thallium-201: diagnoses coronary artery disease and other heart conditions, such as heart muscle death, and locates low-grade lymphomas.',
          'Xenon-133: pulmonary ventilation studies. Ytterbium-169: cerebrospinal fluid studies in the brain. Ytterbium-177: progenitor of lutetium-177.'
        ]]
      ]
    }
  ],
  summary: [
    'Technetium-99m: in 75% of radiopharmaceuticals; versatile chelation; made from a molybdenum-99 generator.',
    'Bicisate: stroke, brain perfusion. Pertechnetate: thyroid, Meckel’s diverticulum, salivary glands. Mebrofenin: hepatobiliary. Medronate: bone. Sestamibi: myocardial perfusion.',
    'Potassium-42: coronary potassium. Rhenium-188: angioplasty balloon. Rubidium-82: PET heart perfusion. Selenium-75: pancreas. Sodium-24: electrolytes. Thallium-201: coronary disease, lymphomas.',
    'Xenon-133: lung ventilation. Ytterbium-169: cerebrospinal fluid. Ytterbium-177: makes lutetium-177.'
  ],
  rapid: [
    ['Share of radiopharmaceuticals containing technetium-99m', '75%', 127],
    ['Generator parent of technetium-99m', 'molybdenum-99', 129],
    ['Technetium-99m agent for bone imaging', 'medronate', 129],
    ['Technetium-99m agent for hepatobiliary imaging', 'mebrofenin', 129],
    ['Radionuclide for cerebrospinal fluid studies', 'ytterbium-169', 129],
    ['Carrier compound for selenium-75', 'seleno-methionine', 129]
  ],
  questions: [
    ['ch10-d2-tc75', 'r', 127, 'What share of all radiopharmaceuticals contain technetium-99m?', ['75%', 'This is the book’s figure (p. 127).'], ['About half', 'The book says 75% (p. 127).'], ['Nearly all', 'The book says 75% (p. 127).'], ['About one in ten', 'The book says 75% (p. 127).']],
    ['ch10-d2-mo99', 'r', 129, 'Which radionuclide serves as the parent in a generator that produces technetium-99m?', ['Molybdenum-99', 'This is the book’s generator parent (p. 129).'], ['Ytterbium-177', 'It is the progenitor of lutetium-177 (p. 129).'], ['Rubidium-82', 'It is a PET heart perfusion agent (p. 129).'], ['Thallium-201', 'It diagnoses coronary artery disease (p. 129).']],
    ['ch10-d2-bone', 'r', 129, 'Which technetium-99m agent is used for bone imaging?', ['Medronate', 'This is its listed use (p. 129).'], ['Mebrofenin', 'It is for hepatobiliary imaging (p. 129).'], ['Bicisate', 'It evaluates stroke and brain perfusion (p. 129).'], ['Pertechnetate', 'It images the thyroid and salivary glands (p. 129).']],
    ['ch10-d2-pertech', 'r', 129, 'What are the uses of technetium-99m pertechnetate?', ['Imaging the thyroid, Meckel’s diverticulum and salivary glands', 'These are its listed uses (p. 129).'], ['Hepatobiliary imaging', 'That is mebrofenin (p. 129).'], ['Myocardial perfusion', 'That is sestamibi (p. 129).'], ['Evaluating stroke', 'That is bicisate (p. 129).']],
    ['ch10-d2-heart', 'r', 129, 'Which pair is used for myocardial perfusion imaging?', ['Rubidium-82 (as a PET agent) and technetium-99m sestamibi', 'Both are listed for myocardial perfusion (p. 129).'], ['Xenon-133 and krypton-81m', 'These are for lung ventilation (pp. 128–129).'], ['Iron-59 and chromium-51', 'These study iron metabolism and red blood cells (p. 128).'], ['Ytterbium-169 and technetium-99m bicisate', 'These study cerebrospinal fluid and the brain (p. 129).']],
    ['ch10-d2-se75', 'r', 129, 'As seleno-methionine, what does selenium-75 help diagnose?', ['Pancreatic tumors and growths, by studying digestive enzyme production', 'This is its listed use (p. 129).'], ['Thyroid function', 'That is iodine-123 (p. 128).'], ['Bone disease', 'Technetium-99m medronate does bone imaging (p. 129).'], ['Lung ventilation', 'That is xenon-133 (p. 129).']],
    ['ch10-d2-tl201', 'r', 129, 'Which single radionuclide is linked to both heart muscle death and low-grade lymphomas?', ['Thallium-201', 'Its listed uses cover both (p. 129).'], ['Rhenium-188', 'It irradiates coronary arteries from an angioplasty balloon (p. 129).'], ['Sodium-24', 'It studies electrolytes (p. 129).'], ['Xenon-133', 'It is for lung ventilation studies (p. 129).']],
    ['ch10-ap-stroke', 'ap', 129, 'A patient is being evaluated for stroke. Which technetium-99m agent fits?', ['Technetium-99m bicisate', 'It is used to evaluate stroke (p. 129).'], ['Technetium-99m pertechnetate', 'It images the thyroid, Meckel’s diverticulum and salivary glands (p. 129).'], ['Technetium-99m medronate', 'It is for bone imaging (p. 129).'], ['Technetium-99m mebrofenin', 'It is for hepatobiliary imaging (p. 129).']]
  ]
};
