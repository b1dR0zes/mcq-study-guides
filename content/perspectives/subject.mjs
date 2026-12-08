/* Perspectives in Pharmacy (PHAR 1103). Facts come only from the Canvas Orientation and Modules 1–6 files and pages.
 * Untagged page numbers are pages of each chapter's main file (named in the chapter intro); tagged values name another file. */
import laws from './laws.mjs';

export default {
  title: 'Perspectives in Pharmacy',
  lawDrill: laws,
  short: 'Perspectives',
  order: 3,
  idPrefix: 'per|',
  book: { title: 'PHAR 1103 Canvas Orientation and Modules 1–6: Orientation slides, unit slides, RA 10918, PhilPSP, GPP, Code of Ethics and module pages' },
  footer: 'Facts come only from the PHAR 1103 Canvas Orientation module and Modules 1–6: the Orientation slides and pages, the unit slide PDFs, the History of Pharmacy slides, the Seven Star Pharmacist article, RA 10918, the PhilPSP slides and PhilPSP 2.0, the FIP/WHO GPP guidelines, the Code of Ethics, and the module pages. Mnemonics are study aids and are not from the course files.',
  // Untagged numbers are pages of the chapter's main PDF. Tags name the other files.
  source: {
    one: 'page',
    many: 'pages',
    noun: 'the course files',
    note: 'Source note',
    col: 'Page',
    tags: {
      ocv: ['Canvas Orientation page', 'Canvas Orientation pages'],
      hist: ['History slide', 'History slides'],
      ra: ['RA 10918 Sec.', 'RA 10918 Secs.'],
      mod: ['Canvas Module', 'Canvas Modules'],
      onec: ['Unit 1C page', 'Unit 1C pages'],
      star: ['Seven Star page', 'Seven Star pages'],
      three: ['Unit 3 page', 'Unit 3 pages'],
      four: ['Unit 4 page', 'Unit 4 pages'],
      psp: ['PhilPSP slides page', 'PhilPSP slides pages'],
      pspb: ['PhilPSP 2.0 page', 'PhilPSP 2.0 pages'],
      gpp: ['GPP page', 'GPP pages'],
      cmo: ['CMO 25 s.2021 page', 'CMO 25 s.2021 pages'],
      guide: ['Activity 3 guide p.', 'Activity 3 guide pp.'],
      coe: ['Code of Ethics p.', 'Code of Ethics pp.'],
      ppha: ['PPhA Code p.', 'PPhA Code pp.'],
      partb: ['Unit 5 Part 2 page', 'Unit 5 Part 2 pages'],
      partc: ['Unit 5 Part 3 page', 'Unit 5 Part 3 pages']
    }
  },
  accent: {
    light: '#6a3d72',
    light2: '#86598e',
    lightSoft: '#f2e9f3',
    dark: '#d2a8d9',
    dark2: '#e3c6e7',
    darkSoft: '#25182a'
  }
};
