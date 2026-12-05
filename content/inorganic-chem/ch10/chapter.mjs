/* Chapter 10. Page numbers are the book's printed pages. Page 132 is references only. */
export default {
  number: 10,
  title: 'Radiopharmaceuticals and Contrast Media',
  pages: [125, 132],
  intro: {
    html: 'Radionuclides are unstable atoms that give off radiation as they decay. Pharmacy uses them as sealed sources and as radiopharmaceuticals for diagnosis and therapy. Contrast media make organs show up on x-ray films.',
    page: 125
  },
  blankPages: [132],
  objectives: [
    'Define radionuclides, radiopharmaceuticals and radioactivity.',
    'Compare alpha, beta and gamma radiation by nature and penetration.',
    'Explain how radiation harms tissue and the units used to measure dose.',
    'Describe the four radiolabeling methods with an example of each.',
    'Match key diagnostic and therapeutic radionuclides to their uses.',
    'Describe contrast agents and the use of barium sulfate.'
  ],
  terms: [
    ['Radionuclide', 'An unstable form of an element that decays radioactively, emitting nuclear radiation', 125],
    ['Radiopharmaceutical', 'A preparation for in vivo use containing a radionuclide as a simple salt or complex, for diagnosis, therapy or both', 125],
    ['Radioactivity', 'Spontaneous change of one nuclide into another, emitting elementary particles and energy', 126],
    ['Alpha particle', 'Two protons and two neutrons; identical with the helium nucleus', 126],
    ['Curie', 'The unit of radioactivity, based on one gram of radium', 126],
    ['Rad', 'Unit of radiation absorbed dose; 1 rad is 100 ergs absorbed per gram of tissue', 126],
    ['Roentgen', 'Unit of exposure to x-rays and gamma radiation in air', 127],
    ['Radiation dosimetry', 'The estimation (“measurement”) of radiation dose', 127],
    ['Radiolabeling', 'Incorporating a radionuclide into the final radiopharmaceutical', 127],
    ['Radiograph', 'A photographic film holding a radiographic image; commonly called an x-ray or a film', 131],
    ['Contrast agent', 'Any agent given to a patient to improve the visualization of an organ or tissue', 131]
  ],
  plan: [
    { number: '10.1', slug: 'radioactivity-radiation', title: 'Radionuclides, radioactivity and radiation', pages: [125, 126] },
    { number: '10.2', slug: 'effects-dose-labeling', title: 'Biological effects, dose and radiolabeling', pages: [126, 127] },
    { number: '10.3', slug: 'diagnostic-agents-1', title: 'Diagnostic radionuclides: bismuth to mercury', pages: [128, 128] },
    { number: '10.4', slug: 'diagnostic-agents-2', title: 'Technetium-99m and other diagnostic agents', pages: [127, 129] },
    { number: '10.5', slug: 'therapeutic-agents', title: 'Therapeutic radionuclides', pages: [130, 130] },
    { number: '10.6', slug: 'contrast-media', title: 'Radiopaque contrast media', pages: [131, 131] }
  ]
};
