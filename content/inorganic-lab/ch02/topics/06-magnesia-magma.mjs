/* 2.6 Magnesia magma. Source: Exercise 15 post-lab report, pages 2 (introduction), 3–8 (reasons), 10–11 (steps), 12 (identity test),
 * 13–16 (guide questions; 13–14 are handwritten images), 17–18 (conclusion, recommendations). The report gives no yield. */
import { tube, gas, bottle, C } from '../../../../lib/figures-lab.mjs';

export default {
  slug: 'magnesia-magma',
  number: '2.6',
  title: 'Magnesia magma',
  pages: [15, 15],
  intro: { html: 'Magnesia magma, <b>Milk of Magnesia</b>, is an aqueous suspension of <b>magnesium hydroxide</b>, Mg(OH)₂: white, odourless and alkaline. Mg(OH)₂ is only slightly soluble in water. It is used as an <b>antacid</b> and an <b>osmotic laxative</b>.', page: 'fifteen:2' },
  quick: [
    {
      type: 'equations',
      id: 'equations',
      title: 'Equations',
      groups: [
        {
          label: "Preparation",
          rows: [
            { eq: "MgSO₄ (aq) + 2NaOH (aq) → Mg(OH)₂ (s) + Na₂SO₄ (aq)", what: "Magnesium sulfate and sodium hydroxide give magnesium hydroxide", page: "fifteen:14" }
          ]
        },
        {
          label: "Tests",
          rows: [
            { eq: "Mg(OH)₂ (s) + 2HCl (aq) → MgCl₂ (aq) + 2H₂O (l)", what: "Magnesium hydroxide with HCl", page: "fifteen:13" },
            { eq: "MgCl₂ (aq) + Na₂CO₃ (aq) → MgCO₃ (s) + 2NaCl (aq)", what: "Magnesium chloride with sodium carbonate", page: "fifteen:13" },
            { eq: "Mg²⁺ (aq) + CO₃²⁻ (aq) → MgCO₃ (s)", what: "Net ionic equation of the identification test", page: "fifteen:13" }
          ]
        }
      ]
    },
    {
      type: 'numbers',
      id: 'key-numbers',
      items: [
        { n: '7.5 g', label: 'MgSO₄ in 40 mL distilled water', page: 'fifteen:10' },
        { n: '2.5 g', label: 'NaOH in 12.5 mL water', page: 'fifteen:10' },
        { n: '30 min', label: 'continued boiling after mixing', page: 'fifteen:10' },
        { n: '~5×', label: 'its volume of hot water added', page: 'fifteen:11' }
      ]
    },
    {
      type: 'flow',
      id: 'steps',
      title: 'Procedure',
      page: 'fifteen:10-11',
      steps: [
        { title: 'Dissolve', text: '7.5 g magnesium sulfate in 40 mL water; filter; heat to boiling.' },
        { title: 'Add base', text: 'Dissolve 2.5 g NaOH in 12.5 mL water; add slowly to the boiling MgSO₄ with constant stirring.' },
        { title: 'Boil', text: 'Keep the volume with distilled water; boil 30 minutes.' },
        { title: 'Wash', text: 'Transfer; add about 5 times its volume of hot water; stir; let settle; decant.' },
        { title: 'Finish', text: 'Evaporate the rest; place in a blue glass container; label.' }
      ]
    },
    {
      type: 'figureGrid',
      id: 'tests',
      title: 'Identity test and storage',
      page: 'fifteen:12-17',
      cols: 3,
      items: [
        { svg: gas(null), label: 'Pinch + 2 mL 6 M HCl', value: 'Product dissolves (Mg(OH)₂ + 2HCl → MgCl₂ + 2H₂O)' },
        { svg: tube(null, C.white), label: 'Then 10 drops Na₂CO₃ solution', value: 'White precipitate with effervescence (MgCO₃)' },
        { svg: bottle(C.white), label: 'Storage', value: 'Tight blue glass container; protect from freezing; “Shake Well Before Use”' }
      ],
      caption: 'Simplified drawings. The result is from the conclusion; see the source note.'
    },
    {
      type: 'table',
      id: 'reasons',
      title: 'Reasons for the important steps',
      page: 'fifteen:3-8',
      columns: [{ label: 'Step' }, { label: 'Reason', recall: true }],
      rows: [
        ['Filtering the MgSO₄ solution', 'Removes insoluble impurities'],
        ['Adding NaOH slowly, stirring', 'Uniform precipitation of Mg(OH)₂; even distribution of reactants'],
        ['Heating', 'Promotes the reaction and lets the precipitate develop'],
        ['Washing with hot water', 'Removes soluble impurities, especially the sodium sulfate by-product'],
        ['Settling before decanting', 'Mg(OH)₂ collects at the bottom, so the liquid with impurities can be poured off'],
        ['Concentrating to a smaller volume', 'Removes excess water to reach the magma’s consistency']
      ]
    },
    {
      type: 'table',
      id: 'guide',
      title: 'Guide questions',
      page: 'fifteen:13-16',
      columns: [{ label: 'Question' }, { label: 'Answer', recall: true }],
      rows: [
        ['Synonyms', 'Milk of Magnesia, Magnesium Hydroxide Suspension, Magma Magnesiae'],
        ['Uses', 'Antacid (hyperacidity, heartburn, indigestion); osmotic laxative (retains water in the intestines)'],
        ['Why citric acid is sometimes added', 'Improves taste and modifies pH; too much neutralizes Mg(OH)₂ and lowers alkalinity'],
        ['Bottling and storage', 'Tightly closed blue glass, room temperature, protected from freezing and from CO₂ (which forms MgCO₃); label “Shake Well Before Use”']
      ]
    },
    {
      type: 'booknote',
      html: 'The identity-test slide shows the result as “Green flame”, but the test uses HCl and sodium carbonate, not a flame, and the conclusion (page 17) reports a white precipitate with effervescence.',
      page: 'fifteen:12'
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [{ html: 'Atmospheric <b>CO₂</b> can turn Mg(OH)₂ into <b>magnesium carbonate</b>, so the container must be tightly closed.', page: 'fifteen:16' }]
    }
  ],
  full: [
    {
      id: 'notes',
      title: 'Preparation, tests and guide questions',
      page: 15,
      groups: [
        ['Introduction', [['Milk of Magnesia: aqueous Mg(OH)₂ suspension, white, odourless, alkaline; slightly soluble; antacid and osmotic laxative.', 'fifteen:2']]],
        ['Reasons', [['Filter MgSO₄ (impurities); add NaOH slowly with stirring; heat; wash with hot water (sodium sulfate); settle then decant; concentrate.', 'fifteen:3-8']]],
        ['Procedure and identity', [['7.5 g MgSO₄ in 40 mL, filtered and boiled; 2.5 g NaOH in 12.5 mL added slowly; boil 30 minutes keeping the volume.', 'fifteen:10'], ['Add about 5 volumes of hot water, stir, settle, decant; evaporate; blue glass container; label.', 'fifteen:11'], ['Identity: pinch + 2 mL 6 M HCl, then 10 drops Na₂CO₃ solution.', 'fifteen:12']]],
        ['Guide answers', [['Mg(OH)₂ + 2HCl → MgCl₂ + 2H₂O; MgCl₂ + Na₂CO₃ → MgCO₃ + 2NaCl; net Mg²⁺ + CO₃²⁻ → MgCO₃.', 'fifteen:13'], ['MgSO₄ + 2NaOH → Mg(OH)₂ + Na₂SO₄.', 'fifteen:14'], ['Synonyms: Milk of Magnesia, Magnesium Hydroxide Suspension, Magma Magnesiae. Uses: antacid, osmotic laxative.', 'fifteen:15'], ['Citric acid for taste and pH; blue glass, no freezing, no CO₂, “Shake Well Before Use”.', 'fifteen:16']]],
        ['Conclusion', [['White precipitate with effervescence supported magnesium. Recommendations: PPE, accurate measuring, purification, cleanliness, record yield, proper storage and labels.', 'fifteen:17-18']]]
      ]
    }
  ],
  summary: [
    'Magnesia magma (Milk of Magnesia) = Mg(OH)₂ suspension: MgSO₄ + 2NaOH → Mg(OH)₂ + Na₂SO₄.',
    '7.5 g MgSO₄ in 40 mL, boiled; 2.5 g NaOH in 12.5 mL added slowly; boil 30 min; wash with ~5 volumes of hot water; settle and decant.',
    'Identity: HCl then Na₂CO₃ gives white MgCO₃ with effervescence. Store in tight blue glass, no freezing, “Shake Well Before Use”.'
  ],
  rapid: [
    ['Other name of magnesia magma', 'Milk of Magnesia', 'fifteen:2'],
    ['Preparation equation for magnesia magma', 'MgSO₄ + 2NaOH → Mg(OH)₂ + Na₂SO₄', 'fifteen:14'],
    ['Why the precipitate is washed with hot water', 'To remove soluble impurities, especially sodium sulfate', 'fifteen:6'],
    ['Why citric acid is sometimes added', 'To improve taste and modify pH', 'fifteen:16']
  ],
  questions: [
    ['lab3-mm-name', 'r', 'fifteen:2', 'Magnesia magma is commonly known as:', ['Milk of Magnesia', 'Stated in the introduction (Ex. 15 p. 2).'], ['Cream of tartar', 'That is potassium bitartrate (Ex. 13 p. 2).'], ['Precipitated chalk', 'That is calcium carbonate (Ex. 14 p. 10).'], ['Boracic acid', 'That is boric acid (Ex. 10 p. 13).']],
    ['lab3-mm-eq', 'r', 'fifteen:14', 'The balanced equation for preparing magnesia magma is:', ['MgSO₄ + 2NaOH → Mg(OH)₂ + Na₂SO₄', 'Stated in the guide answer (Ex. 15 p. 14).'], ['MgCl₂ + Na₂CO₃ → MgCO₃ + 2NaCl', 'That is the identity test (Ex. 15 p. 13).'], ['Na₂CO₃·H₂O + CaCl₂ → CaCO₃ + 2NaCl + H₂O', 'That is calcium carbonate (Ex. 14 p. 9).'], ['Mg(OH)₂ + 2HCl → MgCl₂ + 2H₂O', 'That is the first identity step (Ex. 15 p. 13).']],
    ['lab3-mm-hotwater', 'r', 'fifteen:6', 'The magnesium hydroxide precipitate is washed with hot water to remove:', ['Soluble impurities, especially sodium sulfate', 'Stated in the reasons (Ex. 15 p. 6).'], ['Sodium chloride', 'NaCl is the by-product in other preparations (Ex. 14 p. 5).'], ['Excess magnesium hydroxide', 'Mg(OH)₂ is the product (Ex. 15 p. 6).'], ['Citric acid', 'The reason given is sodium sulfate (Ex. 15 p. 6).']],
    ['lab3-mm-naoh', 'u', 'fifteen:4', 'Sodium hydroxide is added slowly with constant stirring to:', ['Promote uniform precipitation of magnesium hydroxide', 'Stated in the reasons (Ex. 15 p. 4).'], ['Remove sodium sulfate', 'Hot-water washing does that (Ex. 15 p. 6).'], ['Improve the taste', 'Citric acid is for taste (Ex. 15 p. 16).'], ['Prevent freezing', 'Storage protects from freezing (Ex. 15 p. 16).']],
    ['lab3-mm-store', 'r', 'fifteen:16', 'Magnesia magma should be stored in:', ['A tightly closed blue glass container, protected from freezing', 'Stated in the guide answer (Ex. 15 p. 16).'], ['An open beaker', 'It must be tightly closed against CO₂ (Ex. 15 p. 16).'], ['A freezer', 'It must be protected from freezing (Ex. 15 p. 16).'], ['A container labeled “Do not shake”', 'The label says “Shake Well Before Use” (Ex. 15 p. 16).']],
    ['lab3-mm-co2', 'u', 'fifteen:16', 'Protecting magnesia magma from atmospheric carbon dioxide prevents:', ['Conversion of magnesium hydroxide into magnesium carbonate', 'Stated in the guide answer (Ex. 15 p. 16).'], ['Freezing', 'Freezing is a separate storage concern (Ex. 15 p. 16).'], ['Formation of sodium sulfate', 'Sodium sulfate forms in the preparation (Ex. 15 p. 14).'], ['Loss of the blue colour', 'The reason given is magnesium carbonate formation (Ex. 15 p. 16).']],
    ['lab3-mm-citric', 'u', 'fifteen:16', 'Citric acid is sometimes added to magnesia magma to:', ['Improve the taste and modify the pH', 'Stated in the guide answer (Ex. 15 p. 16).'], ['Increase its alkalinity', 'Too much citric acid lowers alkalinity (Ex. 15 p. 16).'], ['Precipitate the magnesium', 'NaOH precipitates Mg(OH)₂ (Ex. 15 p. 14).'], ['Prevent freezing', 'The reason given is taste and pH (Ex. 15 p. 16).']],
    ['lab3-mm-an-wash', 'an', 'fifteen:7', 'Washing magnesia magma with hot water and letting it settle before decanting work together to:', ['Pour off soluble impurities, mainly sodium sulfate, while Mg(OH)₂ stays at the bottom', 'Hot water dissolves the impurities; settling lets the liquid be poured off (Ex. 15 pp. 6-7).'], ['Dissolve the Mg(OH)₂ so it can be filtered', 'Mg(OH)₂ is the precipitate that settles (Ex. 15 p. 7).'], ['Turn the product into magnesium carbonate', 'MgCO₃ forms from atmospheric CO₂, which storage avoids (Ex. 15 p. 16).'], ['Concentrate the magma to its final consistency', 'That is the later concentrating step (Ex. 15 p. 8).']]
  ]
};
