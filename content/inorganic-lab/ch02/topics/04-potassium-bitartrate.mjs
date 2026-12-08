/* 2.4 Potassium bitartrate. Source: Exercise 13 post-lab report, pages 2 (background), 4–7 (theoretical results and equations),
 * 8–9 (reasons for deviation), 10–11 (reasons for steps), 12 (guide questions). The report gives no yield. */
import { tube, flame, mirror, crystals, C } from '../../../../lib/figures-lab.mjs';

export default {
  slug: 'potassium-bitartrate',
  number: '2.4',
  title: 'Potassium bitartrate',
  pages: [13, 13],
  intro: { html: 'Potassium bitartrate (KHC₄H₄O₆), <b>cream of tartar</b>, is a white crystalline powder with a pleasant acidic taste. It is prepared by adding <b>acetic acid</b> to <b>potassium sodium tartrate</b>, which precipitates the less soluble acid salt.', page: 'thirteen:2' },
  quick: [
    {
      type: 'equations',
      id: 'equations',
      title: 'Equations',
      groups: [
        {
          label: "Preparation",
          rows: [
            { eq: "KNaC₄H₄O₆ (aq) + CH₃COOH (aq) → KHC₄H₄O₆ (s)↓ + CH₃COONa (aq)", what: "Potassium sodium tartrate and dilute acetic acid: white crystals", page: "thirteen:4" }
          ]
        },
        {
          label: "Charring",
          rows: [
            { eq: "2KHC₄H₄O₆ (s) →Δ K₂CO₃ (s) + 4CO (g) + 5H₂O (g) + 3C (s)", what: "Heated 15 minutes: black residue, burnt-sugar odour", page: "thirteen:5" }
          ]
        },
        {
          label: "Silver mirror test",
          rows: [
            { eq: "2Ag⁺ (aq) + C₄H₄O₆²⁻ (aq) → Ag₂C₄H₄O₆ (s)↓", what: "Silver tartrate forms as the acid is neutralized", page: "thirteen:6" },
            { eq: "Ag₂C₄H₄O₆ (s) + 4NH₃ (aq) → 2[Ag(NH₃)₂]⁺ (aq) + C₄H₄O₆²⁻ (aq)", what: "Dilute ammonia: it nearly redissolves", page: "thirteen:6" },
            { eq: "2[Ag(NH₃)₂]⁺ (aq) + tartrate →Δ 2Ag (s)↓ + oxidized products + 4NH₃ (aq)", what: "Boiling water bath: silver mirror", page: "thirteen:6" }
          ]
        },
        {
          label: "Bitartrate test",
          rows: [
            { eq: "K⁺ (aq) + HC₄H₄O₆⁻ (aq) → KHC₄H₄O₆ (s)↓", what: "KCl and 6 M acetic acid: white crystalline precipitate", page: "thirteen:7" }
          ]
        }
      ]
    },
    {
      type: 'flow',
      id: 'steps',
      title: 'Preparation',
      page: 'thirteen:4',
      steps: [
        { title: 'Dissolve', text: '10 g potassium sodium tartrate in 10 mL distilled water: clear, colourless.' },
        { title: 'Precipitate', text: 'Add diluted CH₃COOH dropwise until precipitation stops: white crystalline KHC₄H₄O₆.' },
        { title: 'Rinse and dry', text: 'Rinse with 2 mL cold 95% alcohol, then dry completely.' }
      ]
    },
    {
      type: 'figureGrid',
      id: 'identity',
      title: 'Identity tests (theoretical results)',
      page: 'thirteen:5-7',
      cols: 4,
      items: [
        { svg: flame(C.violet), label: 'Flame test', value: 'Violet to reddish-purple flame (K⁺)' },
        { svg: crystals(C.black), label: 'Heated 15 minutes', value: 'Chars to black; burnt-sugar (caramel) odour' },
        { svg: mirror(), label: 'HNO₃, AgNO₃, dilute NH₃, boiling water bath', value: 'Silver mirror (or black Ag deposit)' },
        { svg: tube(null, C.white), label: 'KCl + 6 M acetic acid, shaken or scratched', value: 'White crystalline KHC₄H₄O₆' }
      ],
      caption: 'Simplified drawings.'
    },
    {
      type: 'table',
      id: 'reasons',
      title: 'Reasons for the important steps',
      page: 'thirteen:10-11',
      columns: [{ label: 'Step' }, { label: 'Reason', recall: true }],
      rows: [
        ['Dissolving in only 10 mL water', 'A concentrated solution, so the less soluble bitartrate precipitates readily'],
        ['Diluted acetic acid dropwise', 'Converts tartrate to HC₄H₄O₆⁻, which combines with K⁺ and precipitates'],
        ['Adding until precipitation stops', 'Completes the reaction for the highest yield'],
        ['Rinsing with cold 95% alcohol', 'Washes off impurities; the product is practically insoluble in cold alcohol'],
        ['Drying completely before weighing', 'Leftover water or alcohol would inflate the percent yield'],
        ['Heating 15 minutes until it chars', 'Black carbon and a burnt-sugar odour show an organic acid salt'],
        ['Acidifying with 6 M HNO₃ first (mirror test)', 'Keeps silver tartrate dissolved so only interfering precipitates like AgCl are filtered off'],
        ['KCl, then 6 M acetic acid', 'Excess K⁺ (common-ion effect); acetic acid keeps HC₄H₄O₆⁻, so KHC₄H₄O₆ precipitates'],
        ['Shaking or rubbing the walls', 'Breaks supersaturation and gives crystals a surface to form on']
      ]
    },
    {
      type: 'table',
      id: 'guide',
      title: 'Guide questions',
      page: 'thirteen:12',
      columns: [{ label: 'Question' }, { label: 'Answer', recall: true }],
      rows: [
        ['Synonyms', 'Cream of tartar, potassium hydrogen tartrate, potassium acid tartrate, monopotassium tartrate'],
        ['Why wash with alcohol, not water?', 'It is slightly soluble in water (a water wash loses product) but practically insoluble in cold alcohol'],
        ['Uses', 'Mild laxative (oral or rectal suppository); mild diuretic (historical use)'],
        ['Products', 'Ceo-Two suppository (occasional constipation, about 5–30 minutes); Phexxi vaginal gel (contraceptive, keeps vaginal pH acidic)']
      ]
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Flame test: no result was recorded. Potassium’s faint violet is masked by <b>sodium’s yellow</b> (left from the potassium sodium tartrate); view it through <b>cobalt blue glass</b> after cleaning the wire with HCl.', page: 'thirteen:8' },
        { html: 'The silver mirror test gave only a clear solution: possibly too much ammonia, leftover HNO₃, a bath not hot or long enough, or a greasy tube.', page: 'thirteen:8' }
      ]
    }
  ],
  full: [
    {
      id: 'notes',
      title: 'Preparation, tests and guide questions',
      page: 13,
      groups: [
        ['Preparation', [['Cream of tartar, white crystalline powder, pleasant acidic taste; from potassium sodium tartrate + acetic acid.', 'thirteen:2'], ['10 g KNaC₄H₄O₆ in 10 mL water; dilute acetic acid dropwise; rinse with 2 mL cold 95% alcohol; dry. KNaC₄H₄O₆ + CH₃COOH → KHC₄H₄O₆ + CH₃COONa.', 'thirteen:4']]],
        ['Identity tests', [['Flame: violet to reddish-purple (K⁺). Charring 15 minutes: black residue, burnt-sugar odour (2KHC₄H₄O₆ → K₂CO₃ + 4CO + 5H₂O + 3C).', 'thirteen:5'], ['Silver mirror: HNO₃ and AgNO₃, then dilute NH₃ ([Ag(NH₃)₂]⁺), then a boiling water bath: silver mirror or black Ag.', 'thirteen:6'], ['Bitartrate: water, 10 drops KCl, 1 mL 6 M acetic acid; shake or rub the walls: white crystalline KHC₄H₄O₆.', 'thirteen:7']]],
        ['Deviation and reasons', [['Flame masked by sodium; mirror failed (excess NH₃, leftover HNO₃, cool bath, greasy tube).', 'thirteen:8'], ['General: acid added too fast, warm alcohol, product not dry, losses on transfer, contamination.', 'thirteen:9'], ['Preparation reasons: concentrated solution, dropwise acid, completion, cold alcohol rinse, complete drying.', 'thirteen:10'], ['Test reasons: flame for K⁺, charring for an organic salt, HNO₃ before Ag⁺, common-ion effect with KCl, scratching to start crystals.', 'thirteen:11']]],
        ['Guide answers', [['Synonyms; alcohol wash because slightly water-soluble; uses: mild laxative, mild diuretic (historical); Ceo-Two, Phexxi.', 'thirteen:12']]]
      ]
    }
  ],
  summary: [
    'Potassium bitartrate (cream of tartar): 10 g potassium sodium tartrate in 10 mL water + dilute acetic acid dropwise; rinse with cold 95% alcohol.',
    'Washed with alcohol because it is slightly water-soluble but practically insoluble in cold alcohol.',
    'Tests: violet flame (masked by Na; use cobalt glass), charring with burnt-sugar odour, silver mirror, bitartrate test with KCl + acetic acid.',
    'Products: Ceo-Two suppository (laxative), Phexxi gel (contraceptive).'
  ],
  rapid: [
    ['Common name of potassium bitartrate', 'Cream of tartar', 'thirteen:2'],
    ['Why rinse with cold alcohol, not water', 'Slightly water-soluble; practically insoluble in cold alcohol', 'thirteen:12'],
    ['Odour when potassium bitartrate chars', 'Burnt sugar (caramel)', 'thirteen:5'],
    ['Why scratch the tube in the bitartrate test', 'To break supersaturation and give crystals a surface', 'thirteen:11']
  ],
  questions: [
    ['lab3-pb-name', 'r', 'thirteen:2', 'Potassium bitartrate is also known as:', ['Cream of tartar', 'Stated in the background (Ex. 13 p. 2).'], ['Precipitated chalk', 'That is calcium carbonate (Ex. 14 p. 10).'], ['Milk of Magnesia', 'That is magnesia magma (Ex. 15 p. 2).'], ['Boracic acid', 'That is boric acid (Ex. 10 p. 13).']],
    ['lab3-pb-start', 'u', 'thirteen:2', 'Potassium bitartrate is prepared by adding acetic acid to:', ['Potassium sodium tartrate', 'Stated in the background (Ex. 13 p. 2).'], ['Citric acid', 'Citric acid is for sodium citrate (Ex. 12 p. 2).'], ['Sodium borate', 'Sodium borate is for boric acid (Ex. 10 p. 8).'], ['Magnesium sulfate', 'MgSO₄ is for magnesia magma (Ex. 15 p. 10).']],
    ['lab3-pb-alcohol', 'u', 'thirteen:12', 'The potassium bitartrate precipitate is washed with alcohol instead of water because it is:', ['Slightly soluble in water but practically insoluble in cold alcohol', 'Stated in the guide answer (Ex. 13 p. 12).'], ['Insoluble in water', 'It is slightly soluble in water (Ex. 13 p. 12).'], ['Very soluble in alcohol', 'It is practically insoluble in cold alcohol (Ex. 13 p. 12).'], ['Decomposed by water', 'The reason given is solubility (Ex. 13 p. 12).']],
    ['lab3-pb-char', 'r', 'thirteen:5', 'Heating potassium bitartrate for 15 minutes gives:', ['A black residue with a burnt-sugar (caramel) odour', 'Stated in the theoretical results (Ex. 13 p. 5).'], ['A green flame', 'That is boric acid (Ex. 10 p. 10).'], ['A vinegar odour', 'That is acetate with acid (Ex. 11 slide 7).'], ['A white precipitate', 'The result is a black char (Ex. 13 p. 5).']],
    ['lab3-pb-cobalt', 'u', 'thirteen:8', 'Why should the potassium bitartrate flame be viewed through cobalt blue glass?', ['Sodium’s strong yellow flame masks potassium’s faint violet', 'Stated in the deviation slide (Ex. 13 p. 8).'], ['It turns the flame green', 'The reason given is sodium masking (Ex. 13 p. 8).'], ['It filters out the violet', 'Cobalt glass lets the violet show (Ex. 13 p. 8).'], ['It protects against fumes', 'The reason given is sodium masking (Ex. 13 p. 8).']],
    ['lab3-pb-kcl', 'u', 'thirteen:11', 'In the bitartrate test, KCl is added because:', ['It supplies excess K⁺ (common-ion effect), so KHC₄H₄O₆ precipitates', 'Stated in the reasons (Ex. 13 p. 11).'], ['It forms a silver mirror', 'The mirror comes from silver (Ex. 13 p. 6).'], ['It dissolves the precipitate', 'It helps the precipitate form (Ex. 13 p. 11).'], ['It chars the sample', 'Heating chars the sample (Ex. 13 p. 5).']],
    ['lab3-pb-phexxi', 'r', 'thirteen:12', 'Phexxi, a product containing potassium bitartrate, is a:', ['Vaginal contraceptive gel that keeps vaginal pH acidic', 'Stated in the guide answer (Ex. 13 p. 12).'], ['Suppository for constipation', 'That is Ceo-Two (Ex. 13 p. 12).'], ['Eye-wash preparation', 'That is Collyrium Tears (Ex. 10 p. 16).'], ['IV electrolyte solution', 'That is Plasma-Lyte/Normosol-R (Ex. 11 slide 9).']],
    ['lab3-pb-ap-scratch', 'ap', 'thirteen:11', 'KCl and 6 M acetic acid are added to a tartrate solution, but no crystals appear. The next step is to:', ['Shake the tube or rub its walls', 'This breaks supersaturation and gives crystals a surface to form on (Ex. 13 p. 11).'], ['Add more water to dilute it', 'A more dilute solution makes precipitation harder (Ex. 13 p. 10).'], ['Add 6 M NaOH', 'Acetic acid is there to keep HC₄H₄O₆⁻ in solution (Ex. 13 p. 11).'], ['Heat it to boiling', 'The report gives shaking or scratching (Ex. 13 p. 11).']],
    ['lab3-pb-ap-char', 'ap', 'thirteen:11', 'A white salt heated for 15 minutes chars to black and gives a burnt-sugar odour. This suggests the salt is:', ['A salt of an organic acid', 'Black carbon and a burnt-sugar odour show an organic acid salt (Ex. 13 p. 11).'], ['A carbonate', 'Carbonates fizz with acid, giving CO₂ (Ex. 14 p. 8).'], ['A borate', 'Borates give a green flame with methanol (Ex. 10 p. 10).'], ['A sulfate', 'Sulfate gives white BaSO₄ with BaCl₂ (Ex. 7 p. 6).']],
    ['lab3-pb-ap-ceo', 'ap', 'thirteen:12', 'A patient wants relief from occasional constipation within about 5 to 30 minutes. Which potassium bitartrate product fits?', ['Ceo-Two suppository', 'Used for occasional constipation, acting in about 5–30 minutes (Ex. 13 p. 12).'], ['Phexxi vaginal gel', 'It is a contraceptive (Ex. 13 p. 12).'], ['Collyrium Tears', 'It is a boric acid eye wash (Ex. 10 p. 16).'], ['Plasma-Lyte', 'It is a sodium acetate fluid and electrolyte product (Ex. 11 slides 8-9).']],
    ['lab3-pb-an-yield', 'an', 'thirteen:10', 'Dissolving the tartrate in only 10 mL of water and rinsing the product with cold alcohol share which goal?', ['Keeping as much of the sparingly soluble product as possible', 'A concentrated solution precipitates it readily; cold alcohol does not dissolve it (Ex. 13 pp. 10-12).'], ['Speeding up the drying', 'Drying is a separate step (Ex. 13 p. 11).'], ['Removing potassium ions', 'K⁺ is part of the product (Ex. 13 p. 10).'], ['Giving a violet flame', 'The flame is an identity test (Ex. 13 p. 5).']],
    ['lab3-pb-an-mirror', 'an', 'thirteen:8', 'The silver mirror test on potassium bitartrate gave only a clear solution. Which could explain it?', ['The water bath was not hot enough or long enough', 'One of the listed causes, with too much ammonia, leftover HNO₃ and a greasy tube (Ex. 13 p. 8).'], ['Too little ammonia was added', 'The report names too much ammonia (Ex. 13 p. 8).'], ['The tube was too clean', 'A greasy tube is the listed cause (Ex. 13 p. 8).'], ['The bath was too hot', 'The listed cause is a bath not hot enough (Ex. 13 p. 8).']],
    ['lab3-pb-ev-damp', 'ev', 'thirteen:11', 'A student weighs potassium bitartrate while it is still damp with alcohol and reports a yield over 100%. The best judgment is:', ['The yield is inflated: leftover water or alcohol adds mass, so the product must be dried completely first', 'Stated in the reasons for drying (Ex. 13 p. 11).'], ['The result is correct, because alcohol does not add mass', 'Leftover alcohol inflates the yield (Ex. 13 p. 11).'], ['The result shows the product is very pure', 'Over 100% points to leftover solvent (Ex. 13 p. 11).'], ['The yield is too low, because alcohol dissolves the product', 'The product is practically insoluble in cold alcohol (Ex. 13 p. 12).']]
  ]
};
