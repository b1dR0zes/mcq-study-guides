/* Pharmaceutical Botany with Taxonomy Laboratory (PHSC 1101L), Exercises 10–19, the scope of the final exam.
 * Untagged numbers are SLIDE numbers of the lab discussion deck for the second half (Exercises 9–19).
 * 'rev:6' = page 6 of the class reviewer notes (Exercises 1–9), used only where it backs a later exercise.
 * 'lflr:24' and 'lfru:76' = slides of the Botany lecture decks (Flowers, Fruits), used where the lab deck is silent
 * (same teacher, as the student allowed). */
export default {
  title: 'Pharmaceutical Botany (Lab)',
  short: 'Botany Lab',
  order: 2.5,
  idPrefix: 'blab|',
  book: { title: 'PHSC 1101L lab discussion slides, Exercises 10–19' },
  footer: 'Facts come only from the PHSC 1101L lab discussion slides (Exercises 10–19, the scope of the final exam), the class reviewer notes where they back those exercises, and the Botany lecture slides where the lab slides are silent. Where the slides disagree, a Source note says so. Mnemonics are study aids and are not from the slides.',
  /* Final exam table of specifications (75 items). n = items per level:
   * [remembering, understanding, applying, analyzing, synthesis, evaluating]. */
  blueprint: {
    title: 'Final exam (TOS)',
    rows: [
      { label: 'Exercise 10: Roots', from: ['ch01/roots'], n: [2, 2, 1, 0, 0, 0] },
      { label: 'Exercise 11: Stem morphology', from: ['ch01/stem-morphology'], n: [0, 0, 2, 2, 1, 0] },
      { label: 'Exercise 12: Stem anatomy and secretory cells', from: ['ch01/stem-anatomy'], n: [2, 2, 1, 0, 0, 3] },
      { label: 'Exercise 13: Flower morphology', from: ['ch02/flower-morphology'], n: [4, 2, 2, 0, 0, 0] },
      { label: 'Exercise 14: Floral vegetative characters', from: ['ch02/floral-vegetative'], n: [3, 3, 1, 1, 0, 0] },
      { label: 'Exercise 15: Floral reproductive characters', from: ['ch02/floral-reproductive'], n: [2, 2, 1, 1, 1, 1] },
      { label: 'Exercise 16: Sexuality of plants', from: ['ch02/sexuality'], n: [3, 3, 1, 1, 0, 0] },
      { label: 'Exercise 17: Inflorescence', from: ['ch03/inflorescence'], n: [2, 2, 0, 2, 2, 2] },
      { label: 'Exercise 18: Fruit and seed', from: ['ch03/fruit-seed'], n: [3, 3, 1, 1, 1, 1] },
      { label: 'Exercise 19: Taxonomy of local plants', from: ['ch03/taxonomy'], n: [2, 1, 1, 1, 0, 0] }
    ]
  },
  source: {
    one: 'slide',
    many: 'slides',
    noun: 'the lab slides',
    note: 'Source note',
    col: 'Slide',
    tags: {
      rev: ['Reviewer p.', 'Reviewer pp.'],
      lflr: ['Lec Flowers slide', 'Lec Flowers slides'],
      lfru: ['Lec Fruits slide', 'Lec Fruits slides']
    }
  },
  accent: {
    light: '#4f5d22',
    light2: '#6a7a37',
    lightSoft: '#eef1e1',
    dark: '#b8c97c',
    dark2: '#cfdca2',
    darkSoft: '#1c2110'
  }
};
