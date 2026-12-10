/* Pharmaceutical Inorganic Chemistry with Qualitative Analysis Laboratory (PHCH 1102L). Facts come only from the
 * Canvas course files: the post-lab report slides for Exercises 6–15, the scope of the final exam.
 * Untagged numbers are EXERCISE numbers (a topic is one exercise).
 * Tagged values are slide pages of one exercise's report: 'three:5' = Exercise 3, page 5. 'canvas:1' = the Canvas page.
 * The reports are student slides and sometimes disagree with themselves: those spots carry a Source note and get no quiz question. */
const ex = (n, word = 'p.') => [`Ex. ${n} ${word}`, `Ex. ${n} ${word === 'p.' ? 'pp.' : 'slides'}`];

import anionList, { GROUPS as ANION_GROUPS, COLOURS as ANION_COLOURS, HOOKS as ANION_HOOKS } from './anions.mjs';

export default {
  anions: { list: anionList, groups: ANION_GROUPS, colours: ANION_COLOURS, hooks: ANION_HOOKS },
  title: 'Inorganic Chemistry (Lab)',
  short: 'Inorganic Lab',
  order: 1.5,
  idPrefix: 'lab|',
  book: { title: 'PHCH 1102L Canvas: post-lab report slides for Exercises 6–15' },
  footer: 'Facts come only from the PHCH 1102L Canvas course: the post-lab report slides for Exercises 6–15, the scope of the final exam. The reports were made by student groups; where a report contradicts itself, a Source note says so. Mnemonics are study aids and are not from the course files.',
  /* Final exam table of specifications (60 items). n = items per level:
   * [remembering, understanding, applying, analyzing, synthesis, evaluating]. */
  blueprint: {
    title: 'Final exam (TOS)',
    rows: [
      { label: 'Exercise 6: Group I anions', from: ['ch01/group-1-anions'], n: [1, 0, 2, 0, 0, 1] },
      { label: 'Exercise 7: Group II anions', from: ['ch01/group-2-anions'], n: [1, 1, 2, 0, 0, 1] },
      { label: 'Exercise 8: Group III anions', from: ['ch01/group-3-anions'], n: [1, 2, 0, 1, 1, 1] },
      { label: 'Exercise 9: Group IV anions', from: ['ch01/group-4-anions'], n: [0, 2, 2, 2, 0, 0] },
      { label: 'Exercise 10: Boric acid', from: ['ch02/boric-acid'], n: [1, 1, 1, 1, 0, 1] },
      { label: 'Exercise 11: Sodium acetate', from: ['ch02/sodium-acetate'], n: [0, 2, 3, 0, 0, 2] },
      { label: 'Exercise 12: Sodium citrate', from: ['ch02/sodium-citrate'], n: [0, 2, 3, 2, 0, 1] },
      { label: 'Exercise 13: Potassium bitartrate', from: ['ch02/potassium-bitartrate'], n: [0, 2, 3, 2, 0, 1] },
      { label: 'Exercise 14: Precipitated calcium carbonate', from: ['ch02/calcium-carbonate'], n: [1, 2, 2, 2, 0, 2] },
      { label: 'Exercise 15: Milk of Magnesia', from: ['ch02/magnesia-magma'], n: [1, 0, 0, 1, 0, 0] }
    ]
  },
  source: {
    one: 'Exercise',
    many: 'Exercises',
    noun: 'the lab reports',
    note: 'Source note',
    col: 'Source',
    tags: {
      one: ex(1),
      two: ex(2),
      three: ex(3),
      four: ex(4),
      five: ex(5),
      six: ex(6),
      seven: ex(7),
      eight: ex(8),
      nine: ex(9),
      ten: ex(10),
      eleven: ex(11, 'slide'),
      twelve: ex(12),
      thirteen: ex(13),
      fourteen: ex(14),
      fifteen: ex(15),
      canvas: ['Canvas page', 'Canvas pages']
    }
  },
  accent: {
    light: '#7a4f12',
    light2: '#946a2c',
    lightSoft: '#f5ecdf',
    dark: '#e2b56f',
    dark2: '#edcb94',
    darkSoft: '#2a1f12'
  }
};
