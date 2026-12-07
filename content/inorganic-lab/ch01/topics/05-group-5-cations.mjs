/* 1.5 Group V cations. Source: Exercise 5 post-lab report, pages 2 (background), 3–4 (reasons), 6–9 (results),
 * 10–11 (guide questions; slide images), 12–13 (conclusion, recommendations). */
import { tube, flame, litmus, C } from '../../../../lib/figures-lab.mjs';

export default {
  slug: 'group-5-cations',
  number: '1.5',
  title: 'Group V cations: Mg²⁺, K⁺, Na⁺, NH₄⁺',
  pages: [5, 5],
  intro: { html: 'Group V cations are magnesium, potassium, sodium and ammonium. Most are soluble in water and have <b>no single common group test</b>, so each is identified by its own confirmatory test; the <b>flame test</b> is especially useful for Na⁺ and K⁺.', page: 'five:2-3' },
  quick: [
    {
      type: 'figureGrid',
      id: 'results',
      title: 'Confirmatory results',
      page: 'five:6-9',
      cols: 3,
      items: [
        { svg: tube(null, C.white), label: 'Mg²⁺ + 6 M NaOH', value: 'White gelatinous precipitate' },
        { svg: tube(null, C.deepBlue), label: 'Mg²⁺ + NaOH + 0.5% magneson I', value: 'Dark blue precipitate' },
        { svg: flame(C.lilac), label: 'K⁺ flame', value: 'Lilac flame' },
        { svg: flame(C.yellowOrange), label: 'Na⁺ flame', value: 'Yellow-orange flame' },
        { svg: tube(null, C.orangeBrown), label: 'NH₄⁺ + Nessler’s reagent', value: 'Orange-brown precipitate' },
        { svg: litmus(C.blue), label: 'NH₄⁺ + 6 M NaOH, gently heated', value: 'Moist red litmus turns blue; pungent ammonia odour' }
      ],
      caption: 'Simplified drawings.'
    },
    {
      type: 'flow',
      id: 'flame-steps',
      title: 'Flame test (potassium and sodium)',
      page: 'five:7-8',
      steps: [
        { title: 'Clean', text: 'Dip the wire loop in HCl solution and hold it at the edge of the blue Bunsen flame.' },
        { title: 'Load', text: 'Dip the loop in the sample solution.' },
        { title: 'Observe', text: 'Hold it at the edge of the blue flame and note the colour: lilac for K⁺, yellow-orange for Na⁺.' }
      ]
    },
    {
      type: 'flow',
      id: 'ammonia-steps',
      title: 'Ammonia test',
      page: 'five:9',
      steps: [
        { title: 'Base', text: '5 mL ammonium sample + 1 mL 6 M NaOH; stir.' },
        { title: 'Litmus', text: 'Moisten red litmus on a watch glass; place the watch glass on the beaker, litmus facing down.' },
        { title: 'Heat', text: 'Gently heat to the boiling point. Do not boil.' },
        { title: 'Result', text: 'Red litmus turns blue, with a pungent ammonia odour.' }
      ]
    },
    {
      type: 'table',
      id: 'guide',
      title: 'Guide questions',
      page: 'five:10-11',
      columns: [{ label: 'Question' }, { label: 'Answer', recall: true }],
      rows: [
        ['Chemical name of magneson I', '4-(4-Nitrophenylazo)resorcinol'],
        ['Reagent that precipitates sodium', 'Zinc uranyl acetate (yellow precipitate)'],
        ['Reagent that precipitates potassium', 'Sodium hexanitrocobaltate (yellow precipitate)'],
        ['Chemical name of Nessler’s reagent', 'Potassium tetraiodomercurate(II)'],
        ['Potassium under cobalt glass', 'Violet/lilac remains visible']
      ]
    },
    {
      type: 'booknote',
      html: 'The cobalt-glass table leaves sodium unanswered: its cell repeats the header “Under cobalt glass”. The report also spells the potassium reagent “Sodium hexanitrocolbatate (II)”.',
      page: 'five:10-11'
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'NH₄⁺ is a Group V cation because it <b>stays soluble</b> during the precipitation tests for the earlier groups.', page: 'five:4' },
        { html: 'Heat the ammonium solution <b>gently, to the boiling point, but do not boil</b>; use the wafting technique to smell ammonia.', page: 'five:9' }
      ]
    }
  ],
  full: [
    {
      id: 'background',
      title: 'Background and reasons',
      page: 5,
      groups: [
        ['The group', [['Mg²⁺, K⁺, Na⁺, NH₄⁺; mostly soluble; identified by specific tests such as flame tests. Mg²⁺ can form a white precipitate, K⁺ is identified by flame, Na⁺ gives a yellow flame, NH₄⁺ releases ammonia gas with a strong base.', 'five:2']]],
        ['Reasons', [['No single common group test: the ions stay soluble during the earlier group separations and form no common precipitate, so each gets its own confirmatory test; the flame test is especially useful for Na⁺ and K⁺.', 'five:3'], ['NH₄⁺ is in Group V because it stays soluble in the earlier precipitation tests; it is identified separately, e.g. by its reaction with a strong base releasing ammonia.', 'five:4']]]
      ]
    },
    {
      id: 'results-notes',
      title: 'Results',
      page: 5,
      groups: [
        ['Magnesium', [['0.5 mL sample + 5 drops 6 M NaOH: white gelatinous precipitate. Add 0.5% magneson I: dark blue precipitate.', 'five:6']]],
        ['Potassium and sodium', [['Wire loop dipped in HCl, then the sample, held at the edge of the blue flame: potassium lilac.', 'five:7'], ['Sodium: yellow-orange flame.', 'five:8']]],
        ['Ammonium', [['0.5 mL sample + 5 drops Nessler’s reagent: orange-brown precipitate. 5 mL sample + 1 mL 6 M NaOH, gently heated with moist red litmus on a watch glass: litmus turns blue; pungent ammonia odour.', 'five:9']]]
      ]
    },
    {
      id: 'guide-notes',
      title: 'Guide questions and conclusion',
      page: 5,
      groups: [
        ['Answers', [['Magneson I = 4-(4-nitrophenylazo)resorcinol. Zinc uranyl acetate gives a yellow precipitate with sodium; sodium hexanitrocobaltate gives a yellow precipitate with potassium.', 'five:10'], ['Nessler’s reagent = potassium tetraiodomercurate(II). Under cobalt glass, potassium’s violet/lilac remains visible; the sodium cell is blank.', 'five:11']]],
        ['Conclusion', [['Results were generally consistent with theory. Recommendations: PPE, lab rules, clean glassware, clean the wire before each flame test, waft to detect ammonia, record colours at once.', 'five:12-13']]]
      ]
    }
  ],
  summary: [
    'Group V = Mg²⁺, K⁺, Na⁺, NH₄⁺: no common group test; each ion is tested on its own.',
    'Mg²⁺: white gelatinous with NaOH; dark blue with magneson I (4-(4-nitrophenylazo)resorcinol).',
    'Flames: K⁺ lilac, Na⁺ yellow-orange. NH₄⁺: orange-brown with Nessler’s; NaOH + gentle heat turns red litmus blue.'
  ],
  rapid: [
    ['Why Group V has no group test', 'The ions stay soluble in earlier separations and form no common precipitate', 'five:3'],
    ['Magneson I chemical name', '4-(4-Nitrophenylazo)resorcinol', 'five:10'],
    ['Potassium flame colour', 'Lilac', 'five:7'],
    ['Sodium flame colour', 'Yellow-orange', 'five:8'],
    ['Nessler’s reagent chemical name', 'Potassium tetraiodomercurate(II)', 'five:11']
  ],
  questions: [
    ['lab1-g5-why', 'r', 'five:3', 'Group V cations have no single common group test because they:', ['Stay soluble during earlier separations and form no common precipitate', 'Stated in the reasons (Ex. 5 p. 3).'], ['All form white chlorides', 'Insoluble chlorides are Group I (Ex. 1 p. 13).'], ['All form black sulfides', 'Sulfides are Group II (Ex. 2 p. 12).'], ['Are too toxic to test', 'The reason given is their solubility (Ex. 5 p. 3).']],
    ['lab1-g5-nh4', 'r', 'five:4', 'Ammonium is placed in Group V because it:', ['Remains soluble during the precipitation tests for the earlier groups', 'Stated in the reasons (Ex. 5 p. 4).'], ['Gives a lilac flame', 'Lilac is potassium (Ex. 5 p. 7).'], ['Precipitates with HCl', 'HCl precipitates Group I (Ex. 1 p. 6).'], ['Forms a carbonate with ammonium carbonate', 'That is Group IV (Ex. 4 p. 3).']],
    ['lab1-g5-mg', 'r', 'five:6', 'Magnesium with 6 M NaOH and 0.5% magneson I gives:', ['A dark blue precipitate', 'Stated in the magnesium results (Ex. 5 p. 6).'], ['An orange-brown precipitate', 'That is ammonium with Nessler’s reagent (Ex. 5 p. 9).'], ['A lilac flame', 'That is potassium (Ex. 5 p. 7).'], ['A blood-red solution', 'That is Fe³⁺ with thiocyanate (Ex. 3 p. 5).']],
    ['lab1-g5-magneson', 'r', 'five:10', 'The chemical name of magneson I is:', ['4-(4-Nitrophenylazo)resorcinol', 'Stated in the guide answer (Ex. 5 p. 10).'], ['Potassium tetraiodomercurate(II)', 'That is Nessler’s reagent (Ex. 5 p. 11).'], ['Dimethylglyoxime', 'That confirms nickel (Ex. 3 p. 14).'], ['Eriochrome Black T', 'That is the zinc indicator (Ex. 3 p. 14).']],
    ['lab1-g5-k', 'r', 'five:7', 'Potassium gives a flame that is:', ['Lilac', 'Stated in the potassium results (Ex. 5 p. 7).'], ['Yellow-orange', 'Yellow-orange is sodium (Ex. 5 p. 8).'], ['Carmine red', 'Carmine red is strontium (Ex. 4 p. 15).'], ['Yellow-green', 'Yellow-green is barium (Ex. 4 p. 10).']],
    ['lab1-g5-na', 'r', 'five:8', 'Sodium gives a flame that is:', ['Yellow-orange', 'Stated in the sodium results (Ex. 5 p. 8).'], ['Lilac', 'Lilac is potassium (Ex. 5 p. 7).'], ['Carmine red', 'Carmine red is strontium (Ex. 4 p. 15).'], ['Green', 'A green flame is boric acid with methanol (Ex. 10 p. 10).']],
    ['lab1-g5-nessler', 'r', 'five:9', 'Ammonium with Nessler’s reagent gives:', ['An orange-brown precipitate', 'Stated in the ammonium results (Ex. 5 p. 9).'], ['A dark blue precipitate', 'That is magnesium with magneson I (Ex. 5 p. 6).'], ['A white gelatinous precipitate', 'That is magnesium with NaOH (Ex. 5 p. 6).'], ['No change', 'The result is an orange-brown precipitate (Ex. 5 p. 9).']],
    ['lab1-g5-litmus', 'r', 'five:9', 'In the ammonia test, the ammonium sample with 6 M NaOH is gently heated and the moist red litmus:', ['Turns blue, with a pungent ammonia odour', 'Stated in the ammonium results (Ex. 5 p. 9).'], ['Stays red', 'The litmus turns blue (Ex. 5 p. 9).'], ['Turns white', 'The litmus turns blue (Ex. 5 p. 9).'], ['Turns black', 'The litmus turns blue (Ex. 5 p. 9).']],
    ['lab1-g5-zua', 'r', 'five:10', 'Which reagent forms a yellow precipitate with sodium?', ['Zinc uranyl acetate', 'Stated in the guide answer (Ex. 5 p. 10).'], ['Nessler’s reagent', 'Nessler’s reagent detects ammonium (Ex. 5 p. 9).'], ['Magneson I', 'Magneson I detects magnesium (Ex. 5 p. 6).'], ['Ammonium carbonate', 'That is the Group IV reagent (Ex. 4 p. 3).']]
  ]
};
