/* Pharmaceutical Inorganic Chemistry with Qualitative Analysis Laboratory (PHCH 1102L). Facts come only from the
 * Canvas course files: the post-lab report slides for Exercises 1–15 and the Guidelines for Unknown Analysis page.
 * Untagged numbers are EXERCISE numbers (a chapter spans Exercises 1–5, a topic is one exercise).
 * Tagged values are slide pages of one exercise's report: 'three:5' = Exercise 3, page 5. 'canvas:1' = the Canvas page.
 * The reports are student slides and sometimes disagree with themselves: those spots carry a Source note and get no quiz question. */
const ex = (n, word = 'p.') => [`Ex. ${n} ${word}`, `Ex. ${n} ${word === 'p.' ? 'pp.' : 'slides'}`];

export default {
  title: 'Pharmaceutical Inorganic Chemistry (Lab)',
  short: 'Inorganic Lab',
  order: 1.5,
  idPrefix: 'lab|',
  book: { title: 'PHCH 1102L Canvas: post-lab report slides for Exercises 1–15 and the Guidelines for Unknown Analysis' },
  footer: 'Facts come only from the PHCH 1102L Canvas course: the post-lab report slides for Exercises 1–15 and the Guidelines for Unknown Analysis page. The reports were made by student groups; where a report contradicts itself, a Source note says so. Mnemonics are study aids and are not from the course files.',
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
