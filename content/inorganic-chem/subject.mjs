/* Subject settings. One accent colour per subject (light and dark theme versions). */
import list, { ELEMENT_ORDER, USE_ORDER, LOOKALIKES } from './compounds.mjs';

export default {
  title: 'Inorganic Chemistry (Lec)',
  compounds: { list, elementOrder: ELEMENT_ORDER, useOrder: USE_ORDER, lookalikes: LOOKALIKES },
  short: 'Inorganic Lec',
  order: 1,
  footer: 'Facts and page numbers come only from <i>Essentials of Inorganic Medicinal Chemistry</i> by Tan and See (2017 updated edition). Mnemonics are study aids and are not from the book.',
  book: {
    title: 'Essentials of Inorganic Medicinal Chemistry',
    authors: 'Elizabeth Y. Tan and Gerard Lee L. See',
    edition: '2017 updated edition'
  },
  /* Final exam table of specifications (80 items). n = items per level:
   * [remembering, understanding, applying, analyzing, synthesis, evaluating]. */
  blueprint: {
    title: 'Final exam (TOS)',
    rows: [
      { label: 'Group properties of elements', from: ['ch01'], n: [1, 1, 2, 1, 0, 1] },
      { label: 'Pharmaceutical aids and necessities', from: ['ch02'], n: [1, 1, 2, 1, 0, 1] },
      { label: 'Essential, trace and non-essential ions', from: ['ch03'], n: [1, 1, 2, 1, 0, 1] },
      { label: 'Major intracellular and extracellular electrolytes', from: ['ch04'], n: [1, 2, 2, 1, 0, 1] },
      { label: 'Gastrointestinal agents', from: ['ch05'], n: [1, 2, 2, 1, 0, 1] },
      { label: 'Topical agents', from: ['ch06'], n: [2, 3, 3, 2, 0, 2] },
      { label: 'Dental products', from: ['ch07'], n: [3, 0, 3, 0, 0, 0] },
      { label: 'Miscellaneous inorganic pharmaceutical agents', from: ['ch08'], n: [0, 4, 3, 3, 0, 0] },
      { label: 'Pharmaceutical additives', from: ['ch09'], n: [4, 3, 3, 0, 0, 0] },
      { label: 'Radiopharmaceuticals and contrast media', from: ['ch10'], n: [4, 3, 3, 0, 0, 0] }
    ]
  },
  accent: {
    light: '#2e4a6b',
    light2: '#4a6889',
    lightSoft: '#e7edf4',
    dark: '#86a8cf',
    dark2: '#a9c2de',
    darkSoft: '#18232f'
  }
};
