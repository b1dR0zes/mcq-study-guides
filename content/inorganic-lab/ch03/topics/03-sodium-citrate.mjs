/* 3.3 Sodium citrate. Source: Exercise 12 post-lab report, pages 2 (background), 3 (reasons), 5–9 (results),
 * 10 (guide questions 2–4; there is no question 1), 11 (conclusion). The report gives no amounts or yield. */
import { tube, flame, C } from '../../../../lib/figures-lab.mjs';

export default {
  slug: 'sodium-citrate',
  number: '3.3',
  title: 'Sodium citrate',
  pages: [12, 12],
  intro: { html: 'Sodium citrate (most commonly trisodium citrate, Na₃C₆H₅O₇) is made by <b>neutralizing citric acid</b>, a weak triprotic acid, with a sodium base, then concentrating, crystallizing and drying. This lab used <b>sodium hydroxide</b>.', page: 'twelve:2' },
  quick: [
    {
      type: 'figureGrid',
      id: 'tests',
      title: 'Identity tests with calcium chloride TS',
      page: 'twelve:6-9',
      cols: 4,
      items: [
        { svg: tube(null, null), label: 'Cold: 1 mL + 10 drops CaCl₂ TS', value: 'Clear solution' },
        { svg: tube(null, C.white), label: 'Hot bath: 1 mL + 10 drops CaCl₂ TS', value: 'White precipitate, Ca₃(C₆H₅O₇)₂' },
        { svg: tube(null, C.white), label: 'Hot-bath tube 1 + 5 drops 6 M HCl', value: 'White precipitate (as reported)' },
        { svg: tube(null, C.white), label: 'Hot-bath tube 2 + 5 drops 6 M NaOH', value: 'White precipitate remains insoluble' }
      ],
      caption: 'Simplified tubes.'
    },
    {
      type: 'figureGrid',
      id: 'flame',
      title: 'Flame test (not performed)',
      page: 'twelve:5',
      cols: 1,
      items: [{ svg: flame(C.goldYellow), label: 'Sodium citrate on the wire loop', value: 'Bright golden-yellow flame (theoretical)' }]
    },
    {
      type: 'table',
      id: 'reasons',
      title: 'Reasons for the important steps',
      page: 'twelve:3',
      columns: [{ label: 'Step' }, { label: 'Reason', recall: true }],
      rows: [
        ['Dissolving reactants in water', 'A uniform medium so the acid and base meet evenly'],
        ['Adding the base slowly', 'Controls rapid CO₂ evolution and foaming, preventing boil-over'],
        ['Waiting until bubbling stops', 'Shows the acid-base reaction has finished'],
        ['Heating, evaporating', 'Concentrates the solution toward supersaturation'],
        ['Cooling, crystallizing', 'Forms solid sodium citrate crystals (often the dihydrate)'],
        ['Filtering and drying', 'Separates the crystals and removes moisture'],
        ['Airtight container', 'Protects from moisture and contamination']
      ]
    },
    {
      type: 'table',
      id: 'guide',
      title: 'Guide questions',
      page: 'twelve:10',
      columns: [{ label: 'Question' }, { label: 'Answer', recall: true }],
      rows: [
        ['Synonyms', 'Trisodium citrate; citric acid trisodium salt; sodium citrate tribasic; trisodium 2-hydroxypropane-1,2,3-tricarboxylate'],
        ['Uses', 'Systemic alkalizer (corrects metabolic acidosis); anticoagulant; component of oral rehydration salts (ORS)']
      ]
    },
    {
      type: 'booknote',
      html: 'The method used sodium hydroxide, which gives no gas (page 2), yet the reasons slide speaks of CO₂ effervescence (page 3) and the balanced equation uses NaHCO₃: C₆H₈O₇ + 3NaHCO₃ → Na₃C₆H₅O₇ + 3CO₂ + 3H₂O (page 10). The HCl step reports a white precipitate although its equation dissolves calcium citrate (page 8).',
      page: 'twelve:10'
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Calcium chloride TS gives <b>no precipitate cold</b> but a <b>white precipitate when hot</b>.', page: 'twelve:6-7' },
        { html: 'The flame test was <b>not performed</b>; the report gives no yield.', page: 'twelve:5' }
      ]
    }
  ],
  full: [
    {
      id: 'notes',
      title: 'Background, results and guide questions',
      page: 12,
      groups: [
        ['Background', [['Citric acid neutralized with a sodium base (bicarbonate, carbonate or hydroxide); this lab used NaOH: no gas, high purity, notable heat, higher cost.', 'twelve:2'], ['White crystalline powder or colourless crystals; water-soluble; alkalinizing and anticoagulant; anhydrous or a hydrate (commonly the dihydrate). Used for mild acidosis, diuresis, and preventing coagulation in blood collection.', 'twelve:2']]],
        ['Reasons', [['Dissolve evenly; add base slowly; wait for bubbling to stop; evaporate; cool to crystallize; filter and dry; store airtight.', 'twelve:3']]],
        ['Results', [['Flame (not performed): bright golden-yellow.', 'twelve:5'], ['Cold bath + CaCl₂ TS: clear solution.', 'twelve:6'], ['Hot bath + CaCl₂ TS: white precipitate, Ca₃(C₆H₅O₇)₂.', 'twelve:7'], ['Tube 1 + 6 M HCl: white precipitate reported.', 'twelve:8'], ['Tube 2 + 6 M NaOH: white precipitate remains insoluble.', 'twelve:9']]],
        ['Guide answers and conclusion', [['Synonyms: trisodium citrate and others. Uses: systemic alkalizer, anticoagulant, ORS component.', 'twelve:10'], ['Cold bath clear, hot bath white precipitate, HCl white precipitate, NaOH precipitate insoluble; flame not performed.', 'twelve:11']]]
      ]
    }
  ],
  summary: [
    'Sodium citrate: citric acid neutralized with NaOH, then concentrated, crystallized and dried.',
    'CaCl₂ TS: clear when cold, white calcium citrate precipitate when hot; NaOH leaves it insoluble.',
    'Uses: systemic alkalizer, anticoagulant, ORS component. Synonym: trisodium citrate.'
  ],
  rapid: [
    ['Base used for sodium citrate in this lab', 'Sodium hydroxide', 'twelve:2'],
    ['Sodium citrate + CaCl₂ TS, cold', 'Clear solution', 'twelve:6'],
    ['Sodium citrate + CaCl₂ TS, hot', 'White precipitate', 'twelve:7'],
    ['Therapeutic uses of sodium citrate', 'Systemic alkalizer, anticoagulant, ORS component', 'twelve:10']
  ],
  questions: [
    ['lab3-sc-base', 'r', 'twelve:2', 'In this experiment, citric acid was neutralized with:', ['Sodium hydroxide', 'Stated in the background (Ex. 12 p. 2).'], ['Sodium borate', 'Sodium borate is for boric acid (Ex. 10 p. 8).'], ['Glacial acetic acid', 'That is for sodium acetate (Ex. 11 slide 3).'], ['Calcium chloride', 'CaCl₂ TS is used in the identity tests (Ex. 12 p. 6).']],
    ['lab3-sc-cold', 'r', 'twelve:6', 'Sodium citrate solution with calcium chloride TS in a cold bath gives:', ['A clear solution', 'Stated in the cold bath result (Ex. 12 p. 6).'], ['A white precipitate', 'The white precipitate forms in the hot bath (Ex. 12 p. 7).'], ['A green flame', 'That is boric acid (Ex. 10 p. 10).'], ['A reddish-brown solution', 'That is sodium acetate with FeCl₃ (Ex. 11 slide 7).']],
    ['lab3-sc-hot', 'r', 'twelve:7', 'Sodium citrate solution with calcium chloride TS in a hot bath gives:', ['A white precipitate', 'Stated in the hot bath result (Ex. 12 p. 7).'], ['A clear solution', 'Clear is the cold bath (Ex. 12 p. 6).'], ['A yellow precipitate', 'The result is white (Ex. 12 p. 7).'], ['A blood-red solution', 'The result is white (Ex. 12 p. 7).']],
    ['lab3-sc-slow', 'r', 'twelve:3', 'Per the reasons slide, storing sodium citrate in an airtight container:', ['Protects it from moisture absorption and contamination', 'Stated in the reasons (Ex. 12 p. 3).'], ['Speeds crystallization', 'Cooling promotes crystallization (Ex. 12 p. 3).'], ['Prevents boil-over', 'Slow addition of base does that (Ex. 12 p. 3).'], ['Turns it into the dihydrate', 'The reason given is protection from moisture (Ex. 12 p. 3).']],
    ['lab3-sc-use', 'r', 'twelve:10', 'Which is a therapeutic use of sodium citrate in the report?', ['Anticoagulant', 'Stated in the guide answer (Ex. 12 p. 10).'], ['Phosphate binder', 'That is calcium carbonate (Ex. 14 p. 10).'], ['Mild laxative suppository', 'That is potassium bitartrate (Ex. 13 p. 12).'], ['Eye wash', 'That is boric acid (Ex. 10 p. 16).']],
    ['lab3-sc-syn', 'r', 'twelve:10', 'A synonym of sodium citrate in the report is:', ['Trisodium citrate', 'Stated in the guide answer (Ex. 12 p. 10).'], ['Sodium ethanoate', 'That is sodium acetate (Ex. 11 slide 9).'], ['Magma Magnesiae', 'That is magnesia magma (Ex. 15 p. 15).'], ['Monopotassium tartrate', 'That is potassium bitartrate (Ex. 13 p. 12).']]
  ]
};
