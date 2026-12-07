/* 1.3 Group III cations. Source: Exercise 3 post-lab report, pages 2 (background), 4–11 (theoretical results and equations),
 * 12 (reasons for deviation), 13 (reasons for steps), 14 (guide questions). */
import { tube, C } from '../../../../lib/figures-lab.mjs';

export default {
  slug: 'group-3-cations',
  number: '1.3',
  title: 'Group III cations: the hydroxide group',
  pages: [3, 3],
  intro: { html: 'Group III cations, the <b>insoluble hydroxides</b> (or precipitated sulfides in basic solution), are Fe³⁺, Fe²⁺, Al³⁺, Cr³⁺, Co²⁺, Ni²⁺, Mn²⁺ and Zn²⁺. They are identified by the insoluble precipitates they form with <b>sodium hydroxide</b>.', page: 'three:2' },
  quick: [
    {
      type: 'figureGrid',
      id: 'naoh',
      title: 'Each ion with 6 M NaOH',
      page: 'three:4-11',
      cols: 4,
      items: [
        { svg: tube(null, C.green), label: 'Fe²⁺', value: 'Green precipitate' },
        { svg: tube(null, C.reddishBrown), label: 'Fe³⁺', value: 'Reddish-brown precipitate' },
        { svg: tube(null, C.white), label: 'Al³⁺', value: 'White gelatinous precipitate' },
        { svg: tube(null, C.greyGreen), label: 'Cr³⁺', value: 'Gray-green precipitate' },
        { svg: tube(null, C.blue), label: 'Co²⁺', value: 'Blue precipitate' },
        { svg: tube(null, C.green), label: 'Ni²⁺', value: 'Green precipitate' },
        { svg: tube(null, C.white), label: 'Mn²⁺', value: 'Pale/white precipitate' },
        { svg: tube(null, C.white), label: 'Zn²⁺', value: 'White precipitate' }
      ],
      caption: 'Simplified tubes, from the theoretical results.'
    },
    {
      type: 'table',
      id: 'excess',
      title: 'Excess NaOH and the confirmatory tests',
      page: 'three:4-11',
      columns: [{ label: 'Ion' }, { label: 'Excess NaOH', recall: true }, { label: 'Confirmatory result', recall: true }],
      rows: [
        ['Fe²⁺', '—', 'K₃[Fe(CN)₆]: blue precipitate (Turnbull’s blue); NH₄SCN: no significant change'],
        ['Fe³⁺', '—', 'NH₄SCN: blood-red solution, [FeSCN]²⁺'],
        ['Al³⁺', 'Dissolves (aluminate, [Al(OH)₄]⁻)', 'Aluminum dye: red precipitate'],
        ['Cr³⁺', 'Dissolves ([Cr(OH)₆]³⁻)', '—'],
        ['Co²⁺', 'Pink precipitate', '6 M KNO₂: yellow precipitate, K₃[Co(NO₂)₆]'],
        ['Ni²⁺', 'Green precipitate remains', 'Dimethylglyoxime: red/pinkish precipitate; KNO₂: no significant change'],
        ['Mn²⁺', 'Precipitate remains', '—'],
        ['Zn²⁺', 'Dissolves ([Zn(OH)₄]²⁻)', '—']
      ]
    },
    {
      type: 'figureGrid',
      id: 'iron',
      title: 'Telling the two irons apart',
      page: 'three:4-5',
      cols: 3,
      items: [
        { svg: tube(C.bloodRed, null), label: 'Fe³⁺ + NH₄SCN', value: 'Blood-red solution, [FeSCN]²⁺' },
        { svg: tube(null, null), label: 'Fe²⁺ + NH₄SCN', value: 'No significant change' },
        { svg: tube(null, C.blue), label: 'Fe²⁺ + K₃[Fe(CN)₆]', value: 'Blue precipitate, Turnbull’s blue' }
      ]
    },
    {
      type: 'table',
      id: 'reasons',
      title: 'Reasons for the important steps',
      page: 'three:13',
      columns: [{ label: 'Step' }, { label: 'Reason', recall: true }],
      rows: [
        ['Adding NaOH', 'Forms a hydroxide precipitate that helps identify the metal ion'],
        ['Adding excess NaOH', 'Tests whether the precipitate dissolves, distinguishing amphoteric ions'],
        ['K₄[Fe(CN)₆] / K₃[Fe(CN)₆]', 'Produce a characteristic coloured precipitate confirming iron ions'],
        ['NH₄SCN', 'Confirms Fe³⁺ by its blood-red colour'],
        ['Dimethylglyoxime', 'Specifically confirms Ni²⁺ by a red precipitate'],
        ['KNO₂', 'Helps confirm Co²⁺'],
        ['Heating the precipitates', 'Changes in the precipitate give more evidence of the metal ion']
      ]
    },
    {
      type: 'hook',
      items: ['Dissolve in excess NaOH: “<b>A</b>l, <b>Cr</b>, <b>Zn</b> = <b>A C</b>razy <b>Z</b>ebra runs off.” The rest (Co turns pink, Ni and Mn) stay.']
    },
    {
      type: 'booknote',
      html: 'The Fe³⁺ table lists K₄[Fe(CN)₆] as “blue precipitate” and K₃[Fe(CN)₆] as “blue precipitate (Prussian blue)”. The equation on the same slide and the guide answer (page 14) form Prussian blue from Fe³⁺ with [Fe(CN)₆]⁴⁻ (ferrocyanide), and Turnbull’s blue from Fe²⁺ with [Fe(CN)₆]³⁻.',
      page: 'three:5'
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Cobalt gives a <b>blue</b> precipitate that turns <b>pink</b> in excess NaOH; nickel’s green precipitate <b>stays</b>.', page: 'three:8-9' },
        { html: 'The specific zinc test is the <b>potassium ferrocyanide</b> test, K₄[Fe(CN)₆]; the metallochromic indicator for zinc is <b>Eriochrome Black T</b>.', page: 'three:14' }
      ]
    }
  ],
  full: [
    {
      id: 'background',
      title: 'Background and deviations',
      page: 3,
      groups: [
        ['The group', [['Insoluble hydroxides (or precipitated sulfides in basic solution): Fe³⁺, Fe²⁺, Al³⁺, Cr³⁺, Co²⁺, Ni²⁺, Mn²⁺, Zn²⁺; identified by insoluble precipitates with NaOH.', 'three:2']]],
        ['Reasons for deviation', [['Inaccurate reagent volume or concentration; contamination; incomplete mixing; temperature or time differences; oxidation by air; subjective colour observation.', 'three:12']]]
      ]
    },
    {
      id: 'results',
      title: 'Theoretical results and equations',
      page: 3,
      groups: [
        ['Iron', [['Fe²⁺: green Fe(OH)₂; K₄[Fe(CN)₆] pale blue; K₃[Fe(CN)₆] blue (Turnbull’s blue, Fe₄[Fe(CN)₆]₃); NH₄SCN no reaction.', 'three:4'], ['Fe³⁺: reddish-brown Fe(OH)₃; ferrocyanide blue Fe₄[Fe(CN)₆]₃; NH₄SCN blood-red [FeSCN]²⁺.', 'three:5']]],
        ['Aluminum and chromium', [['Al³⁺: white gelatinous Al(OH)₃; dissolves in excess as [Al(OH)₄]⁻; aluminate stays in solution; aluminum dye gives a red precipitate.', 'three:6'], ['Cr³⁺: gray-green Cr(OH)₃; dissolves in excess as [Cr(OH)₆]³⁻.', 'three:7']]],
        ['Cobalt and nickel', [['Co²⁺: blue, then pink in excess; 6 M KNO₂ gives yellow K₃[Co(NO₂)₆].', 'three:8'], ['Ni²⁺: green Ni(OH)₂, remains in excess; dimethylglyoxime gives red/pinkish Ni(C₄H₈N₂O₂)₂; KNO₂ no change.', 'three:9']]],
        ['Manganese and zinc', [['Mn²⁺: pale/white Mn(OH)₂, remains in excess.', 'three:10'], ['Zn²⁺: white Zn(OH)₂, dissolves in excess as [Zn(OH)₄]²⁻.', 'three:11']]]
      ]
    },
    {
      id: 'guide',
      title: 'Guide questions',
      page: 3,
      groups: [
        ['Answers', [['Prussian blue: Fe³⁺ with [Fe(CN)₆]⁴⁻. Turnbull’s blue: Fe²⁺ with [Fe(CN)₆]³⁻.', 'three:14'], ['Cobalt hydroxide changes colour as it ages or is heated: on standing it changes hydrated form; on heating Co(OH)₂ → CoO + H₂O.', 'three:14'], ['Zinc: Eriochrome Black T (EBT) is the metallochromic indicator; the potassium ferrocyanide test, K₄[Fe(CN)₆], is the specific test.', 'three:14'], ['Dimethylglyoxime is C₄H₈N₂O₂, the specific confirmatory reagent for Ni²⁺ (red/pink precipitate).', 'three:14']]]
      ]
    }
  ],
  summary: [
    'Group III = insoluble hydroxides; group reagent NaOH.',
    'NaOH colours: Fe²⁺ green, Fe³⁺ reddish-brown, Al³⁺ white gelatinous, Cr³⁺ gray-green, Co²⁺ blue, Ni²⁺ green, Mn²⁺ pale/white, Zn²⁺ white.',
    'Excess NaOH dissolves Al, Cr and Zn; Co turns pink; Ni and Mn stay.',
    'Fe³⁺ + SCN⁻ = blood red; Ni²⁺ + dimethylglyoxime = red; Co²⁺ + KNO₂ = yellow K₃[Co(NO₂)₆].'
  ],
  rapid: [
    ['Other name of Group III cations', 'The insoluble hydroxides', 'three:2'],
    ['Reagent that gives a blood-red colour with Fe³⁺', 'NH₄SCN (thiocyanate), [FeSCN]²⁺', 'three:5'],
    ['Specific confirmatory reagent for Ni²⁺', 'Dimethylglyoxime, C₄H₈N₂O₂ (red precipitate)', 'three:14'],
    ['Metallochromic indicator for zinc', 'Eriochrome Black T (EBT)', 'three:14'],
    ['Co(OH)₂ on heating', 'CoO + H₂O', 'three:14']
  ],
  questions: [
    ['lab1-g3-name', 'r', 'three:2', 'Group III cations are also called the:', ['Insoluble hydroxides', 'Stated in the background (Ex. 3 p. 2).'], ['Insoluble chlorides', 'That is Group I (Ex. 1 p. 13).'], ['Acid-insoluble sulfide group', 'That is Group II (Ex. 2 p. 12).'], ['Concentrated sulfuric acid group', 'That is Group II anions (Ex. 7 p. 2).']],
    ['lab1-g3-fe3', 'r', 'three:5', 'Fe³⁺ with 6 M NaOH gives a precipitate that is:', ['Reddish-brown', 'Stated in the Fe³⁺ results (Ex. 3 p. 5).'], ['Green', 'Green is Fe²⁺ (Ex. 3 p. 4).'], ['White gelatinous', 'That is aluminum (Ex. 3 p. 6).'], ['Gray-green', 'That is chromium (Ex. 3 p. 7).']],
    ['lab1-g3-scn', 'r', 'three:5', 'Fe³⁺ with 6 M NH₄SCN gives:', ['A blood-red solution', 'Stated in the Fe³⁺ results (Ex. 3 p. 5).'], ['No significant change', 'No change is Fe²⁺ (Ex. 3 p. 4).'], ['A yellow precipitate', 'Yellow K₃[Co(NO₂)₆] is cobalt with KNO₂ (Ex. 3 p. 8).'], ['A white precipitate', 'The result is a blood-red solution (Ex. 3 p. 5).']],
    ['lab1-g3-al', 'r', 'three:6', 'The aluminum precipitate in excess 6 M NaOH:', ['Dissolves', 'Stated in the aluminum results (Ex. 3 p. 6).'], ['Turns pink', 'Pink is cobalt (Ex. 3 p. 8).'], ['Remains green', 'Green that remains is nickel (Ex. 3 p. 9).'], ['Turns black', 'The aluminum precipitate dissolves (Ex. 3 p. 6).']],
    ['lab1-g3-co', 'r', 'three:8', 'Cobalt with 6 M NaOH, then excess NaOH, gives:', ['A blue precipitate, then a pink precipitate', 'Stated in the cobalt results (Ex. 3 p. 8).'], ['A green precipitate that remains', 'That is nickel (Ex. 3 p. 9).'], ['A white precipitate that dissolves', 'That is zinc (Ex. 3 p. 11).'], ['A reddish-brown precipitate', 'That is Fe³⁺ (Ex. 3 p. 5).']],
    ['lab1-g3-dmg', 'r', 'three:14', 'Dimethylglyoxime is the specific confirmatory reagent for:', ['Ni²⁺', 'Stated in the guide answer (Ex. 3 p. 14).'], ['Co²⁺', 'KNO₂ helps confirm Co²⁺ (Ex. 3 p. 13).'], ['Zn²⁺', 'Zinc uses K₄[Fe(CN)₆] (Ex. 3 p. 14).'], ['Fe³⁺', 'NH₄SCN confirms Fe³⁺ (Ex. 3 p. 13).']],
    ['lab1-g3-ebt', 'r', 'three:14', 'Which metallochromic indicator is commonly used for zinc?', ['Eriochrome Black T', 'Stated in the guide answer (Ex. 3 p. 14).'], ['Dimethylglyoxime', 'That confirms Ni²⁺ (Ex. 3 p. 14).'], ['Aluminum dye', 'That gives a red precipitate with aluminum (Ex. 3 p. 6).'], ['Rhodamine', 'Rhodamine reacts with pentavalent antimony (Ex. 2 p. 13).']],
    ['lab1-g3-coheat', 'r', 'three:14', 'On heating, cobalt(II) hydroxide changes to:', ['CoO and water', 'Stated in the guide answer (Ex. 3 p. 14).'], ['K₃[Co(NO₂)₆]', 'That forms with KNO₂ (Ex. 3 p. 8).'], ['Co(OH)NO₃', 'That is the precipitate with NaOH (Ex. 3 p. 8).'], ['Metallic cobalt', 'The answer gives CoO + H₂O (Ex. 3 p. 14).']],
    ['lab1-g3-amph', 'r', 'three:13', 'Excess NaOH is added in Group III to:', ['Test whether the precipitate dissolves, distinguishing amphoteric ions', 'Stated in the reasons (Ex. 3 p. 13).'], ['Confirm Fe³⁺ by a blood-red colour', 'NH₄SCN does that (Ex. 3 p. 13).'], ['Confirm Ni²⁺', 'Dimethylglyoxime does that (Ex. 3 p. 13).'], ['Release ammonia gas', 'That is the ammonium test (Ex. 5 p. 9).']]
  ]
};
