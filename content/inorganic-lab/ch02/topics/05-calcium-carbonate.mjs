/* 2.5 Precipitated calcium carbonate. Source: Exercise 14 post-lab report, pages 3 (background), 4–6 (reasons), 8–9 (identity test,
 * equations), 10 (guide questions 3–5), 11 (conclusion). The report gives the actual yield and percent only, not a theoretical yield. */
import { tube, gas, crystals, C } from '../../../../lib/figures-lab.mjs';

export default {
  slug: 'calcium-carbonate',
  number: '2.5',
  title: 'Precipitated calcium carbonate',
  pages: [14, 14],
  intro: { html: 'Precipitated calcium carbonate (CaCO₃) is a highly pure, milky white, odourless, tasteless powder, practically insoluble in water and ethanol. It is prepared from <b>warm</b> solutions of <b>monohydrated sodium carbonate</b> and <b>calcium chloride</b>, then washed, oven-dried and tested.', page: 'fourteen:3' },
  quick: [
    {
      type: 'equations',
      id: 'equations',
      title: 'Equations',
      groups: [
        {
          label: "Preparation",
          rows: [
            { eq: "Na₂CO₃·H₂O (aq) + CaCl₂ (aq) → CaCO₃ (s)↓ + 2NaCl (aq) + H₂O (l)", what: "Sodium carbonate and calcium chloride give precipitated calcium carbonate", page: "fourteen:9" }
          ]
        },
        {
          label: "Tests",
          rows: [
            { eq: "CaCO₃ (s) + 2HCl (aq) → CaCl₂ (aq) + H₂O (l) + CO₂ (g)↑", what: "Identity test, 6 M HCl: effervescence, clear solution", page: "fourteen:8" },
            { eq: "NaCl (aq) + AgNO₃ (aq) → AgCl (s)↓ + NaNO₃ (aq)", what: "Chloride washing test", page: "fourteen:9" }
          ]
        }
      ]
    },
    {
      type: 'numbers',
      id: 'key-numbers',
      items: [
        { n: '11.22 g', label: 'Na₂CO₃·H₂O in 100 mL water', page: 'fourteen:4' },
        { n: '5 g', label: 'CaCl₂ in 100 mL water', page: 'fourteen:4' },
        { n: '~60 °C', label: 'both solutions warmed before mixing', page: 'fourteen:5' },
        { n: '2.75 g · 60.98%', label: 'yield reported', page: 'fourteen:11' }
      ]
    },
    {
      type: 'flow',
      id: 'steps',
      title: 'Procedure',
      page: 'fourteen:4-6',
      steps: [
        { title: 'Dissolve', text: '11.22 g Na₂CO₃·H₂O and 5 g CaCl₂, each separately in 100 mL distilled water.' },
        { title: 'Filter', text: 'Filter both solutions before warming and mixing.' },
        { title: 'Precipitate', text: 'Warm both to about 60 °C; pour the CaCl₂ slowly into the Na₂CO₃ while stirring.' },
        { title: 'Wash', text: 'Wash with warm distilled water; test the filtrate with AgNO₃ until no chloride remains.' },
        { title: 'Dry and test', text: 'Oven-dry at 50 °C, grind with mortar and pestle, test with 6 M HCl.' }
      ]
    },
    {
      type: 'figureGrid',
      id: 'tests',
      title: 'Tests',
      page: 'fourteen:8-9',
      cols: 3,
      items: [
        { svg: gas(null), label: 'Pinch in 1 mL water + 10 drops 6 M HCl', value: 'Vigorous CO₂ effervescence, clear solution' },
        { svg: tube(null, C.white), label: 'Washings + AgNO₃', value: 'White AgCl while chloride remains; wash until none' },
        { svg: crystals(C.white), label: 'Product', value: 'Pure white microcrystalline powder' }
      ]
    },
    {
      type: 'table',
      id: 'reasons',
      title: 'Reasons for the important steps',
      page: 'fourteen:4-6',
      columns: [{ label: 'Step' }, { label: 'Reason', recall: true }],
      rows: [
        ['Dissolving each solid separately', 'Uniform solutions; prevents premature local clumping'],
        ['Filtering both solutions first', 'Removes dirt, dust and undissolved particles so they are not trapped in the product'],
        ['Warming to ~60 °C, slow pouring with stirring', 'Lowers CaCO₃ solubility for more yield; coarser, uniform crystals that filter easily; controls nucleation'],
        ['Washing with warm water, testing with AgNO₃', 'Removes the NaCl by-product; AgNO₃ shows when no chloride is left'],
        ['Oven drying at 50 °C, grinding', 'Removes moisture without decomposing; gives a uniform fine powder']
      ]
    },
    {
      type: 'table',
      id: 'guide',
      title: 'Guide questions',
      page: 'fourteen:9-10',
      columns: [{ label: 'Question' }, { label: 'Answer', recall: true }],
      rows: [
        ['Synonyms', 'PCC, precipitated chalk, purified chalk, prepared chalk, E170, synthetic calcium carbonate, chemical calcium carbonate'],
        ['Uses', 'Antacid; dietary calcium supplement (hypocalcemia); phosphate binder in chronic kidney disease'],
        ['Why warm, not cold?', 'Retrograde solubility: at ~60 °C it is less soluble, so more yield, better crystals, easy filtration']
      ]
    },
    {
      type: 'hook',
      items: ['“<b>Chalk likes it warm</b>”: CaCO₃ precipitates better hot, the reverse of most salts (retrograde solubility).']
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [{ html: 'The report gives <b>2.75 g (60.98%)</b> but no theoretical yield.', page: 'fourteen:11' }]
    }
  ],
  full: [
    {
      id: 'notes',
      title: 'Preparation, tests and guide questions',
      page: 14,
      groups: [
        ['Background', [['Highly pure, milky white, odourless, tasteless powder; practically insoluble in water and ethanol; antacid, calcium supplement, phosphate binder, tablet excipient.', 'fourteen:3']]],
        ['Reasons', [['Dissolve separately in 100 mL each; filter first.', 'fourteen:4'], ['Warm to ~60 °C and add CaCl₂ slowly with stirring; wash with warm water and test with AgNO₃.', 'fourteen:5'], ['Oven-dry at 50 °C, grind, and confirm with 6 M HCl (CO₂ effervescence).', 'fourteen:6']]],
        ['Tests and equations', [['Identity: CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂.', 'fourteen:8'], ['Chloride washing test: NaCl + AgNO₃ → AgCl + NaNO₃. Preparation: Na₂CO₃·H₂O + CaCl₂ → CaCO₃ + 2NaCl + H₂O.', 'fourteen:9']]],
        ['Guide answers and conclusion', [['Synonyms: PCC, precipitated chalk and others. Uses: antacid, calcium supplement, phosphate binder in CKD. Warm precipitation: retrograde solubility.', 'fourteen:10'], ['Yield 2.75 g (60.98%); HCl gave vigorous effervescence; AgNO₃ tests negative. Recommendations: hold 60 °C, add CaCl₂ dropwise, transfer completely, store sealed.', 'fourteen:11']]]
      ]
    }
  ],
  summary: [
    'PCC: 11.22 g Na₂CO₃·H₂O and 5 g CaCl₂, each in 100 mL, filtered, warmed to ~60 °C, mixed slowly; Na₂CO₃·H₂O + CaCl₂ → CaCO₃ + 2NaCl + H₂O.',
    'Washed with warm water until AgNO₃ shows no chloride; dried at 50 °C; HCl gives CO₂ effervescence.',
    'Precipitated warm because of retrograde solubility. Yield 2.75 g (60.98%). Uses: antacid, calcium supplement, phosphate binder.'
  ],
  rapid: [
    ['Why precipitated calcium carbonate is made from warm solutions', 'Retrograde solubility: less soluble when warm, so more yield and easy filtration', 'fourteen:10'],
    ['Purpose of AgNO₃ on the washings', 'Checks for leftover chloride until the washings are clear', 'fourteen:5'],
    ['Identity test of precipitated calcium carbonate', '6 M HCl: CO₂ effervescence', 'fourteen:8'],
    ['Synonym of precipitated calcium carbonate', 'Precipitated chalk (PCC)', 'fourteen:10']
  ],
  questions: [
    ['lab3-cc-warm', 'u', 'fourteen:10', 'Precipitated calcium carbonate is precipitated from a warm rather than a cold solution because:', ['It shows retrograde solubility, so it is less soluble when warm', 'Stated in the guide answer (Ex. 14 p. 10).'], ['It decomposes when cold', 'The reason given is retrograde solubility (Ex. 14 p. 10).'], ['Warmth removes chloride', 'Washing removes chloride (Ex. 14 p. 5).'], ['It is more soluble when warm', 'It is less soluble when warm (Ex. 14 p. 5).']],
    ['lab3-cc-agno3', 'u', 'fourteen:5', 'The washings are tested with AgNO₃ to:', ['Check for residual chloride until the washings run clear', 'Stated in the reasons (Ex. 14 p. 5).'], ['Confirm carbonate', '6 M HCl confirms carbonate (Ex. 14 p. 6).'], ['Precipitate the calcium', 'CaCl₂ and Na₂CO₃ precipitate CaCO₃ (Ex. 14 p. 9).'], ['Dry the product', 'Oven drying does that (Ex. 14 p. 6).']],
    ['lab3-cc-hcl', 'r', 'fourteen:6', 'The identity of precipitated calcium carbonate is confirmed with 6 M HCl by:', ['Vigorous CO₂ effervescence', 'Stated in the reasons (Ex. 14 p. 6).'], ['A green flame', 'That is boric acid (Ex. 10 p. 10).'], ['A white precipitate with AgNO₃', 'That is the chloride washing test (Ex. 14 p. 9).'], ['A vinegar odour', 'That is acetate (Ex. 11 slide 7).']],
    ['lab3-cc-dry', 'r', 'fourteen:6', 'The product is oven-dried at:', ['50 °C', 'Stated in the reasons (Ex. 14 p. 6).'], ['60 °C', '60 °C is the precipitation temperature (Ex. 14 p. 5).'], ['80 °C', '80 °C is the borate solution in Exercise 10 (Ex. 10 p. 8).'], ['Boiling, for 30 minutes', 'That is magnesia magma (Ex. 15 p. 10).']],
    ['lab3-cc-syn', 'r', 'fourteen:10', 'Which is a synonym of precipitated calcium carbonate?', ['Precipitated chalk', 'Stated in the guide answer (Ex. 14 p. 10).'], ['Cream of tartar', 'That is potassium bitartrate (Ex. 13 p. 12).'], ['Trisodium citrate', 'That is sodium citrate (Ex. 12 p. 10).'], ['Boron trihydroxide', 'That is boric acid (Ex. 10 p. 13).']],
    ['lab3-cc-use', 'r', 'fourteen:10', 'In chronic kidney disease, precipitated calcium carbonate is used as:', ['A phosphate binder', 'Stated in the guide answer (Ex. 14 p. 10).'], ['An anticoagulant', 'That is sodium citrate (Ex. 12 p. 10).'], ['An osmotic laxative', 'That is magnesia magma (Ex. 15 p. 15).'], ['A cyanide antidote', 'That is sodium nitrite (Ex. 9 p. 15).']],
    ['lab3-cc-yield', 'r', 'fourteen:11', 'The yield of precipitated calcium carbonate obtained in the experiment was:', ['2.75 g (60.98%)', 'Stated in the conclusion (Ex. 14 p. 11).'], ['5.95 g (83.03%)', 'That is sodium acetate (Ex. 11 slide 10).'], ['8.11 g', 'That is boric acid’s theoretical yield (Ex. 10 p. 15).'], ['11.22 g', '11.22 g is the sodium carbonate used (Ex. 14 p. 4).']],
    ['lab3-cc-ap-wash', 'ap', 'fourteen:6', 'The washings from precipitated calcium carbonate still give a white precipitate with AgNO₃. The student should:', ['Keep washing with warm distilled water until AgNO₃ gives no precipitate', 'Washing continues until no chloride remains (Ex. 14 p. 6).'], ['Stop washing and dry the product', 'Chloride is still present (Ex. 14 p. 6).'], ['Wash with 6 M HCl instead', 'HCl dissolves calcium carbonate with effervescence (Ex. 14 p. 8).'], ['Add more CaCl₂', 'The white precipitate is AgCl from leftover chloride (Ex. 14 p. 8).']],
    ['lab3-cc-ap-id', 'ap', 'fourteen:8', 'A white powder in water gives vigorous effervescence and a clear solution with 6 M HCl. This matches:', ['Precipitated calcium carbonate', 'It releases CO₂ with HCl (Ex. 14 p. 8).'], ['Boric acid', 'It gives a green flame with methanol (Ex. 10 p. 10).'], ['Sodium citrate', 'It is tested with calcium chloride TS (Ex. 12 p. 7).'], ['Potassium bitartrate', 'It chars to black on heating (Ex. 13 p. 5).']],
    ['lab3-cc-an-sol', 'an', 'fourteen:10', 'Calcium carbonate is precipitated from warm solutions, while boric acid is crystallized by cooling. The difference is that:', ['Calcium carbonate is less soluble warm, while boric acid is less soluble cold', 'Retrograde solubility for CaCO₃ (Ex. 14 p. 10); boric acid is less soluble when cool (Ex. 10 p. 4).'], ['Both are less soluble when warm', 'Boric acid is less soluble when cool (Ex. 10 p. 4).'], ['Both are less soluble when cold', 'CaCO₃ is less soluble at ~60 °C (Ex. 14 p. 10).'], ['Warming only speeds the reaction; solubility is the same', 'Warming lowers CaCO₃ solubility (Ex. 14 p. 10).']],
    ['lab3-cc-an-nacl', 'an', 'fourteen:9', 'In Na₂CO₃·H₂O + CaCl₂ → CaCO₃ + 2NaCl + H₂O, which by-product is washed out of the product, and what tracks its removal?', ['NaCl, tracked by testing the washings with AgNO₃', 'Washing removes NaCl; AgNO₃ shows when chloride is gone (Ex. 14 pp. 6-9).'], ['NaCl, tracked by 6 M HCl effervescence', 'HCl effervescence is the identity test for CaCO₃ (Ex. 14 p. 8).'], ['Na₂CO₃, tracked by AgNO₃', 'The by-product in the equation is NaCl (Ex. 14 p. 9).'], ['CaCl₂, tracked by a flame test', 'The washings are tested with AgNO₃ (Ex. 14 p. 6).']],
    ['lab3-cc-ev-cold', 'ev', 'fourteen:5', 'A student pours cold CaCl₂ solution into cold Na₂CO₃ solution all at once. The best judgment is:', ['Less favourable: warming to ~60 °C and slow pouring with stirring give more yield and coarser crystals that filter easily', 'Stated in the reasons for warming and slow pouring (Ex. 14 p. 5).'], ['Better: cold solutions give more product', 'CaCO₃ is less soluble when warm (Ex. 14 p. 10).'], ['No difference: the same amounts react', 'Temperature and pouring rate affect yield and crystal size (Ex. 14 p. 5).'], ['Less favourable, because cold CaCl₂ does not react', 'It still reacts; the crystals are poorer (Ex. 14 p. 5).']],
    ['lab3-cc-ev-filter', 'ev', 'fourteen:4', 'A student skips filtering the two solutions before mixing them. The most serious consequence is:', ['Dirt, dust and undissolved particles become trapped in the precipitate', 'Filtering first keeps them out of the product (Ex. 14 p. 4).'], ['No precipitate forms', 'Calcium carbonate still precipitates (Ex. 14 p. 9).'], ['The product decomposes in the oven', 'Oven drying at 50 °C avoids decomposition (Ex. 14 p. 6).'], ['More NaCl by-product forms', 'The NaCl comes from the reaction itself (Ex. 14 p. 9).']]
  ]
};
