/* 1.4 Group IV cations. Source: Exercise 4 post-lab report, pages 3–4 (background), 5–7 (reasons), 9–15 (results),
 * 16–17 (guide questions; page 17 table is an image), 18 (conclusion, image). */
import { tube, flame, C } from '../../../../lib/figures-lab.mjs';

export default {
  slug: 'group-4-cations',
  number: '1.4',
  title: 'Group IV cations: Ba²⁺, Ca²⁺, Sr²⁺',
  pages: [4, 4],
  intro: { html: 'Group IV cations are barium, calcium and strontium. They usually form colourless, water-soluble salts. The group reagent is <b>ammonium carbonate</b>, (NH₄)₂CO₃; the carbonate precipitates dissolve in acetic acid.', page: 'four:3' },
  quick: [
    {
      type: 'table',
      id: 'tests',
      title: 'Results for each ion',
      page: 'four:9-15',
      columns: [{ label: 'Reagent' }, { label: 'Ba²⁺', recall: true }, { label: 'Ca²⁺', recall: true }, { label: 'Sr²⁺', recall: true }],
      rows: [
        ['6 M (NH₄)₂CO₃', 'White precipitate (BaCO₃)', 'White precipitate (CaCO₃)', 'White precipitate (SrCO₃)'],
        ['1 M K₂CrO₄ + dilute acetic acid', 'Pastel yellow precipitate (BaCrO₄)', 'Yellow solution, no precipitate', 'Yellow precipitate (SrCrO₄)'],
        ['6 M H₂SO₄', 'White precipitate (BaSO₄)', 'White precipitate (CaSO₄)', 'White precipitate (SrSO₄)'],
        ['Flame test', 'Yellow-green (apple-green)', 'See the source note', 'Carmine red']
      ]
    },
    {
      type: 'figureGrid',
      id: 'flames',
      title: 'Flame colours',
      page: 'four:10-15',
      cols: 2,
      items: [
        { svg: flame(C.yellowGreen), label: 'Barium', value: 'Yellow-green (apple-green) flame' },
        { svg: flame(C.carmine), label: 'Strontium', value: 'Carmine red flame' }
      ],
      caption: 'Simplified flames. Calcium is left out because the report gives two different colours (see the source note).'
    },
    {
      type: 'figureGrid',
      id: 'calcium',
      title: 'Calcium-only tests',
      page: 'four:12-13',
      cols: 2,
      items: [
        { svg: tube(null, C.white), label: '1 M K₂C₂O₄ (oxalate)', value: 'White precipitate, CaC₂O₄' },
        { svg: tube(C.purple, null), label: 'Rhodizonic acid, then 6 M NaOH drop by drop', value: 'Brown, turning more purplish with more NaOH' }
      ]
    },
    {
      type: 'table',
      id: 'cobalt',
      title: 'Guide question: flame colours under cobalt glass',
      page: 'four:16',
      columns: [{ label: 'Ion' }, { label: 'Under cobalt glass', recall: true }, { label: 'Reason given' }],
      rows: [
        ['Barium', 'Green/light green', 'Cobalt glass filters out yellow sodium traces'],
        ['Strontium', 'Purple/violet', 'The crimson flame appears purple through cobalt glass'],
        ['Calcium', 'Light green/greenish gray', 'Cobalt glass masks the orange-red flame']
      ]
    },
    {
      type: 'table',
      id: 'uses',
      title: 'Guide question: compounds and uses',
      page: 'four:17',
      columns: [{ label: 'Compound' }, { label: 'Therapeutic/pharmaceutical use', recall: true }],
      rows: [
        ['Barium sulfate', 'Radiopaque contrast medium for X-ray imaging of the gastrointestinal tract'],
        ['Barium hydroxide', 'Absorbent for CO₂ in closed-circuit breathing'],
        ['Calcium carbonate', 'Antacid for gastric acidity and dietary supplement'],
        ['Calcium chloride', 'Electrolyte replenisher for acute hypocalcemia and cardiac resuscitation'],
        ['Strontium ranelate', 'Treatment for severe postmenopausal osteoporosis'],
        ['Strontium chloride', 'Desensitizing toothpaste for sensitive teeth']
      ]
    },
    {
      type: 'booknote',
      html: 'Calcium’s flame is recorded as “carmine red” in the results (page 13) but “brick-red” in the conclusion (page 18). The calcium and strontium flame steps also say “dip the wire loop into the barium solution”, copied from the barium slide.',
      page: 'four:13'
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'With chromate in acetic acid, <b>calcium gives no precipitate</b>; barium and strontium give yellow ones.', page: 'four:11' },
        { html: 'The most soluble Group IV hydroxide is <b>barium hydroxide</b>.', page: 'four:16' }
      ]
    }
  ],
  full: [
    {
      id: 'background',
      title: 'Background and reasons',
      page: 4,
      groups: [
        ['The group', [['Ba²⁺, Ca²⁺, Sr²⁺; colourless, water-soluble salts; group reagent ammonium carbonate; the carbonates dissolve in acetic acid.', 'four:3'], ['Each forms a white carbonate: BaCO₃, CaCO₃, SrCO₃.', 'four:4']]],
        ['Reasons', [['6 M (NH₄)₂CO₃ precipitates the group as insoluble carbonates, separating them from ions that stay dissolved. Distilled water or heating tests the solubility of the carbonates.', 'four:5'], ['1 M K₂CrO₄: the chromates differ in solubility and look; Ba²⁺ gives yellow BaCrO₄. Acetic acid tests the chromate’s solubility: the acid shifts the chromate equilibrium.', 'four:6'], ['6 M H₂SO₄ forms sulfates of differing solubility. Flame test: heat excites electrons, which give off light of a characteristic colour as they return to lower levels.', 'four:7']]]
      ]
    },
    {
      id: 'results',
      title: 'Results',
      page: 4,
      groups: [
        ['Barium', [['(NH₄)₂CO₃: white BaCO₃, dissolving in dilute acetic acid. K₂CrO₄ + acetic acid: pastel yellow BaCrO₄ (slightly turned green).', 'four:9'], ['H₂SO₄: white BaSO₄. Flame (loop dipped in HCl first): yellow-green (apple-green).', 'four:10']]],
        ['Calcium', [['(NH₄)₂CO₃: white CaCO₃ (cloudy with water). K₂CrO₄ + acetic acid: yellow solution, no precipitate.', 'four:11'], ['H₂SO₄: white CaSO₄. 1 M potassium oxalate: white CaC₂O₄.', 'four:12'], ['Rhodizonic acid then NaOH: brown, more purplish with more NaOH. Flame: recorded as carmine red.', 'four:13']]],
        ['Strontium', [['(NH₄)₂CO₃: white SrCO₃. K₂CrO₄ + acetic acid: yellow SrCrO₄ precipitate.', 'four:14'], ['H₂SO₄: white SrSO₄. Flame: carmine red.', 'four:15']]],
        ['Guide questions and conclusion', [['Cobalt glass: Ba green/light green, Sr purple/violet, Ca light green/greenish gray. Most soluble hydroxide: barium hydroxide.', 'four:16'], ['Compounds and uses: BaSO₄, Ba(OH)₂, CaCO₃, CaCl₂, strontium ranelate, SrCl₂.', 'four:17'], ['Conclusion: all three identified; discrepancies such as calcium chromate in acid show pH dependence. Recommendations include standardizing flame-colour observation and clean glassware and loops.', 'four:18']]]
      ]
    }
  ],
  summary: [
    'Group IV = Ba²⁺, Ca²⁺, Sr²⁺; group reagent (NH₄)₂CO₃ gives white carbonates that dissolve in acetic acid.',
    'K₂CrO₄ in acetic acid: yellow precipitate for Ba and Sr, none for Ca. H₂SO₄: white sulfates for all three.',
    'Flames: barium yellow-green (apple-green), strontium carmine red. Calcium: oxalate gives white CaC₂O₄.',
    'Most soluble hydroxide: Ba(OH)₂. BaSO₄ is a radiopaque GI contrast medium.'
  ],
  rapid: [
    ['Group IV group reagent', 'Ammonium carbonate, (NH₄)₂CO₃', 'four:3'],
    ['Barium flame colour', 'Yellow-green (apple-green)', 'four:10'],
    ['Strontium flame colour', 'Carmine red', 'four:15'],
    ['Most soluble Group IV hydroxide', 'Barium hydroxide', 'four:16'],
    ['Use of barium sulfate', 'Radiopaque contrast medium for GI X-ray imaging', 'four:17']
  ],
  questions: [
    ['lab1-g4-reagent', 'r', 'four:3', 'The group reagent for Group IV cations is:', ['Ammonium carbonate', 'Stated in the background (Ex. 4 p. 3).'], ['Hydrochloric acid', 'HCl precipitates Group I (Ex. 1 p. 6).'], ['Sodium hydroxide', 'NaOH is used for Group III (Ex. 3 p. 2).'], ['Thioacetamide', 'Thioacetamide is used for Group II (Ex. 2 p. 4).']],
    ['lab1-g4-acetic', 'r', 'four:3', 'The carbonate precipitates of Group IV cations dissolve in:', ['Acetic acid', 'Stated in the background (Ex. 4 p. 3).'], ['Ammonia', 'The background names acetic acid (Ex. 4 p. 3).'], ['Cold water', 'The background names acetic acid (Ex. 4 p. 3).'], ['Ammonium polysulphide', 'That divides the Group II sub-groups (Ex. 2 p. 2).']],
    ['lab1-g4-ca-cro4', 'r', 'four:11', 'Calcium with 1 M K₂CrO₄ and dilute acetic acid gives:', ['A yellow solution with no precipitate', 'Stated in the calcium results (Ex. 4 p. 11).'], ['A pastel yellow precipitate', 'That is barium (Ex. 4 p. 9).'], ['A white precipitate', 'The result is a yellow solution, no precipitate (Ex. 4 p. 11).'], ['A blood-red solution', 'Blood red is Fe³⁺ with thiocyanate (Ex. 3 p. 5).']],
    ['lab1-g4-ba-flame', 'r', 'four:10', 'Barium gives a flame that is:', ['Yellow-green (apple-green)', 'Stated in the barium results (Ex. 4 p. 10).'], ['Carmine red', 'Carmine red is strontium (Ex. 4 p. 15).'], ['Lilac', 'Lilac is potassium (Ex. 5 p. 7).'], ['Yellow-orange', 'Yellow-orange is sodium (Ex. 5 p. 8).']],
    ['lab1-g4-sr-flame', 'r', 'four:15', 'Strontium gives a flame that is:', ['Carmine red', 'Stated in the strontium results (Ex. 4 p. 15).'], ['Yellow-green', 'Yellow-green is barium (Ex. 4 p. 10).'], ['Green', 'A green flame is boric acid with methanol (Ex. 10 p. 10).'], ['Lilac', 'Lilac is potassium (Ex. 5 p. 7).']],
    ['lab1-g4-oxalate', 'r', 'four:12', 'Calcium with 1 M potassium oxalate gives:', ['A white precipitate of CaC₂O₄', 'Stated in the calcium results (Ex. 4 p. 12).'], ['A yellow precipitate', 'The result is white CaC₂O₄ (Ex. 4 p. 12).'], ['A deep blue solution', 'Deep blue is copper with NH₃ (Ex. 2 p. 9).'], ['No change', 'The result is white CaC₂O₄ (Ex. 4 p. 12).']],
    ['lab1-g4-cobalt', 'r', 'four:16', 'Through cobalt glass, the strontium flame appears:', ['Purple/violet', 'Stated in the guide answer (Ex. 4 p. 16).'], ['Green/light green', 'That is barium (Ex. 4 p. 16).'], ['Light green/greenish gray', 'That is calcium (Ex. 4 p. 16).'], ['Yellow', 'The answer gives purple/violet (Ex. 4 p. 16).']],
    ['lab1-g4-hydroxide', 'r', 'four:16', 'Which Group IV hydroxide is the most soluble?', ['Barium hydroxide', 'Stated in the guide answer (Ex. 4 p. 16).'], ['Calcium hydroxide', 'The answer gives barium hydroxide (Ex. 4 p. 16).'], ['Strontium hydroxide', 'The answer gives barium hydroxide (Ex. 4 p. 16).'], ['Magnesium hydroxide', 'Magnesium is Group V (Ex. 5 p. 2).']],
    ['lab1-g4-baso4', 'r', 'four:17', 'In the report’s table, barium sulfate is used as:', ['A radiopaque contrast medium for X-ray imaging of the GI tract', 'Stated in the table (Ex. 4 p. 17).'], ['An absorbent for CO₂ in closed-circuit breathing', 'That is barium hydroxide (Ex. 4 p. 17).'], ['Desensitizing toothpaste', 'That is strontium chloride (Ex. 4 p. 17).'], ['Treatment for postmenopausal osteoporosis', 'That is strontium ranelate (Ex. 4 p. 17).']]
  ]
};
