/* 2.2 Sodium acetate. Source: Exercise 11 post-lab report (a PowerPoint, cited by slide): slides 3 (background), 4–5 (reasons),
 * 7 (identity tests), 8–10 (guide questions, yield). The conclusion slide (11) has no text. */
import { tube, gas, flame, crystals, C } from '../../../../lib/figures-lab.mjs';

export default {
  slug: 'sodium-acetate',
  number: '2.2',
  title: 'Sodium acetate',
  pages: [11, 11],
  intro: { html: 'Sodium acetate (CH₃COONa) is a white, highly water-soluble, <b>hygroscopic</b> crystalline solid. It is prepared by reacting <b>monohydrated sodium carbonate</b> with <b>glacial acetic acid</b>, and is used as an electrolyte replenisher, urinary alkalizing agent and IV buffering agent.', page: 'eleven:3' },
  quick: [
    {
      type: 'equations',
      id: 'equations',
      title: 'Equations',
      groups: [
        {
          label: "Preparation",
          rows: [
            { eq: "Na₂CO₃·H₂O + 2CH₃COOH → 2CH₃COONa + CO₂↑ + 2H₂O", what: "Sodium carbonate and acetic acid give sodium acetate", page: "eleven:8" }
          ]
        },
        {
          label: "Identity tests",
          rows: [
            { eq: "CH₃COONa (s) → Na⁺ (aq) + CH₃COO⁻ (aq)", what: "Sodium acetate dissolves", page: "eleven:8" },
            { eq: "CH₃COO⁻ (aq) + H⁺ (aq) → CH₃COOH (aq)", what: "6 M HCl: vinegar-like odour", page: "eleven:8" },
            { eq: "Fe³⁺ (aq) + 3CH₃COO⁻ (aq) → Fe(CH₃COO)₃ (aq)", what: "Ferric chloride TS: reddish-brown solution", page: "eleven:8" },
            { eq: "Na⁺ → yellow flame", what: "Flame test (theoretical)", page: "eleven:7" }
          ]
        }
      ]
    },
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
    ['lab3-sa-filter', 'u', 'eleven:10', 'The sodium carbonate solution is filtered before mixing to:', ['Remove insoluble impurities so the product is purer', 'Stated in the guide answer (Ex. 11 slide 10).'], ['Release CO₂', 'CO₂ is released when acetic acid is added (Ex. 11 slide 5).'], ['Dry the crystals', 'Evaporation on a water bath dries the product (Ex. 11 slide 5).'], ['Test for chloride', 'The reason given is removing impurities (Ex. 11 slide 10).']],
    ['lab3-sa-hcl', 'r', 'eleven:7', 'Sodium acetate with 6 M HCl gives:', ['A vinegar-like odour', 'Stated in the identity tests (Ex. 11 slide 7).'], ['A green flame', 'That is boric acid with methanol (Ex. 10 p. 10).'], ['A white precipitate', 'The result is a vinegar odour (Ex. 11 slide 7).'], ['A rotten-egg odour', 'That is H₂S (Ex. 6 p. 14).']],
    ['lab3-sa-fecl3', 'r', 'eleven:7', 'Sodium acetate with ferric chloride TS gives:', ['A reddish-brown solution', 'Stated in the identity tests (Ex. 11 slide 7).'], ['A blood-red solution', 'Blood red is thiocyanate (Ex. 8 p. 5).'], ['A deep blue solution', 'Deep blue is the chromate test (Ex. 6 p. 9).'], ['A white precipitate', 'The result is a reddish-brown solution (Ex. 11 slide 7).']],
    ['lab3-sa-waterbath', 'u', 'eleven:5', 'The sodium acetate solution is evaporated on a water bath because it:', ['Gives gentle, controlled heat without scorching or decomposing the product', 'Stated in the reasons (Ex. 11 slide 5).'], ['Keeps the temperature at 60 °C for precipitation', 'That is calcium carbonate (Ex. 14 p. 5).'], ['Supplies acetate ions', 'Glacial acetic acid supplies acetate (Ex. 11 slide 5).'], ['Removes chloride', 'The reason given is gentle heating (Ex. 11 slide 5).']],
    ['lab3-sa-use', 'r', 'eleven:9', 'A therapeutic use of sodium acetate is:', ['Systemic and urinary alkalinizing agent', 'Stated in the guide answer (Ex. 11 slide 9).'], ['Osmotic laxative', 'That is magnesia magma (Ex. 15 p. 15).'], ['Anticoagulant', 'That is sodium citrate (Ex. 12 p. 10).'], ['Eye wash', 'That is boric acid (Ex. 10 p. 16).']],
    ['lab3-sa-yield', 'r', 'eleven:10', 'The percent yield of sodium acetate obtained in the experiment was:', ['83.03%', 'Stated in the yield calculation (Ex. 11 slide 10).'], ['60.98%', 'That is calcium carbonate (Ex. 14 p. 11).'], ['100%', 'The report gives 83.03% (Ex. 11 slide 10).'], ['8.11%', '8.11 g is boric acid’s theoretical yield (Ex. 10 p. 15).']],
    ['lab3-sa-ap-yield', 'ap', 'eleven:10', '3.25 g of Na₂CO₃·H₂O (124 g/mol) gives 2 mol of sodium acetate (136.06 g/mol) per mole. The theoretical yield is:', ['7.13 g', '3.25 ÷ 124 = 0.02621 mol × 2 = 0.05242 mol × 136.06 = 7.13 g (Ex. 11 slide 10).'], ['3.57 g', 'This leaves out the 1:2 mole ratio (Ex. 11 slide 10).'], ['5.95 g', '5.95 g is the actual yield (Ex. 11 slide 10).'], ['0.0524 g', '0.0524 is the number of moles, not grams (Ex. 11 slide 10).']],
    ['lab3-sa-ap-id', 'ap', 'eleven:7', 'A pinch of a white salt gives a vinegar-like odour with 6 M HCl and a reddish-brown colour with ferric chloride TS. The salt is most likely:', ['Sodium acetate', 'These are its identity tests (Ex. 11 slide 7).'], ['Boric acid', 'Boric acid gives a green flame with methanol (Ex. 10 p. 10).'], ['Precipitated calcium carbonate', 'It fizzes with HCl, giving CO₂ (Ex. 14 p. 8).'], ['Sodium citrate', 'It is tested with calcium chloride TS (Ex. 12 p. 7).']],
    ['lab3-sa-ap-use', 'ap', 'eleven:9', 'A patient has hyponatremia and needs a sodium source. Which lab-prepared compound is used as an electrolyte replenisher?', ['Sodium acetate', 'It is an electrolyte replenisher, a sodium source in hyponatremia (Ex. 11 slides 8-9).'], ['Potassium bitartrate', 'It is a mild laxative (Ex. 13 p. 12).'], ['Boric acid', 'It is used in eye wash (Ex. 10 p. 16).'], ['Magnesia magma', 'It is an antacid and laxative (Ex. 15 p. 15).']],
    ['lab3-sa-ev-flame', 'ev', 'eleven:5', 'To save time, a student evaporates the sodium acetate solution over a direct flame instead of a water bath. The best judgment is:', ['Poor: the water bath gives gentle heat that evaporates water without scorching', 'This is why the water bath is used (Ex. 11 slide 5).'], ['Better: a direct flame gives purer crystals', 'Strong direct heat risks scorching (Ex. 11 slide 5).'], ['No difference, since only water is removed', 'The water bath protects the product from scorching (Ex. 11 slide 5).'], ['Poor, because a flame releases CO₂ from the product', 'CO₂ is released when acetic acid is added (Ex. 11 slide 5).']],
    ['lab3-sa-ev-filter', 'ev', 'eleven:4', 'A student skips filtering the sodium carbonate solution before adding acetic acid. The most likely effect is:', ['Dirt and undissolved material end up in the crystals, lowering purity', 'Filtering first gives purer crystals (Ex. 11 slide 4).'], ['No CO₂ is released when acetic acid is added', 'CO₂ comes from the carbonate reacting with acid (Ex. 11 slide 5).'], ['The crystals come out purer', 'Filtering is what improves purity (Ex. 11 slide 4).'], ['The acetic acid no longer reacts', 'The acid still neutralizes the carbonate (Ex. 11 slide 5).']]
  ]
};
