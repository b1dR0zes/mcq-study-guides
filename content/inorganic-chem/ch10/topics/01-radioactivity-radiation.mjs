/* 10.1 Radionuclides, radioactivity and radiation. Source: pp. 125–126. */
export default {
  slug: 'radioactivity-radiation',
  number: '10.1',
  title: 'Radionuclides, radioactivity and radiation',
  pages: [125, 126],
  intro: { html: 'A radionuclide decays and gives off radiation. Radium was the first used in medicine, in 1901. The three radiation types differ in what they are made of and how far they travel.', page: 125 },
  quick: [
    {
      type: 'diagram',
      id: 'range-diagram',
      art: 'radiation',
      title: 'How far each radiation travels in tissue',
      page: 126,
      caption: 'Not to scale.',
      labels: { alpha: 'Alpha: less than 100 µm', beta: 'Beta: up to about 1 mm', gamma: 'Gamma: passes through more than 25 cm', tissue: 'Tissue' }
    },
    {
      type: 'table',
      id: 'radiation-types',
      title: 'The three radiation types',
      page: 126,
      columns: [{ label: 'Type' }, { label: 'Nature', recall: true }, { label: 'Range in air', recall: true }, { label: 'Range in tissue', recall: true }],
      rows: [
        ['Alpha', 'Particulate: two protons and two neutrons (a helium nucleus)', 'About 5 cm', 'Less than 100 µm'],
        ['Beta', 'Particulate: negatrons or positrons (electrons)', 'Over 3 m', 'Up to about 1 mm'],
        ['Gamma', 'Electromagnetic: photons or quanta of energy', 'Not given', 'Passes easily through more than 25 cm of tissue, or several centimeters of lead']
      ]
    },
    {
      type: 'numbers',
      id: 'radiation-numbers',
      items: [
        { n: '1901', label: 'Radium first used in medicine', page: 125 },
        { n: '5 cm', label: 'Range of alpha particles in air', page: 126 },
        { n: '1 mm', label: 'Greatest range of beta particles in tissue', page: 126 },
        { n: '25 cm', label: 'Tissue that gamma rays pass through easily', page: 126 }
      ]
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Gamma rays are the <b>most penetrating</b> radiation emitted by radionuclides.', page: 126 },
        { html: 'The positron is the <b>antiparticle of the electron</b>.', page: 126 },
        { html: 'Gamma rays often come from <b>nuclear deexcitation</b> of nuclei left in an excited state.', page: 126 }
      ]
    }
  ],
  full: [
    {
      id: 'radionuclides',
      title: 'Radionuclides in pharmacy',
      page: 125,
      groups: [
        ['Definitions', [
          'Radionuclides are unstable forms of an element that decay radioactively, emitting nuclear radiation.',
          'Radium was the first radionuclide used in medicine, as early as 1901.',
          'A radiopharmaceutical is a preparation for in vivo use containing a radionuclide as a simple salt or a complex.',
          'It may be a solid, liquid, gas or pseudogas, for diagnosis, therapy or both.'
        ]],
        ['Two uses in pharmacy', [
          'Sealed radiation sources: used in therapy and to calibrate radiation detection instruments.',
          'Radiopharmaceuticals.'
        ]]
      ]
    },
    {
      id: 'radiation',
      title: 'Radioactivity and radiation',
      page: 126,
      groups: [
        ['Radioactivity', [
          'Radioactivity is the spontaneous change of one nuclide into another, emitting elementary particles and energy.',
          'A nuclide that undergoes a spontaneous nuclear reaction is radioactive.',
          'Radioactive nuclei emit three types of radiation: alpha, beta and gamma.',
          'One gram of radium is taken as the unit of radioactivity, called the curie.'
        ]],
        ['Alpha and beta', [
          'Alpha particles are compound particles of two protons and two neutrons, identical with the helium nucleus.',
          'An alpha particle loses energy and slows down. Range: about 5 cm in air and less than 100 µm in tissue.',
          'Beta radiation has two types because there are two kinds of electrons: the negatron and the positron, the antiparticle of the electron.',
          'Electrons emitted from radioactive nuclei are called beta particles. Range: over 3 m in air and up to about 1 mm in tissue.'
        ]],
        ['Gamma', [
          'Gamma radiation is electromagnetic, while alpha and beta radiation are particulate.',
          'Gamma rays travel as photons or quanta of energy. They often come from nuclear deexcitation, needed when nuclei made in nuclear reactions are left in an excited state instead of the ground state.',
          'They are the most penetrating radiation from radionuclides, passing easily through more than 25 cm of tissue or several centimeters of lead.'
        ], [{ type: 'booknote', id: 'gamma-note', html: 'The book gives the velocity of gamma rays as “3.0X1012 m/sec”. The exponent may have been garbled in printing, so the site does not repeat the figure, and no question tests it.', page: 126 }]]
      ]
    }
  ],
  summary: [
    'Radionuclides: unstable elements that decay with nuclear radiation; radium was first, in 1901. Used as sealed sources and as radiopharmaceuticals (diagnostic, therapeutic or both).',
    'Alpha: two protons and two neutrons (helium nucleus); about 5 cm in air, under 100 µm in tissue.',
    'Beta: negatrons or positrons; over 3 m in air, up to 1 mm in tissue. Gamma: electromagnetic photons, the most penetrating (25 cm of tissue, centimeters of lead).',
    'Unit of radioactivity: the curie (one gram of radium).'
  ],
  rapid: [
    ['First radionuclide used in medicine', 'radium, as early as 1901', 125],
    ['Physical forms of radiopharmaceuticals', 'solid, liquid, gas or pseudogas', 125],
    ['Uses of sealed radiation sources', 'therapy and calibration of radiation detectors', 125],
    ['Two kinds of beta particle', 'negatron and positron', 126],
    ['Range of alpha particles in tissue', 'less than 100 µm', 126],
    ['Unit of radioactivity', 'the curie (one gram of radium)', 126]
  ],
  questions: [
    ['ch10-rr-radium', 'r', 125, 'Which was the first radionuclide used in medicine?', ['Radium, as early as 1901', 'This is the book’s first (p. 125).'], ['Technetium-99m', 'It is the most used today, in 75% of radiopharmaceuticals (p. 127).'], ['Iodine-131', 'The book names radium as the first (p. 125).'], ['Cobalt-57', 'The book names radium as the first (p. 125).']],
    ['ch10-rr-sealed', 'u', 125, 'For what are sealed radiation sources used?', ['Therapy and the calibration of radiation detection instruments', 'These are the book’s two uses (p. 125).'], ['Only diagnostic imaging', 'The book gives therapy and calibration (p. 125).'], ['Labeling red blood cells', 'Chromium-51 labels red blood cells (p. 128).'], ['Making barium meals', 'Barium sulfate is a contrast agent (p. 131).']],
    ['ch10-rr-alpha', 'r', 126, 'What is an alpha particle?', ['Two protons and two neutrons, identical with the helium nucleus', 'This is the book’s description (p. 126).'], ['An electromagnetic photon', 'That is gamma radiation (p. 126).'], ['A negatron or positron', 'Those are beta particles (p. 126).'], ['A single proton', 'An alpha particle has two protons and two neutrons (p. 126).']],
    ['ch10-rr-penetrate', 'u', 126, 'Which radiation is the most penetrating?', ['Gamma rays', 'They pass through more than 25 cm of tissue (p. 126).'], ['Alpha particles', 'Alpha travels about 5 cm in air and under 100 µm in tissue (p. 126).'], ['Beta particles', 'Beta reaches only about 1 mm in tissue (p. 126).'], ['Positrons', 'Positrons are beta particles (p. 126).']],
    ['ch10-rr-beta-range', 'r', 126, 'How far can beta particles travel in tissue?', ['Up to about 1 mm', 'This is the book’s range (p. 126).'], ['Less than 100 µm', 'That is alpha particles (p. 126).'], ['More than 25 cm', 'That is gamma rays (p. 126).'], ['About 5 cm', 'That is alpha particles in air (p. 126).']],
    ['ch10-rr-gamma-nature', 'u', 126, 'How does gamma radiation differ from alpha and beta radiation?', ['It is electromagnetic, while alpha and beta are particulate', 'This is the book’s contrast (p. 126).'], ['It is particulate, while alpha and beta are electromagnetic', 'This reverses the book (p. 126).'], ['It is made of helium nuclei', 'That is alpha radiation (p. 126).'], ['It is the least penetrating', 'Gamma is the most penetrating (p. 126).']],
    ['ch10-rr-alpha-tissue', 'a', 126, 'A source emits only alpha particles. Based on the book’s data, how far will they reach in tissue?', ['Less than 100 µm', 'This is the book’s alpha range in tissue (p. 126).'], ['More than 25 cm', 'That is gamma rays (p. 126).'], ['Up to about 1 mm', 'That is beta particles (p. 126).'], ['Over 3 m', 'That is beta particles in air (p. 126).']]
  ]
};
