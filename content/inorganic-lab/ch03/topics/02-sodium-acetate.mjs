/* 3.2 Sodium acetate. Source: Exercise 11 post-lab report (a PowerPoint, cited by slide): slides 3 (background), 4–5 (reasons),
 * 7 (identity tests), 8–10 (guide questions, yield). The conclusion slide (11) has no text. */
import { tube, gas, flame, crystals, C } from '../../../../lib/figures-lab.mjs';

export default {
  slug: 'sodium-acetate',
  number: '3.2',
  title: 'Sodium acetate',
  pages: [11, 11],
  intro: { html: 'Sodium acetate (CH₃COONa) is a white, highly water-soluble, <b>hygroscopic</b> crystalline solid. It is prepared by reacting <b>monohydrated sodium carbonate</b> with <b>glacial acetic acid</b>, and is used as an electrolyte replenisher, urinary alkalizing agent and IV buffering agent.', page: 'eleven:3' },
  quick: [
    {
      type: 'numbers',
      id: 'key-numbers',
      items: [
        { n: '3.25 g', label: 'Na₂CO₃·H₂O in 30 mL distilled water', page: 'eleven:4' },
        { n: '10 mL', label: 'glacial acetic acid', page: 'eleven:5' },
        { n: '7.13 g', label: 'theoretical yield', page: 'eleven:10' },
        { n: '5.95 g · 83.03%', label: 'actual and percent yield', page: 'eleven:10' }
      ]
    },
    {
      type: 'flow',
      id: 'steps',
      title: 'Procedure',
      page: 'eleven:4-5',
      steps: [
        { title: 'Dissolve', text: '3.25 g monohydrated sodium carbonate in 30 mL distilled water.' },
        { title: 'Filter', text: 'Filter with a Büchner funnel before mixing.' },
        { title: 'React', text: 'Add 10 mL glacial acetic acid to the filtrate and stir (CO₂ is released).' },
        { title: 'Evaporate', text: 'Evaporate to dryness on a water bath; cool; store sealed against moisture.' }
      ]
    },
    {
      type: 'figureGrid',
      id: 'identity',
      title: 'Identity tests',
      page: 'eleven:7',
      cols: 3,
      items: [
        { svg: gas(null), label: 'Pinch + 1 mL 6 M HCl', value: 'Vinegar-like odour (acetic acid)' },
        { svg: tube(C.reddishBrown, null), label: 'Pinch + 5 drops ferric chloride TS', value: 'Reddish-brown solution' },
        { svg: flame(C.yellow), label: 'Flame test', value: 'Yellow flame (theoretical)' }
      ]
    },
    {
      type: 'table',
      id: 'reasons',
      title: 'Reasons for the important steps',
      page: 'eleven:4-5',
      columns: [{ label: 'Step' }, { label: 'Reason', recall: true }],
      rows: [
        ['Dissolving the carbonate in water', 'A uniform solution, so Na₂CO₃ reacts completely and evenly'],
        ['Filtering before mixing (Büchner funnel)', 'Removes dirt, impurities and undissolved material, giving purer crystals'],
        ['Glacial acetic acid, stirring', 'Supplies acetate to neutralize the carbonate, releasing CO₂; stirring completes the reaction'],
        ['Water bath evaporation, cooling', 'Gentle heat evaporates water without scorching; cooling forms clean crystals; seal against moisture'],
        ['6 M HCl and ferric chloride TS', 'Confirm identity: vinegar odour; deep red/reddish-brown colour']
      ]
    },
    {
      type: 'table',
      id: 'guide',
      title: 'Guide questions',
      page: 'eleven:8-9',
      columns: [{ label: 'Question' }, { label: 'Answer', recall: true }],
      rows: [
        ['Preparation equation', 'Na₂CO₃·H₂O + 2CH₃COOH → 2CH₃COONa + CO₂ + 2H₂O'],
        ['Official description', 'Colourless, transparent crystals or granular crystalline powder; odourless or faint acetous odour; freely soluble in water, sparingly in alcohol'],
        ['Synonyms', 'Sodium ethanoate, acetic acid sodium salt, sodium salt of acetic acid'],
        ['Uses', 'Electrolyte replenisher (sodium source in hyponatremia); systemic and urinary alkalinizer (metabolized to bicarbonate)'],
        ['Products', 'Plasma-Lyte / Normosol-R (fluid and electrolyte replacement); Sodium Acetate Injection (hyponatremia, parenteral nutrition additive)']
      ]
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [{ html: 'Yield: 3.25 g ÷ 124 g/mol = 0.02621 mol × 2 = 0.05242 mol × 136.06 g/mol = <b>7.13 g</b> theoretical; actual 5.95 g, so <b>83.03%</b>.', page: 'eleven:10' }]
    }
  ],
  full: [
    {
      id: 'notes',
      title: 'Preparation, tests and guide questions',
      page: 11,
      groups: [
        ['Background and reasons', [['White, water-soluble, hygroscopic; electrolyte replenisher, urinary alkalizer, IV buffer; made from Na₂CO₃·H₂O and glacial acetic acid.', 'eleven:3'], ['Dissolve 3.25 g in 30 mL; filter with a Büchner funnel to remove impurities.', 'eleven:4'], ['10 mL glacial acetic acid neutralizes the carbonate (CO₂); water-bath evaporation; identity with 6 M HCl and FeCl₃ TS.', 'eleven:5']]],
        ['Identity tests', [['6 M HCl: vinegar-like odour (CH₃COO⁻ + H⁺ → CH₃COOH). FeCl₃ TS: reddish-brown solution (Fe(CH₃COO)₃). Flame: yellow (theoretical).', 'eleven:7']]],
        ['Guide answers', [['Equations; preparation Na₂CO₃·H₂O + 2CH₃COOH → 2CH₃COONa + CO₂ + 2H₂O; official description.', 'eleven:8'], ['Synonyms: sodium ethanoate, acetic acid sodium salt. Uses: electrolyte replenisher; systemic and urinary alkalinizer. Products: Plasma-Lyte/Normosol-R, Sodium Acetate Injection.', 'eleven:9'], ['Filtering removes insoluble impurities. Yield: theoretical 7.13 g, actual 5.95 g, 83.03%.', 'eleven:10']]]
      ]
    }
  ],
  summary: [
    'Sodium acetate: 3.25 g Na₂CO₃·H₂O in 30 mL water, filtered, + 10 mL glacial acetic acid, evaporated on a water bath.',
    'Na₂CO₃·H₂O + 2CH₃COOH → 2CH₃COONa + CO₂ + 2H₂O. Yield 5.95 g of 7.13 g = 83.03%.',
    'Identity: HCl gives vinegar odour; FeCl₃ TS gives reddish-brown; flame yellow.'
  ],
  rapid: [
    ['Starting materials for sodium acetate', 'Monohydrated sodium carbonate and glacial acetic acid', 'eleven:3'],
    ['Sodium acetate + ferric chloride TS', 'Reddish-brown solution', 'eleven:7'],
    ['Synonym of sodium acetate', 'Sodium ethanoate', 'eleven:9'],
    ['Percent yield of sodium acetate', '83.03% (5.95 g of 7.13 g)', 'eleven:10']
  ],
  questions: [
    ['lab3-sa-start', 'r', 'eleven:3', 'Sodium acetate is prepared by reacting monohydrated sodium carbonate with:', ['Glacial acetic acid', 'Stated in the background (Ex. 11 slide 3).'], ['Hydrochloric acid', 'HCl is used for boric acid (Ex. 10 p. 8).'], ['Citric acid', 'Citric acid is used for sodium citrate (Ex. 12 p. 2).'], ['Calcium chloride', 'CaCl₂ is used for calcium carbonate (Ex. 14 p. 4).']],
    ['lab3-sa-filter', 'r', 'eleven:10', 'The sodium carbonate solution is filtered before mixing to:', ['Remove insoluble impurities so the product is purer', 'Stated in the guide answer (Ex. 11 slide 10).'], ['Release CO₂', 'CO₂ is released when acetic acid is added (Ex. 11 slide 5).'], ['Dry the crystals', 'Evaporation on a water bath dries the product (Ex. 11 slide 5).'], ['Test for chloride', 'The reason given is removing impurities (Ex. 11 slide 10).']],
    ['lab3-sa-hcl', 'r', 'eleven:7', 'Sodium acetate with 6 M HCl gives:', ['A vinegar-like odour', 'Stated in the identity tests (Ex. 11 slide 7).'], ['A green flame', 'That is boric acid with methanol (Ex. 10 p. 10).'], ['A white precipitate', 'The result is a vinegar odour (Ex. 11 slide 7).'], ['A rotten-egg odour', 'That is H₂S (Ex. 6 p. 14).']],
    ['lab3-sa-fecl3', 'r', 'eleven:7', 'Sodium acetate with ferric chloride TS gives:', ['A reddish-brown solution', 'Stated in the identity tests (Ex. 11 slide 7).'], ['A blood-red solution', 'Blood red is thiocyanate (Ex. 8 p. 5).'], ['A deep blue solution', 'Deep blue is the chromate test (Ex. 6 p. 9).'], ['A white precipitate', 'The result is a reddish-brown solution (Ex. 11 slide 7).']],
    ['lab3-sa-waterbath', 'r', 'eleven:5', 'The sodium acetate solution is evaporated on a water bath because it:', ['Gives gentle, controlled heat without scorching or decomposing the product', 'Stated in the reasons (Ex. 11 slide 5).'], ['Keeps the temperature at 60 °C for precipitation', 'That is calcium carbonate (Ex. 14 p. 5).'], ['Supplies acetate ions', 'Glacial acetic acid supplies acetate (Ex. 11 slide 5).'], ['Removes chloride', 'The reason given is gentle heating (Ex. 11 slide 5).']],
    ['lab3-sa-use', 'r', 'eleven:9', 'A therapeutic use of sodium acetate is:', ['Systemic and urinary alkalinizing agent', 'Stated in the guide answer (Ex. 11 slide 9).'], ['Osmotic laxative', 'That is magnesia magma (Ex. 15 p. 15).'], ['Anticoagulant', 'That is sodium citrate (Ex. 12 p. 10).'], ['Radiopaque contrast medium', 'That is barium sulfate (Ex. 4 p. 17).']],
    ['lab3-sa-yield', 'r', 'eleven:10', 'The percent yield of sodium acetate obtained in the experiment was:', ['83.03%', 'Stated in the yield calculation (Ex. 11 slide 10).'], ['60.98%', 'That is calcium carbonate (Ex. 14 p. 11).'], ['100%', 'The report gives 83.03% (Ex. 11 slide 10).'], ['8.11%', '8.11 g is boric acid’s theoretical yield (Ex. 10 p. 15).']]
  ]
};
