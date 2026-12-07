/* 1.2 Group II anions. Source: Exercise 7 post-lab report, pages 2 (background), 3–4 (reasons), 6–7 (results),
 * 8 (guide questions), 9 (conclusion). */
import { tube, C } from '../../../../lib/figures-lab.mjs';

export default {
  slug: 'group-2-anions',
  number: '1.2',
  title: 'Group II anions: sulfate and phosphate',
  pages: [7, 7],
  intro: { html: 'Group II anions, the <b>concentrated sulfuric acid group</b> anions or acid radicals, are sulfate and phosphate. They are precipitated with barium acetate (or a soluble barium salt) in neutral or slightly basic solution, and with ammonium molybdate in nitric acid.', page: 'seven:2' },
  quick: [
    {
      type: 'figureGrid',
      id: 'results',
      title: 'Positive results',
      page: 'seven:6-7',
      cols: 2,
      items: [
        { svg: tube(null, C.white), label: 'SO₄²⁻ + 6 M HCl, then 1 M BaCl₂', value: 'White precipitate, BaSO₄' },
        { svg: tube(null, C.yellow), label: 'PO₄³⁻ + 6 M HNO₃ + 0.5 M (NH₄)₂MoO₄, warmed', value: 'Yellow precipitate, ammonium phosphomolybdate (NH₄)₃PMo₁₂O₄₀' }
      ],
      caption: 'Simplified tubes.'
    },
    {
      type: 'flow',
      id: 'phosphate',
      title: 'Phosphate test',
      page: 'seven:7',
      steps: [
        { title: 'Acidify', text: '0.5 mL phosphate sample + 0.5 mL 6 M HNO₃.' },
        { title: 'Reagent', text: 'Add 2 mL 0.5 M ammonium molybdate and stir thoroughly.' },
        { title: 'Warm', text: 'Warm bath not exceeding 40 °C for 2 minutes.' },
        { title: 'Stand', text: 'Remove and let stand 5 minutes: yellow precipitate.' }
      ]
    },
    {
      type: 'table',
      id: 'reasons',
      title: 'Reasons for the important steps',
      page: 'seven:3-4',
      columns: [{ label: 'Step' }, { label: 'Reason', recall: true }],
      rows: [
        ['6 M HCl (sulfate)', 'Acidifies the sample and removes interference from carbonate, which would also react with barium'],
        ['1 M BaCl₂ (sulfate)', 'Provides Ba²⁺, which gives white BaSO₄ with sulfate'],
        ['6 M HNO₃ (phosphate)', 'Acidifies the solution'],
        ['Ammonium molybdate (phosphate)', 'The reagent that forms the yellow precipitate with phosphate'],
        ['Warm bath ≤ 40 °C, then standing', 'Gentle heating enhances the reaction; the yellow precipitate settles'],
        ['Stirring', 'Good contact between the reagents and the sample']
      ]
    },
    {
      type: 'table',
      id: 'guide',
      title: 'Guide questions',
      page: 'seven:8',
      columns: [{ label: 'Question' }, { label: 'Answer', recall: true }],
      rows: [
        ['Test specific to sulfate', 'Lead(II) acetate: a white precipitate that dissolves in hot ammonium acetate'],
        ['Common property of the group', 'Barium salts insoluble in neutral or basic media; parent acids (H₂SO₄, H₃PO₄) are non-volatile, polyprotic acids']
      ]
    },
    {
      type: 'hook',
      items: ['“<b>Mo</b>lybdate makes phosphate <b>mo</b>ld yellow”; “<b>Ba</b>rium <b>ba</b>gs sulfate white.”']
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [{ html: 'Keep the phosphate bath <b>at or below 40 °C</b>, for about 2 minutes, then let it stand 5 minutes.', page: 'seven:4' }]
    }
  ],
  full: [
    {
      id: 'notes',
      title: 'Background, results and conclusion',
      page: 7,
      groups: [
        ['Background', [['Concentrated sulfuric acid group anions or acid radicals: sulfate gives white BaSO₄ with BaCl₂ in acid; phosphate gives yellow (NH₄)₃PMo₁₂O₄₀ with ammonium molybdate in nitric acid. Uses: water-quality monitoring (excess phosphate and algal blooms) and checking medicine ingredients.', 'seven:2']]],
        ['Reasons', [['HCl acidifies and removes carbonate interference; BaCl₂ supplies barium; HNO₃ acidifies; ammonium molybdate forms the yellow precipitate.', 'seven:3'], ['Warm bath ≤ 40 °C for about 2 minutes, then 5 minutes standing; stirring promotes contact.', 'seven:4']]],
        ['Results', [['Sulfate: 5 drops 6 M HCl then 1 M BaCl₂, stirred: white precipitate. Na₂SO₄ + BaCl₂ → BaSO₄ + 2NaCl.', 'seven:6'], ['Phosphate: yellow precipitate. Na₂HPO₄ + 12(NH₄)₂MoO₄ + 23HNO₃ → (NH₄)₃PMo₁₂O₄₀ + 21NH₄NO₃ + 2NaNO₃ + 12H₂O.', 'seven:7']]],
        ['Guide questions and conclusion', [['Specific sulfate test: lead(II) acetate, white precipitate soluble in hot ammonium acetate. Common property: insoluble barium salts in neutral/basic media; non-volatile, polyprotic parent acids.', 'seven:8'], ['Both anions were identified; actual and theoretical results matched. Lesson: add reagents carefully, stir well, keep the right temperature.', 'seven:9']]]
      ]
    }
  ],
  summary: [
    'Group II anions = concentrated sulfuric acid group (acid radicals): sulfate and phosphate.',
    'Sulfate: HCl then BaCl₂ gives white BaSO₄. Specific test: lead(II) acetate, white, soluble in hot ammonium acetate.',
    'Phosphate: HNO₃ + ammonium molybdate, warmed ≤ 40 °C, gives yellow ammonium phosphomolybdate.'
  ],
  rapid: [
    ['Other name of Group II anions', 'Concentrated sulfuric acid group (acid radicals)', 'seven:2'],
    ['Why HCl is added before BaCl₂ in the sulfate test', 'To acidify and remove carbonate interference', 'seven:3'],
    ['Phosphate positive result', 'Yellow precipitate of ammonium phosphomolybdate', 'seven:7'],
    ['Test specific to sulfate', 'Lead(II) acetate: white precipitate soluble in hot ammonium acetate', 'seven:8']
  ],
  questions: [
    ['lab2-a2-name', 'r', 'seven:2', 'Group II anions are also known as the:', ['Concentrated sulfuric acid group', 'Stated in the background (Ex. 7 p. 2).'], ['Silver group', 'That is Group III anions (Ex. 8 p. 2).'], ['Soluble group', 'That is Group IV anions (Ex. 9 p. 3).'], ['Sulfide group', 'Group II anions are the concentrated sulfuric acid group (Ex. 7 p. 2).']],
    ['lab2-a2-hcl', 'r', 'seven:3', 'In the sulfate test, 6 M HCl is added first to:', ['Acidify the sample and remove interference from carbonate ions', 'Stated in the reasons (Ex. 7 p. 3).'], ['Provide barium ions', 'BaCl₂ provides barium (Ex. 7 p. 3).'], ['Form a yellow precipitate', 'Yellow is the phosphate test (Ex. 7 p. 7).'], ['Oxidize sulfate', 'The reason given is acidifying and removing carbonate (Ex. 7 p. 3).']],
    ['lab2-a2-po4', 'r', 'seven:7', 'Phosphate with 6 M HNO₃ and ammonium molybdate gives:', ['A yellow precipitate', 'Stated in the phosphate results (Ex. 7 p. 7).'], ['A white precipitate', 'White BaSO₄ is sulfate (Ex. 7 p. 6).'], ['A deep blue solution', 'That is the chromate test (Ex. 6 p. 9).'], ['A brown ring', 'That is the nitrate test (Ex. 9 p. 10).']],
    ['lab2-a2-temp', 'r', 'seven:4', 'The phosphate test solution is warmed in a bath:', ['Not exceeding 40 °C, for about 2 minutes', 'Stated in the reasons (Ex. 7 p. 4).'], ['At a full boil for 30 minutes', 'The report says not exceeding 40 °C (Ex. 7 p. 4).'], ['At 80 °C', 'The report says not exceeding 40 °C (Ex. 7 p. 4).'], ['Not at all; it is cooled in ice', 'The report says warmed, not exceeding 40 °C (Ex. 7 p. 4).']],
    ['lab2-a2-lead', 'r', 'seven:8', 'A test specific to sulfate uses:', ['Lead(II) acetate: a white precipitate soluble in hot ammonium acetate', 'Stated in the guide answer (Ex. 7 p. 8).'], ['Ammonium molybdate: a yellow precipitate', 'That is the phosphate test (Ex. 7 p. 7).'], ['Silver nitrate: a white curdy precipitate', 'That is chloride (Ex. 8 p. 7).'], ['Ferric chloride: blood red', 'That is thiocyanate (Ex. 8 p. 5).']],
    ['lab2-a2-common', 'r', 'seven:8', 'The common property of Group II anions is that:', ['Their barium salts are insoluble in neutral or basic media, and their parent acids are non-volatile, polyprotic acids', 'Stated in the guide answer (Ex. 7 p. 8).'], ['Their silver salts are insoluble', 'That describes the silver group (Ex. 8 p. 2).'], ['They never precipitate', 'That describes Group IV anions (Ex. 9 p. 4).'], ['Their parent acids are volatile', 'The answer says non-volatile (Ex. 7 p. 8).']],
    ['lab2-a2-ba', 'r', 'seven:3', 'In the sulfate test, 1 M BaCl₂ is added to:', ['Provide barium ions that form a white precipitate with sulfate', 'Stated in the reasons (Ex. 7 p. 3).'], ['Acidify the solution', 'HCl acidifies (Ex. 7 p. 3).'], ['Remove carbonate interference', 'HCl removes carbonate interference (Ex. 7 p. 3).'], ['Form ammonium phosphomolybdate', 'That forms in the phosphate test (Ex. 7 p. 7).']]
  ]
};
