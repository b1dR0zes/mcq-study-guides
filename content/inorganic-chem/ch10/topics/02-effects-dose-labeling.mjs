/* 10.2 Biological effects, dose and radiolabeling. Source: pp. 126–127. */
export default {
  slug: 'effects-dose-labeling',
  number: '10.2',
  title: 'Biological effects, dose and radiolabeling',
  pages: [126, 127],
  intro: { html: 'Radiation harms tissue by forming ions and free radicals. Absorbed dose is measured in rads, and exposure in air in roentgens. Radiolabeling builds the radionuclide into the drug by one of four methods.', page: 126 },
  quick: [
    {
      type: 'flow',
      id: 'damage-flow',
      title: 'How radiation destroys tissue',
      page: 126,
      steps: [
        { title: 'Interaction', text: 'Radiation interacts with molecules in the tissue.' },
        { title: 'Ions and radicals', text: 'Abnormal amounts of ions and free radicals form.' },
        { title: 'Chemical damage', text: 'Local pH shifts, or free radical chain reactions make peroxides and other toxic compounds.' },
        { title: 'Hostile environment', text: 'Cells die (necrosis), ending in complete destruction of the tissue or organ.' }
      ]
    },
    {
      type: 'table',
      id: 'labeling-methods',
      title: 'Four radiolabeling methods',
      page: 127,
      columns: [{ label: 'Method' }, { label: 'How it works', recall: true }, { label: 'Example', recall: true }],
      rows: [
        ['Foreign label', 'The radionuclide is not a natural part of the compound, so it is chelated on', 'Technetium-99m chelated to compounds of interest'],
        ['Isotope exchange', 'A radioactive isotope replaces a stable atom of the same element in the molecule', 'Iodine-123 for stable iodine-127'],
        ['Bifunctional chelate', 'A linking molecule joins the radionuclide to another molecule', 'Yttrium-90 linked to a peptide with DOTA'],
        ['Biosynthesis', 'A biosynthetic process builds the radionuclide into a molecule', 'Cobalt-57 in bacterial growth media gives radioactive vitamin B12 for the Schilling test']
      ]
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'A dose of <b>1 rad</b> means 100 ergs absorbed per gram of tissue.', page: 126 },
        { html: 'The roentgen measures exposure <b>in air</b>; the rad measures dose <b>absorbed by tissue</b>.', page: 127 },
        { html: 'The effect on tissue depends on penetration, energy, tissue type, exposed area and dose rate.', page: 126 }
      ]
    }
  ],
  full: [
    {
      id: 'biological-effects',
      title: 'Biological effects and dose',
      page: [126, 127],
      groups: [
        ['What sets the effect', [
          ['The effect of radiation on tissue depends on its power to penetrate, its energy, the tissue, the surface area exposed and the dose rate.', 126]
        ]],
        ['How damage happens', [
          ['Radiation interacts with tissue molecules to form abnormal amounts of ions and/or free radicals.', 126],
          ['These can change the local pH or start free radical chain reactions, producing peroxides or other toxic compounds.', 126],
          ['The hostile environment leads to cell necrosis and finally complete destruction of the tissue or organ.', 126]
        ]],
        ['Dose units', [
          ['Radiation absorbed dose is the energy absorbed by tissue, given in rads or millirads.', 126],
          ['A dose of 1 rad is 100 ergs absorbed per gram of any tissue.', 126],
          ['The roentgen is the unit of exposure to x-rays and gamma radiation in air; it gives radiation levels in the environment.', 127],
          ['Radiation dose can be estimated; its “measurement” is called radiation dosimetry.', 127]
        ]]
      ]
    },
    {
      id: 'radiolabeling',
      title: 'Radiolabeling',
      page: 127,
      groups: [
        ['Methods', [
          'Radiolabeling incorporates a radionuclide into the final radiopharmaceutical.',
          'Foreign label: technetium-99m is not a natural part of any medically useful compound, so a method must be found to chelate it to each compound of interest.',
          'Isotope exchange: a radioactive isotope replaces a stable atom of the same element already in the molecule, such as iodine-123 for stable iodine-127.',
          'Bifunctional chelates: a molecule links another molecule to a radionuclide, such as yttrium-90 linked to a peptide through DOTA (1,4,7,10-tetraazacyclododecane-1,4,7,10-tetraacetic acid), without direct attachment.',
          'Biosynthesis: radioactive cobalt-57 in the growth media of bacteria that make cyanocobalamin (vitamin B12) yields radioactive vitamin B12 for the Schilling test.'
        ]]
      ]
    }
  ],
  summary: [
    'Tissue damage depends on penetration, energy, tissue, area and dose rate; ions and free radicals shift pH and make peroxides, leading to necrosis.',
    'Rad: absorbed dose, 1 rad = 100 ergs per gram. Roentgen: exposure in air. Dosimetry: estimating dose.',
    'Radiolabeling: foreign label (technetium-99m chelated), isotope exchange (iodine-123 for iodine-127), bifunctional chelate (yttrium-90 with DOTA), biosynthesis (cobalt-57 vitamin B12, Schilling test).'
  ],
  rapid: [
    ['Factors deciding radiation’s effect on tissue', 'penetration, energy, tissue, surface area exposed, dose rate', 126],
    ['Energy absorbed for a dose of 1 rad', '100 ergs per gram of tissue', 126],
    ['Unit of exposure to x-rays and gamma radiation in air', 'roentgen', 127],
    ['Estimating radiation dose is called', 'radiation dosimetry', 127],
    ['Radiolabeling method behind the Schilling test agent', 'biosynthesis of vitamin B12 with cobalt-57', 127]
  ],
  questions: [
    ['ch10-ed-radicals', 'u', 126, 'How does radiation destroy tissue?', ['It forms abnormal amounts of ions and free radicals that alter pH and make toxic compounds such as peroxides', 'This is the book’s mechanism (p. 126).'], ['It dissolves cell membranes through heat', 'The book’s mechanism is ions and free radicals (p. 126).'], ['It blocks oxygen transport by red cells', 'The book’s mechanism is ions and free radicals (p. 126).'], ['It removes all water from the cells', 'The book’s mechanism is ions and free radicals (p. 126).']],
    ['ch10-ed-rad', 'r', 126, 'What does a dose of 1 rad mean?', ['100 ergs of energy absorbed per gram of any tissue', 'This is the book’s definition (p. 126).'], ['Exposure to x-rays in air', 'That is the roentgen (p. 127).'], ['One gram of radium', 'That defines the curie (p. 126).'], ['The estimate of a dose', 'That is dosimetry (p. 127).']],
    ['ch10-ed-roentgen', 'r', 127, 'Which unit measures exposure to x-rays and gamma radiation in air?', ['Roentgen', 'This is the book’s unit (p. 127).'], ['Rad', 'The rad measures absorbed dose (p. 126).'], ['Curie', 'The curie is the unit of radioactivity (p. 126).'], ['Millirad', 'Millirads measure absorbed dose (p. 126).']],
    ['ch10-ed-exchange', 'r', 127, 'Substituting iodine-123 for stable iodine-127 in a molecule is an example of which method?', ['Isotope exchange', 'This is the book’s example (p. 127).'], ['Introduction of a foreign label', 'That is used for technetium-99m (p. 127).'], ['Labeling with a bifunctional chelate', 'That uses a linker such as DOTA (p. 127).'], ['Biosynthesis', 'That uses a biosynthetic process, as with cobalt-57 vitamin B12 (p. 127).']],
    ['ch10-ed-foreign', 'u', 127, 'Why must technetium-99m be attached by chelation?', ['It is not a natural part of any medically useful compound', 'This is the book’s reason (p. 127).'], ['It replaces stable technetium already in the drug', 'That would be isotope exchange; the book says technetium-99m is foreign to such compounds (p. 127).'], ['It is made by bacteria', 'That is biosynthesis (p. 127).'], ['It is too penetrating to label directly', 'The book’s reason is that it is foreign to the compound (p. 127).']],
    ['ch10-ed-dota', 'r', 127, 'In bifunctional chelate labeling, what links yttrium-90 to a peptide?', ['DOTA', 'This is the book’s example (p. 127).'], ['Cyanocobalamin', 'It is vitamin B12, labeled by biosynthesis with cobalt-57 (p. 127).'], ['Iodine-127', 'It is the stable iodine replaced in isotope exchange (p. 127).'], ['Seleno-methionine', 'It carries selenium-75 (p. 129).']],
    ['ch10-ed-schilling', 'r', 127, 'Which labeling method is used to make radioactive vitamin B12 for the Schilling test?', ['Biosynthesis, with cobalt-57 in the bacterial growth media', 'This is the book’s example (p. 127).'], ['Isotope exchange with iodine-123', 'That labels iodine-containing molecules (p. 127).'], ['A foreign label of technetium-99m', 'That is chelation of technetium-99m (p. 127).'], ['A bifunctional chelate with DOTA', 'That links yttrium-90 to a peptide (p. 127).']],
    ['ch10-ap-rad', 'ap', 126, 'Tissue absorbs 500 ergs of radiation energy per gram. The absorbed dose is:', ['5 rad', '1 rad is 100 ergs per gram, so 500 ÷ 100 = 5 rad (p. 126).'], ['500 rad', 'That treats 1 rad as 1 erg per gram (p. 126).'], ['50,000 rad', 'That multiplies instead of dividing (p. 126).'], ['0.2 rad', 'That divides 100 by 500 (p. 126).']]
  ]
};
