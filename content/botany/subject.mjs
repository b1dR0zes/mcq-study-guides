/* Botany (lecture). Facts come only from the course lecture slides (and the student's study guide for corolla shapes). */
export default {
  title: 'Botany (Lec)',
  short: 'Botany Lec',
  order: 2,
  idPrefix: 'bot|',
  book: { title: 'Botany lecture slides: roots, stems, flowers and fruits' },
  footer: 'Facts and slide numbers come only from the Botany lecture slides (Roots, Stems, Flowers, Fruits), plus your Flowers, Fruits & Seeds study guide for corolla shapes. Mnemonics are study aids and are not from the slides.',
  /* Final exam table of specifications (PHSC 1101, 70 items). n = items per level:
   * [remembering, understanding, applying, analyzing, synthesis, evaluating].
   * The blueprint's Module III also names leaves, but there is no lecture leaf deck, so no leaf items are drawn. */
  blueprint: {
    title: 'Final exam (TOS)',
    rows: [
      { label: 'Module III: vegetative organs, the root', from: ['ch01'], n: [5, 5, 4, 3, 3, 0] },
      { label: 'The stem', from: ['ch02'], n: [0, 3, 3, 4, 0, 3] },
      { label: 'The flower', from: ['ch03'], n: [2, 2, 3, 3, 0, 0] },
      { label: 'Fruit and seeds', from: ['ch04'], n: [10, 5, 4, 4, 2, 2] }
    ]
  },
  // How citations print. Tagged page values ('fruits:88', 'guide:6') name a second source.
  source: {
    one: 'slide',
    many: 'slides',
    noun: 'the slides',
    note: 'Slide note',
    col: 'Slide',
    tags: { fruits: ['Fruits slide', 'Fruits slides'], guide: ['guide p.', 'guide pp.'] }
  },
  accent: {
    light: '#2f6340',
    light2: '#4b7f5a',
    lightSoft: '#e5f0e7',
    dark: '#8cc79c',
    dark2: '#aed9b9',
    darkSoft: '#152419'
  }
};
