/* 1.1 Group I anions. Source: Exercise 6 post-lab report, pages 3 (background), 4–6 (reasons), 8–12 (results),
 * 13–15 (guide questions, slide images), 16 (conclusion). */
import { tube, gas, C } from '../../../../lib/figures-lab.mjs';

export default {
  slug: 'group-1-anions',
  number: '1.1',
  title: 'Group I anions: carbonate to sulfide',
  pages: [6, 6],
  intro: { html: 'Exercise 6 identifies <b>carbonate, chromate, sulfite, oxalate and sulfide</b>. Each reacts with specific reagents to give a characteristic precipitate, a gas or a colour change.', page: 'six:3' },
  quick: [
    {
      type: 'equations',
      id: 'equations',
      title: 'Equations',
      groups: [
        {
          label: "Carbonate · CO₃²⁻",
          rows: [
            { eq: "CO₃²⁻ + Ba²⁺ → BaCO₃↓", what: "Barium chloride: white precipitate", page: "six:8" },
            { eq: "CO₃²⁻ + Ba²⁺ + 2H⁺ → Ba²⁺ + H₂O + CO₂↑", what: "6 M HCl on the residue: the precipitate dissolves", page: "six:8" },
            { eq: "CO₂ + CO₃²⁻ + H₂O → 2HCO₃⁻", what: "Phenolphthalein TS: pink solution", page: "six:8" }
          ]
        },
        {
          label: "Chromate · CrO₄²⁻",
          rows: [
            { eq: "2CrO₄²⁻ + 2H⁺ ⇌ Cr₂O₇²⁻ + H₂O", what: "6 M nitric acid: yellow-orange solution", page: "six:9" },
            { eq: "Cr₂O₇²⁻ + 3H₂O₂ + 8H⁺ → 2Cr³⁺ + 3O₂↑ + 7H₂O", what: "3% hydrogen peroxide: deep blue solution", page: "six:9", note: "This equation ends in Cr³⁺. The guide answer gives the deep blue as chromium(VI) peroxide, CrO(O₂)₂ or CrO₅ (page 13)." }
          ]
        },
        {
          label: "Sulfite · SO₃²⁻",
          rows: [
            { eq: "BaSO₃ (s) + 2H → Ba²⁺ + SO₂↑ + H₂O", what: "Barium chloride, then 6 M HCl: precipitate dissolves, SO₂ gas evolves", page: "six:10", note: "Printed as “2H” with no charge; the acid supplies H⁺." },
            { eq: "BaSO₃ (s) + H₂O₂ (aq) → BaSO₄ (s) + H₂O (l)", what: "Then 3% hydrogen peroxide: white precipitate", page: "six:10" }
          ]
        },
        {
          label: "Oxalate · C₂O₄²⁻",
          rows: [
            { eq: "(COO)₂²⁻ + Ca²⁺ → (COO)₂↓", what: "Calcium chloride, then 6 M acetic acid: white precipitate", page: "six:11", note: "The printed product, (COO)₂, has no calcium; the white precipitate is calcium oxalate." },
            { eq: "(COO)₂ → H₂O + CO↑ + CO₂", what: "Washed precipitate, 3 M sulfuric acid, boiled", page: "six:11" },
            { eq: "5(COO)₂²⁻ + 2MnO₂ + 4H⁺ → 2Mn²⁺ + 10CO₂↑ + 2H₂O", what: "0.02 M potassium permanganate: black precipitate", page: "six:11", note: "The reagent added is permanganate (KMnO₄), but the equation prints MnO₂." }
          ]
        },
        {
          label: "Sulfide · S²⁻",
          rows: [
            { eq: "S²⁻ + 2H⁺ → H₂S↑", what: "3 M sulfuric acid: H₂S gas, rotten-egg odour", page: "six:12" },
            { eq: "S²⁻ + 2Ag⁺ → Ag₂S↑", what: "0.1 M silver nitrate: black precipitate", page: "six:12", note: "Ag₂S is marked as a gas (↑), yet the result is a black precipitate." }
          ]
        }
      ]
    },
    {
      type: 'figureGrid',
      id: 'results',
      title: 'Positive results',
      page: 'six:8-12',
      cols: 3,
      items: [
        { svg: tube(null, C.white), label: 'CO₃²⁻ + 1 M BaCl₂', value: 'White precipitate, BaCO₃ (dissolves in HCl, giving CO₂)' },
        { svg: tube(C.deepBlue, null), label: 'CrO₄²⁻ + 6 M HNO₃, then 3% H₂O₂', value: 'Yellow-orange, then a deep blue solution' },
        { svg: tube(null, C.white), label: 'SO₃²⁻ + BaCl₂ + HCl + 3% H₂O₂', value: 'White precipitate, BaSO₄' },
        { svg: tube(null, C.white), label: 'C₂O₄²⁻ + 1 M CaCl₂', value: 'White precipitate' },
        { svg: gas(null), label: 'S²⁻ + 3 M H₂SO₄', value: 'H₂S gas, rotten-egg odour' },
        { svg: tube(null, C.black), label: 'S²⁻ + 0.1 M AgNO₃', value: 'Black precipitate, Ag₂S' }
      ],
      caption: 'Simplified drawings.'
    },
    {
      type: 'table',
      id: 'reasons',
      title: 'Reasons for the important steps',
      page: 'six:4-6',
      columns: [{ label: 'Step' }, { label: 'Reason', recall: true }],
      rows: [
        ['1 M BaCl₂ (carbonate, sulfite)', 'Precipitates them as insoluble white barium salts'],
        ['6 M HCl on the precipitate', 'Dissolves it: carbonate releases CO₂; sulfite releases pungent SO₂'],
        ['3% H₂O₂ after acidifying (sulfite)', 'Oxidizes sulfite to sulfate; BaSO₄ is insoluble even in strong acid, a permanent white precipitate'],
        ['Acidified KMnO₄ (oxalate)', 'Oxidizes oxalate to CO₂; loss of the purple colour confirms a reducing anion'],
        ['3 M H₂SO₄ and 0.1 M AgNO₃ (sulfide)', 'Acid releases H₂S (rotten egg); Ag⁺ gives black Ag₂S'],
        ['Wafting', 'Smell vapours by fanning them toward the nose, not inhaling concentrated fumes']
      ]
    },
    {
      type: 'table',
      id: 'h2s',
      title: 'Guide question: precipitates with hydrogen sulfide',
      page: 'six:14',
      columns: [{ label: 'Ion' }, { label: 'Precipitate', recall: true }],
      rows: [
        ['Manganese, Mn²⁺', 'Flesh/light pink, MnS'],
        ['Cadmium, Cd²⁺', 'Yellow, CdS'],
        ['Zinc, Zn²⁺', 'White, ZnS'],
        ['Silver, Ag⁺', 'Black, Ag₂S']
      ]
    },
    {
      type: 'table',
      id: 'mgso4',
      title: 'Guide question: MgSO₄ tells carbonate from hydrogen carbonate',
      page: 'six:15',
      columns: [{ label: 'Ion' }, { label: 'With MgSO₄', recall: true }],
      rows: [
        ['Carbonate, CO₃²⁻', 'White precipitate immediately, in the cold (MgCO₃)'],
        ['Hydrogen carbonate, HCO₃⁻', 'No precipitate in the cold; white precipitate on boiling (2HCO₃⁻ → CO₃²⁻ + H₂O + CO₂, then MgCO₃)']
      ]
    },
    {
      type: 'hook',
      items: ['Chromate’s blue: “<b>Per</b>oxide makes it <b>pur</b>ely blue” = chromium(VI) peroxide, CrO(O₂)₂ or CrO₅.']
    },
    {
      type: 'booknote',
      html: 'The oxalate results record a “black precipitate” after 0.02 M KMnO₄, but the reasons slide (page 5) says the positive sign is decolorization (the purple colour disappearing). The sulfide reason also labels 3 M H₂SO₄ “(Hydrogen peroxide)” (page 6).',
      page: 'six:11'
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'BaSO₃ dissolves in HCl; <b>BaSO₄</b> (after H₂O₂) does not, so its white precipitate stays.', page: 'six:5' },
        { html: 'Sulfur odours: <b>rotten egg</b> = H₂S; <b>sharp, choking burning sulfur</b> = SO₂.', page: 'six:14' }
      ]
    }
  ],
  full: [
    {
      id: 'results-notes',
      title: 'Results and equations',
      page: 6,
      groups: [
        ['Carbonate', [['0.5 mL sample + 0.5 mL 1 M BaCl₂: white BaCO₃; centrifuge and discard the supernatant; 0.5 mL 6 M HCl dissolves it (CO₂). With 3 drops phenolphthalein TS: pink solution.', 'six:8']]],
        ['Chromate', [['0.5 mL 6 M HNO₃: yellow-orange (2CrO₄²⁻ + 2H⁺ ⇌ Cr₂O₇²⁻ + H₂O). 5 drops 3% H₂O₂: deep blue solution.', 'six:9']]],
        ['Sulfite', [['BaCl₂ then HCl: the white precipitate dissolves and SO₂ evolves. With 3% H₂O₂: white BaSO₄ (BaSO₃ + H₂O₂ → BaSO₄ + H₂O).', 'six:10']]],
        ['Oxalate', [['0.5 mL 1 M CaCl₂: white precipitate. Washed, taken up with 3 M H₂SO₄ and 6 M acetic acid, boiled 2 minutes, then 1–2 drops 0.02 M KMnO₄.', 'six:11']]],
        ['Sulfide', [['0.5 mL 3 M H₂SO₄: H₂S gas with a rotten-egg odour (use wafting). 2 drops 0.1 M AgNO₃: black Ag₂S.', 'six:12']]]
      ]
    },
    {
      id: 'guide',
      title: 'Background, guide questions and conclusion',
      page: 6,
      groups: [
        ['Background and reasons', [['Anions are negatively charged ions identified by precipitates, gas evolution or colour changes.', 'six:3'], ['BaCl₂ precipitates carbonate and sulfite; HCl dissolves the precipitates, giving CO₂ or pungent SO₂.', 'six:4'], ['H₂O₂ oxidizes sulfite to sulfate; acidified KMnO₄ is decolorized by oxalate.', 'six:5'], ['H₂SO₄ releases H₂S; AgNO₃ gives black Ag₂S; wafting is the safe way to smell vapours.', 'six:6']]],
        ['Guide answers', [['Blue colour in the chromate test: chromium(VI) peroxide, CrO(O₂)₂ or CrO₅. H₂S as a reducing agent: 2KMnO₄ + 5H₂S + 3H₂SO₄ → 2MnSO₄ + 5S + K₂SO₄ + 8H₂O; K₂Cr₂O₇ + 3H₂S + 4H₂SO₄ → Cr₂(SO₄)₃ + 3S + K₂SO₄ + 7H₂O.', 'six:13'], ['H₂S precipitates: MnS flesh/light pink, CdS yellow, ZnS white, Ag₂S black. Odour: rotten egg (H₂S) or sharp, choking burning sulfur (SO₂).', 'six:14'], ['MgSO₄: carbonate gives a white precipitate at once in the cold; hydrogen carbonate only on boiling.', 'six:15']]],
        ['Conclusion', [['All five anions were recognized by colour changes, precipitates and gases. Recommendations: record observations at once, dispose of heavy metals properly, wear full PPE.', 'six:16']]]
      ]
    }
  ],
  summary: [
    'Group I anions here: carbonate, chromate, sulfite, oxalate, sulfide.',
    'BaCl₂ gives white BaCO₃/BaSO₃; HCl releases CO₂ or SO₂; H₂O₂ turns sulfite into permanent white BaSO₄.',
    'Chromate + HNO₃ + H₂O₂ = deep blue (CrO(O₂)₂/CrO₅). Oxalate decolorizes acidified KMnO₄. Sulfide: H₂S rotten egg, black Ag₂S.',
    'MgSO₄: carbonate precipitates in the cold; hydrogen carbonate only on boiling.'
  ],
  rapid: [
    ['Compound giving the blue colour in the chromate test', 'Chromium(VI) peroxide, CrO(O₂)₂ or CrO₅', 'six:13'],
    ['Why H₂O₂ is added in the sulfite test', 'It oxidizes sulfite to sulfate; BaSO₄ stays insoluble in strong acid', 'six:5'],
    ['Sulfide with AgNO₃', 'Black precipitate of Ag₂S', 'six:12'],
    ['Odour of H₂S', 'Rotten egg', 'six:14'],
    ['Colour of MnS with H₂S', 'Flesh/light pink', 'six:14']
  ],
  questions: [
    ['lab2-a1-blue', 'u', 'six:13', 'The blue colour in the confirmatory test for chromate is due to:', ['Chromium(VI) peroxide, CrO(O₂)₂ or CrO₅', 'Stated in the guide answer (Ex. 6 p. 13).'], ['Dichromate, Cr₂O₇²⁻', 'Dichromate is the yellow-orange step (Ex. 6 p. 9).'], ['[Fe(NO)]²⁺', 'That is the brown ring (Ex. 9 p. 10).'], ['[FeSCN]²⁺', 'That is the blood-red thiocyanate complex (Ex. 8 p. 5).']],
    ['lab2-a1-h2o2', 'u', 'six:5', 'In the sulfite test, 3% H₂O₂ is added because it:', ['Oxidizes sulfite to sulfate, which forms BaSO₄ that is insoluble in strong acid', 'Stated in the reasons (Ex. 6 p. 5).'], ['Reduces sulfite to sulfide', 'H₂O₂ acts as an oxidizing agent (Ex. 6 p. 5).'], ['Releases CO₂', 'CO₂ comes from carbonate with HCl (Ex. 6 p. 4).'], ['Dissolves the BaSO₃', 'HCl dissolves BaSO₃ (Ex. 6 p. 4).']],
    ['lab2-a1-hcl', 'r', 'six:4', 'When HCl is added to the barium precipitate of sulfite, the gas evolved is:', ['Sulfur dioxide, with a pungent odour', 'Stated in the reasons (Ex. 6 p. 4).'], ['Carbon dioxide', 'CO₂ comes from carbonate (Ex. 6 p. 4).'], ['Hydrogen sulfide', 'H₂S comes from sulfide with H₂SO₄ (Ex. 6 p. 6).'], ['Brown nitrogen dioxide', 'Brown NO₂ fumes come from nitrite with acid (Ex. 9 pp. 5-8).']],
    ['lab2-a1-kmno4', 'r', 'six:5', 'The key sign that oxalate reacted with acidified KMnO₄ is:', ['Decolorization: the purple colour disappears', 'Stated in the reasons (Ex. 6 p. 5).'], ['A deep blue solution', 'Deep blue is the chromate test (Ex. 6 p. 9).'], ['A rotten-egg odour', 'That is H₂S from sulfide (Ex. 6 p. 6).'], ['A pink solution', 'Pink is phenolphthalein with carbonate (Ex. 6 p. 8).']],
    ['lab2-a1-ag2s', 'r', 'six:12', 'Sulfide with 0.1 M AgNO₃ gives:', ['A black precipitate of Ag₂S', 'Stated in the sulfide results (Ex. 6 p. 12).'], ['A white curdy precipitate', 'White curdy AgCl is chloride (Ex. 8 p. 7).'], ['A yellow precipitate', 'Yellow AgI is iodide (Ex. 8 p. 4).'], ['A blood-red solution', 'Blood red is thiocyanate with FeCl₃ (Ex. 8 p. 5).']],
    ['lab2-a1-waft', 'u', 'six:6', 'The wafting technique is used to:', ['Smell vapours safely by fanning them toward the nose', 'Stated in the reasons (Ex. 6 p. 6).'], ['Dissolve a precipitate', 'Wafting is for smelling vapours (Ex. 6 p. 6).'], ['Cool a hot test tube', 'Wafting is for smelling vapours (Ex. 6 p. 6).'], ['Separate two liquid layers', 'Wafting is for smelling vapours (Ex. 6 p. 6).']],
    ['lab2-a1-mns', 'r', 'six:14', 'Manganese(II) with hydrogen sulfide gives a precipitate that is:', ['Flesh/light pink (MnS)', 'Stated in the guide answer (Ex. 6 p. 14).'], ['Yellow (CdS)', 'Yellow is cadmium (Ex. 6 p. 14).'], ['White (ZnS)', 'White is zinc (Ex. 6 p. 14).'], ['Black (Ag₂S)', 'Black is silver (Ex. 6 p. 14).']],
    ['lab2-a1-zns', 'r', 'six:14', 'Zinc with hydrogen sulfide gives a precipitate that is:', ['White (ZnS)', 'Stated in the guide answer (Ex. 6 p. 14).'], ['Yellow (CdS)', 'Yellow is cadmium (Ex. 6 p. 14).'], ['Flesh/light pink (MnS)', 'Pink is manganese (Ex. 6 p. 14).'], ['Black (Ag₂S)', 'Black is silver (Ex. 6 p. 14).']],
    ['lab2-a1-so2', 'r', 'six:14', 'A sharp, choking, burning-sulfur odour is characteristic of:', ['SO₂ gas', 'Stated in the guide answer (Ex. 6 p. 14).'], ['H₂S gas', 'H₂S smells of rotten egg (Ex. 6 p. 14).'], ['CO₂ gas', 'The answer names SO₂ (Ex. 6 p. 14).'], ['Ammonia gas', 'The answer names SO₂ (Ex. 6 p. 14).']],
    ['lab2-a1-hco3', 'r', 'six:15', 'With magnesium sulfate, hydrogen carbonate ion gives:', ['No precipitate in the cold, but a white precipitate on boiling', 'Stated in the guide answer (Ex. 6 p. 15).'], ['A white precipitate immediately in the cold', 'That is carbonate (Ex. 6 p. 15).'], ['A black precipitate', 'The answer gives white on boiling (Ex. 6 p. 15).'], ['A yellow precipitate in the cold', 'The answer gives white on boiling (Ex. 6 p. 15).']],
    ['lab2-a1-ap-so3', 'ap', 'six:5', 'An unknown gives a white precipitate with 1 M BaCl₂. The precipitate dissolves in 6 M HCl, giving off a gas with a sharp, choking, burning-sulfur odour. The anion is:', ['Sulfite, SO₃²⁻', 'BaSO₃ dissolves in HCl and releases pungent SO₂, the burning-sulfur odour (Ex. 6 p. 5).'], ['Carbonate, CO₃²⁻', 'BaCO₃ also dissolves in HCl, but it gives CO₂, not a sulfur odour (Ex. 6 p. 5).'], ['Sulfide, S²⁻', 'Sulfide gives H₂S, the rotten-egg odour, with 3 M H₂SO₄ (Ex. 6 p. 6).'], ['Sulfate, SO₄²⁻', 'BaSO₄ is insoluble even in strong acid, so it would not dissolve (Ex. 6 p. 5).']],
    ['lab2-a1-ap-s2', 'ap', 'six:12', 'A sample gives a rotten-egg odour with 3 M H₂SO₄. A second portion is treated with 0.1 M AgNO₃. The expected result is:', ['A black precipitate, Ag₂S', 'The odour is H₂S from sulfide; Ag⁺ then gives black Ag₂S (Ex. 6 p. 6).'], ['A white, curdy precipitate', 'White curdy AgCl is chloride (Ex. 8 p. 12).'], ['A yellow precipitate', 'Yellow AgI is iodide (Ex. 8 p. 12).'], ['No change', 'Sulfide gives black Ag₂S with silver nitrate (Ex. 6 p. 12).']],
    ['lab2-a1-ap-cro4', 'ap', 'six:8', 'A yellow solution is acidified with 6 M HNO₃, and 3% H₂O₂ is added. The solution turns deep blue. The anion present is:', ['Chromate, CrO₄²⁻', 'Chromate gives yellow-orange, then deep blue with H₂O₂ (Ex. 6 p. 8).'], ['Oxalate, C₂O₄²⁻', 'Oxalate is precipitated with CaCl₂ and tested with KMnO₄ (Ex. 6 p. 5).'], ['Sulfite, SO₃²⁻', 'With H₂O₂, sulfite becomes sulfate, seen as white BaSO₄ (Ex. 6 p. 5).'], ['Carbonate, CO₃²⁻', 'Carbonate gives white BaCO₃ with BaCl₂ (Ex. 6 p. 8).']],
    ['lab2-a1-ev-so3', 'ev', 'six:5', 'Two students test a sample for sulfite. Student A adds BaCl₂, then 6 M HCl. Student B adds BaCl₂ and 6 M HCl, then 3% H₂O₂. Whose test can confirm sulfite?', ['Student B’s, because H₂O₂ turns sulfite into sulfate, and BaSO₄ stays as a white precipitate even in acid', 'BaSO₃ dissolves in HCl; only the BaSO₄ formed after H₂O₂ is permanent (Ex. 6 p. 5).'], ['Student A’s, because the barium precipitate that stays in HCl proves sulfite', 'BaSO₃ dissolves in HCl, so nothing stays (Ex. 6 p. 5).'], ['Both, because either barium precipitate is permanent in acid', 'Only BaSO₄ is insoluble in strong acid (Ex. 6 p. 5).'], ['Neither, because sulfite gives no precipitate with barium', 'BaCl₂ precipitates sulfite as a white barium salt (Ex. 6 p. 4).']],
    ['lab2-a1-ev-waft', 'ev', 'six:6', 'To check for H₂S, a student holds the sulfide test tube under the nose and inhales deeply. The best judgment of this technique is:', ['Unsafe: the vapour should be fanned toward the nose by wafting', 'Wafting avoids inhaling concentrated fumes (Ex. 6 p. 6).'], ['Correct, because H₂S has only a faint odour', 'H₂S has a strong rotten-egg odour (Ex. 6 p. 14).'], ['Correct, as long as the acid is 3 M', 'Acid strength does not make direct inhaling safe (Ex. 6 p. 6).'], ['Unnecessary, because sulfide is confirmed by odour alone', 'The report also uses AgNO₃, which gives black Ag₂S (Ex. 6 p. 6).']]
  ]
};
