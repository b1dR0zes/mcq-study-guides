/* 1.3 Group III anions. Source: Exercise 8 post-lab report, pages 2 (background), 4–7 (theoretical results and equations),
 * 8–9 (reasons for deviation), 10–11 (reasons for steps), 12 (guide questions). */
import { tube, layers, C } from '../../../../lib/figures-lab.mjs';

export default {
  slug: 'group-3-anions',
  number: '1.3',
  title: 'Group III anions: the silver group',
  pages: [8, 8],
  intro: { html: 'Group III anions, the <b>silver group</b>, are chloride, bromide, iodide and thiocyanate. They are identified mainly by the <b>insolubility of their silver salts</b> and by how readily they are oxidized or reduced.', page: 'eight:2' },
  quick: [
    {
      type: 'equations',
      id: 'equations',
      title: 'Equations',
      groups: [
        {
          label: "Iodide · I⁻",
          rows: [
            { eq: "2MnO₄⁻ (aq) + 10I⁻ (aq) + 16H⁺ (aq) → 2Mn²⁺ (aq) + 5I₂ (aq) + 8H₂O (l)", what: "6 M acetic acid: blue-black colour", page: "eight:4", note: "Given for the acetic acid step, whose listed reagent is 6 M CH₃COOH; no permanganate is listed." },
            { eq: "I⁻ (aq) + Ag⁺ (aq) → AgI (s)↓", what: "0.1 M silver nitrate: yellow, curdy precipitate", page: "eight:4" },
            { eq: "Cl₂ (aq) + 2I⁻ (aq) → 2Cl⁻ (aq) + I₂ (org)", what: "Chlorine water, chloroform: violet or purple chloroform layer", page: "eight:4" }
          ]
        },
        {
          label: "Thiocyanate · SCN⁻",
          rows: [
            { eq: "Ag⁺ (aq) + SCN⁻ (aq) → AgSCN (s)", what: "0.1 M silver nitrate, ammonia: white, curdy precipitate", page: "eight:5" },
            { eq: "Fe³⁺ (aq) + SCN⁻ (aq) ⇌ [FeSCN]²⁺ (aq)", what: "1 M ferric chloride: blood-red colour", page: "eight:5" }
          ]
        },
        {
          label: "Bromide · Br⁻",
          rows: [
            { eq: "Ag⁺ (aq) + Br⁻ (aq) → AgBr (s)", what: "0.1 M silver nitrate: curdy, pale yellow precipitate", page: "eight:6" },
            { eq: "Cl₂ (aq) + 2Br⁻ (aq) → 2Cl⁻ (aq) + Br₂ (org)", what: "Chlorine water, chloroform: orange-red, bromine dissolves", page: "eight:6", note: "Chlorine is printed as “Cl⁺₂”; chlorine water is Cl₂." },
            { eq: "Cr₂O₇²⁻ (aq) + 14H⁺ (aq) + 6Br⁻ (aq) → 2Cr³⁺ (aq) + 7H₂O (l) + 3Br₂ (aq)", what: "Chromic acid: blue-violet colour", page: "eight:6" },
            { eq: "S₂O₈²⁻ (aq) + 2Br⁻ (aq) → 2SO₄²⁻ (aq) + Br₂ (aq)", what: "Sodium persulfate: blue-violet colour", page: "eight:6" }
          ]
        },
        {
          label: "Chloride · Cl⁻",
          rows: [
            { eq: "Ag⁺ (aq) + Cl⁻ (aq) → AgCl (s)", what: "0.1 M silver nitrate: white, curdy precipitate", page: "eight:7" },
            { eq: "3AgCl (s) + AsO₃³⁻ (aq) → Ag₃AsO₃ (s)↓ + 3Cl⁻ (aq)", what: "0.5 M sodium arsenite: yellow precipitate", page: "eight:7" }
          ]
        }
      ]
    },
    {
      type: 'figureGrid',
      id: 'silver',
      title: 'Silver salts with 0.1 M AgNO₃',
      page: 'eight:12',
      cols: 4,
      items: [
        { svg: tube(null, C.yellow), label: 'I⁻', value: 'Yellow precipitate, AgI' },
        { svg: tube(null, C.white), label: 'SCN⁻', value: 'White precipitate, AgSCN' },
        { svg: tube(null, C.paleYellow), label: 'Br⁻', value: 'Cream or pale-yellow precipitate, AgBr' },
        { svg: tube(null, C.white), label: 'Cl⁻', value: 'White, curdy precipitate, AgCl' }
      ],
      caption: 'Simplified tubes, from the guide answer.'
    },
    {
      type: 'figureGrid',
      id: 'more',
      title: 'Other confirmatory results',
      page: 'eight:4-6',
      cols: 3,
      items: [
        { svg: tube(C.blueBlack, null), label: 'I⁻ + acetic acid, KNO₂, starch', value: 'Blue-black colour' },
        { svg: layers(C.brown, C.violet), label: 'I⁻ + chlorine water + chloroform', value: 'Violet or purple chloroform layer' },
        { svg: tube(C.bloodRed, null), label: 'SCN⁻ + 1 M FeCl₃', value: 'Blood-red colour, [FeSCN]²⁺' }
      ],
      caption: 'Simplified tubes. Chloroform is the lower layer.'
    },
    {
      type: 'table',
      id: 'reasons',
      title: 'Reasons for the important steps',
      page: 'eight:10-11',
      columns: [{ label: 'Step' }, { label: 'Reason', recall: true }],
      rows: [
        ['Acetic acid, KNO₂, starch (I⁻)', 'Acidifies so nitrite oxidizes I⁻ to I₂, which gives a blue-black complex with starch'],
        ['Chlorine water and chloroform (I⁻)', 'Oxidizes I⁻ to I₂, which dissolves in the chloroform layer and turns it violet'],
        ['AgNO₃, then ammonia (SCN⁻)', 'White AgSCN forms; ammonia tests whether it dissolves, to tell it from other silver salts'],
        ['Chlorine water added slowly, then chloroform (Br⁻)', 'Oxidizes Br⁻ to Br₂; adding slowly prevents excess chlorine over-oxidizing the bromine'],
        ['Standing five minutes (Br⁻)', 'Lets the layers separate so the chloroform colour is clear'],
        ['Chromic acid or sodium persulfate, then heating with fuchsin paper (Br⁻)', 'Oxidizes Br⁻ to bromine vapour, which changes the colour of the fuchsin paper']
      ]
    },
    {
      type: 'table',
      id: 'deviation',
      title: 'Reasons for deviation',
      page: 'eight:8',
      columns: [{ label: 'Test' }, { label: 'Possible cause', recall: true }],
      rows: [
        ['Iodide', 'Old or spoiled potassium nitrite; old chlorine water (chlorine escapes or breaks down) or not shaken thoroughly'],
        ['Bromide', 'Silver halides are light-sensitive, so AgBr may change colour; too much chlorine water turns bromine into colourless compounds']
      ]
    },
    {
      type: 'hook',
      items: ['Silver salt shades get darker down the halogens: Cl⁻ <b>white</b>, Br⁻ <b>cream/pale yellow</b>, I⁻ <b>yellow</b>.']
    },
    {
      type: 'booknote',
      html: 'Chloride with sodium arsenite gives a yellow precipitate of Ag₃AsO₃ on the results slide, but the reasons slide (page 11) says the arsenite step turns AgCl black. Bromide’s chloroform layer is “orange-red” on page 6 but “orange-brown” on page 11. The deviation slide writes potassium nitrite as “KNO3” (page 8), and the title slides say “Cations”.',
      page: 'eight:7'
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Add chlorine water to bromide <b>slowly, by drops</b>: excess chlorine converts the bromine into colourless compounds.', page: 'eight:8' },
        { html: 'The fuchsin test is also called the <b>Magenta test</b>.', page: 'eight:12' }
      ]
    }
  ],
  full: [
    {
      id: 'results',
      title: 'Theoretical results and equations',
      page: 8,
      groups: [
        ['Iodide', [['6 M acetic acid (with KNO₂ and starch): blue-black. 0.1 M AgNO₃: yellow, curdy AgI. Chlorine water + chloroform: brown solution, violet or purple chloroform layer (Cl₂ + 2I⁻ → 2Cl⁻ + I₂).', 'eight:4']]],
        ['Thiocyanate', [['0.1 M AgNO₃ then NH₃: white, curdy AgSCN. 1 M ferric chloride: blood-red [FeSCN]²⁺.', 'eight:5']]],
        ['Bromide', [['0.1 M AgNO₃: curdy, pale-yellow AgBr. Chlorine water + chloroform: orange-red, bromine dissolves (Cl₂ + 2Br⁻ → 2Cl⁻ + Br₂). Chromic acid or sodium persulfate: blue-violet colour.', 'eight:6']]],
        ['Chloride', [['0.1 M AgNO₃: white, curdy AgCl. Then 0.5 M sodium arsenite: yellow Ag₃AsO₃ (3AgCl + AsO₃³⁻ → Ag₃AsO₃ + 3Cl⁻).', 'eight:7']]]
      ]
    },
    {
      id: 'notes',
      title: 'Background, deviations and guide questions',
      page: 8,
      groups: [
        ['Background', [['Silver group anions: Cl⁻, Br⁻, I⁻, SCN⁻; identified by insoluble silver salts and by how readily they are oxidized or reduced.', 'eight:2']]],
        ['Deviation', [['Iodide: old potassium nitrite or old chlorine water. Bromide: light-sensitive silver halide; too much chlorine water.', 'eight:8'], ['General: wrong volume or concentration, contamination, incomplete mixing, temperature or time, oxidation by air.', 'eight:9']]],
        ['Reasons', [['Iodide and thiocyanate steps: starch blue-black, yellow AgI, violet chloroform; white AgSCN tested with ammonia; FeCl₃ gives blood-red Fe(SCN)²⁺.', 'eight:10'], ['Bromide and chloride steps: pale-yellow AgBr; slow chlorine water; 5-minute standing; white AgCl; centrifuging, washing and arsenite; fuchsin paper.', 'eight:11']]],
        ['Guide answers', [['Silver precipitates: AgI yellow, AgSCN white, AgBr cream or pale yellow, AgCl white and curdy. Fuchsin test = Magenta test. The silver nitrate test is a common test for chloride.', 'eight:12']]]
      ]
    }
  ],
  summary: [
    'Group III anions = silver group: Cl⁻, Br⁻, I⁻, SCN⁻, identified by insoluble silver salts.',
    'AgNO₃: AgCl white curdy, AgBr cream/pale yellow, AgI yellow, AgSCN white.',
    'Iodide: starch blue-black; chlorine water + chloroform gives a violet layer. Thiocyanate + FeCl₃ = blood red.',
    'Fuchsin test = Magenta test (bromide).'
  ],
  rapid: [
    ['Other name of Group III anions', 'The silver group', 'eight:2'],
    ['Colour of AgI', 'Yellow', 'eight:12'],
    ['Iodide + chlorine water + chloroform', 'Violet or purple chloroform layer', 'eight:4'],
    ['Thiocyanate + ferric chloride', 'Blood-red colour, [FeSCN]²⁺', 'eight:5'],
    ['Alternative name of the fuchsin test', 'The Magenta test', 'eight:12']
  ],
  questions: [
    ['lab2-a3-name', 'r', 'eight:2', 'Group III anions are also known as the:', ['Silver group anions', 'Stated in the background (Ex. 8 p. 2).'], ['Concentrated sulfuric acid group', 'That is Group II anions (Ex. 7 p. 2).'], ['Independent group', 'That is Group IV anions (Ex. 9 p. 3).'], ['Sulfide group', 'Group III anions are the silver group (Ex. 8 p. 2).']],
    ['lab2-a3-ions', 'r', 'eight:2', 'Which set lists the Group III anions?', ['Chloride, bromide, iodide, thiocyanate', 'Stated in the background (Ex. 8 p. 2).'], ['Sulfate and phosphate', 'Those are Group II (Ex. 7 p. 2).'], ['Nitrate, nitrite, chlorate, acetate', 'Those are Group IV (Ex. 9 p. 3).'], ['Carbonate, chromate, sulfite, oxalate, sulfide', 'Those are Exercise 6 (Ex. 6 p. 3).']],
    ['lab2-a3-agi', 'r', 'eight:12', 'Iodide with silver nitrate gives:', ['A yellow precipitate of AgI', 'Stated in the guide answer (Ex. 8 p. 12).'], ['A white, curdy precipitate of AgCl', 'That is chloride (Ex. 8 p. 12).'], ['A black precipitate of Ag₂S', 'That is sulfide (Ex. 6 p. 12).'], ['A white precipitate of AgSCN', 'That is thiocyanate (Ex. 8 p. 12).']],
    ['lab2-a3-agbr', 'r', 'eight:12', 'Bromide with silver nitrate gives a precipitate that is:', ['Cream or pale yellow (AgBr)', 'Stated in the guide answer (Ex. 8 p. 12).'], ['Yellow (AgI)', 'Yellow is iodide (Ex. 8 p. 12).'], ['White and curdy (AgCl)', 'That is chloride (Ex. 8 p. 12).'], ['Black', 'The answer gives cream or pale yellow (Ex. 8 p. 12).']],
    ['lab2-a3-starch', 'u', 'eight:10', 'Iodide with acetic acid, KNO₂ and starch turns blue-black because:', ['Nitrite oxidizes I⁻ to I₂, which forms a blue-black complex with starch', 'Stated in the reasons (Ex. 8 p. 10).'], ['Starch reduces iodine to iodide', 'Nitrite oxidizes I⁻ to I₂ (Ex. 8 p. 10).'], ['Silver iodide forms', 'AgI is yellow, from AgNO₃ (Ex. 8 p. 10).'], ['Thiocyanate is present', 'The reason given is I₂ with starch (Ex. 8 p. 10).']],
    ['lab2-a3-violet', 'r', 'eight:4', 'Iodide with chlorine water and chloroform gives a chloroform layer that is:', ['Violet or purple', 'Stated in the iodide results (Ex. 8 p. 4).'], ['Blood red', 'Blood red is thiocyanate with FeCl₃ (Ex. 8 p. 5).'], ['Colourless', 'The result is a violet layer (Ex. 8 p. 4).'], ['Deep blue', 'Deep blue is the chromate test (Ex. 6 p. 9).']],
    ['lab2-a3-fecl3', 'r', 'eight:5', 'Thiocyanate with 1 M ferric chloride gives:', ['A blood-red colour', 'Stated in the thiocyanate results (Ex. 8 p. 5).'], ['A yellow precipitate', 'The result is blood red (Ex. 8 p. 5).'], ['A blue-black colour', 'Blue-black is iodide with starch (Ex. 8 p. 4).'], ['A brown ring', 'That is the nitrate test (Ex. 9 p. 10).']],
    ['lab2-a3-slow', 'u', 'eight:8', 'Chlorine water is added to bromide slowly, by drops, because:', ['Excess chlorine reacts with the bromine and converts it into colourless compounds', 'Stated in the deviation slide (Ex. 8 p. 8).'], ['Chlorine water forms AgBr', 'AgNO₃ forms AgBr (Ex. 8 p. 6).'], ['It makes the precipitate dissolve', 'The reason is over-oxidation of bromine (Ex. 8 p. 8).'], ['Fast addition gives a violet layer', 'Violet is iodide (Ex. 8 p. 4).']],
    ['lab2-a3-light', 'u', 'eight:8', 'Silver bromide may change colour during the test because:', ['Silver halides are light-sensitive', 'Stated in the deviation slide (Ex. 8 p. 8).'], ['It reacts with starch', 'The reason given is light sensitivity (Ex. 8 p. 8).'], ['It dissolves in chloroform', 'The reason given is light sensitivity (Ex. 8 p. 8).'], ['It is oxidized by nitrite', 'The reason given is light sensitivity (Ex. 8 p. 8).']],
    ['lab2-a3-magenta', 'r', 'eight:12', 'The alternative name of the fuchsin test is the:', ['Magenta test', 'Stated in the guide answer (Ex. 8 p. 12).'], ['Brown ring test', 'That is the nitrate test (Ex. 9 p. 10).'], ['Silver mirror test', 'That is a tartrate test (Ex. 13 p. 6).'], ['Aniline sulfate test', 'That tells chlorate from perchlorate (Ex. 9 p. 14).']],
    ['lab2-a3-an-ag', 'an', 'eight:12', 'Three unknowns each give a precipitate with 0.1 M AgNO₃: tube 1 yellow, tube 2 cream or pale yellow, tube 3 white and curdy. The anions in tubes 1, 2 and 3 are:', ['I⁻, Br⁻, Cl⁻', 'AgI is yellow, AgBr cream or pale yellow, AgCl white and curdy (Ex. 8 p. 12).'], ['Br⁻, I⁻, Cl⁻', 'AgBr is cream; the yellow one is AgI (Ex. 8 p. 12).'], ['Cl⁻, Br⁻, I⁻', 'AgCl is the white, curdy one (Ex. 8 p. 12).'], ['I⁻, Cl⁻, Br⁻', 'AgCl is white and AgBr cream (Ex. 8 p. 12).']],
    ['lab2-a3-an-scn', 'an', 'eight:5', 'A white precipitate forms with AgNO₃. Which follow-up test tells thiocyanate from chloride?', ['1 M FeCl₃ on a fresh portion: a blood-red colour means thiocyanate', 'SCN⁻ gives blood-red [FeSCN]²⁺ (Ex. 8 p. 5).'], ['Chlorine water and chloroform: a violet layer means thiocyanate', 'The violet layer is iodide (Ex. 8 p. 4).'], ['Acetic acid, KNO₂ and starch: blue-black means thiocyanate', 'Blue-black is iodide (Ex. 8 p. 4).'], ['Heating with fuchsin paper: a colour change means thiocyanate', 'The fuchsin test is for bromide (Ex. 8 p. 11).']],
    ['lab2-a3-sy-starch', 'sy', 'eight:10', 'Which sequence explains the blue-black colour in the iodide test with acetic acid, KNO₂ and starch?', ['Acetic acid acidifies; nitrite oxidizes I⁻ to I₂; I₂ forms a blue-black complex with starch', 'This is the chain on the reasons slide (Ex. 8 p. 10).'], ['Nitrite reduces I₂ to I⁻; I⁻ forms a blue-black complex with starch', 'Nitrite oxidizes I⁻ to I₂; I₂ gives the colour (Ex. 8 p. 10).'], ['Acetic acid oxidizes I⁻ directly; nitrite then colours the starch', 'Acetic acid only acidifies; nitrite is the oxidizer (Ex. 8 p. 10).'], ['Starch oxidizes I⁻ to I₂; acetic acid turns I₂ blue-black', 'Starch forms the complex with I₂; nitrite oxidizes (Ex. 8 p. 10).']],
    ['lab2-a3-sy-br', 'sy', 'eight:10', 'Which plan best confirms bromide with chlorine water and chloroform?', ['Add chlorine water slowly, by drops; add chloroform; let stand five minutes; read the chloroform layer', 'Slow addition prevents over-oxidation, and standing lets the layers separate (Ex. 8 p. 10).'], ['Add excess chlorine water at once; shake; read the layer immediately', 'Excess chlorine turns bromine into colourless compounds (Ex. 8 p. 8).'], ['Add chloroform only; read the water layer', 'Chlorine water is needed to oxidize Br⁻ to Br₂ (Ex. 8 p. 10).'], ['Add AgNO₃ first, then chlorine water to dissolve the precipitate', 'AgNO₃ is a separate test; chlorine water oxidizes Br⁻ (Ex. 8 p. 10).']],
    ['lab2-a3-ev-i', 'ev', 'eight:8', 'In the iodide test with chlorine water and chloroform, the chloroform layer stays colourless. The most likely cause is:', ['Old chlorine water, or the tube was not shaken thoroughly', 'These are the listed reasons for deviation (Ex. 8 p. 8).'], ['The silver halide changed colour in light', 'Light sensitivity is about silver halides such as AgBr (Ex. 8 p. 8).'], ['The chlorine water was added slowly', 'Slow addition is the bromide precaution, not a cause of failure (Ex. 8 p. 8).'], ['Too much chloroform was added', 'The reasons for deviation name old chlorine water or poor shaking (Ex. 8 p. 8).']],
    ['lab2-a3-ev-br', 'ev', 'eight:8', 'A student pours a large excess of chlorine water into the bromide test all at once. The best judgment is:', ['Poor technique: excess chlorine turns bromine into colourless compounds, so the test may look negative', 'Chlorine water should go in slowly, by drops (Ex. 8 p. 8).'], ['Good technique: more chlorine gives a deeper colour', 'Excess chlorine removes the colour (Ex. 8 p. 8).'], ['Acceptable, as long as chloroform is left out', 'Chloroform is the layer that shows the colour (Ex. 8 p. 10).'], ['Poor technique, because chlorine water reduces bromine back to bromide', 'Excess chlorine over-oxidizes bromine into colourless compounds (Ex. 8 p. 10).']]
  ]
};
