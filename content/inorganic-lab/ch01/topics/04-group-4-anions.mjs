/* 1.4 Group IV anions. Source: Exercise 9 post-lab report, pages 3–4 (background), 5–8 (reasons, slide images; the chlorate
 * slide repeats the nitrate slide), 10–13 (results), 14–16 (guide questions; 15–16 are images), 17 (conclusion). */
import { tube, gas, C } from '../../../../lib/figures-lab.mjs';

export default {
  slug: 'group-4-anions',
  number: '1.4',
  title: 'Group IV anions: the soluble group',
  pages: [9, 9],
  intro: { html: 'Group IV anions, the <b>soluble group</b> or <b>independent group</b>, are nitrate, nitrite, chlorate and acetate. They are exceptionally water-soluble and do not precipitate, so they are told apart by their behaviour with acids.', page: 'nine:3-4' },
  quick: [
    {
      type: 'equations',
      id: 'equations',
      title: 'Equations',
      groups: [
        {
          label: "Nitrate · NO₃⁻",
          rows: [
            { eq: "4NO₂⁻ + 2H₂SO₄ → 4NO₂↑ + O₂↑ + 2SO₄²⁻ + 2H₂O", what: "Concentrated sulfuric acid: reddish-brown vapour", page: "nine:10", note: "Printed under the nitrate test, but it starts from nitrite, NO₂⁻." },
            { eq: "2NO₃⁻ + 4H₂SO₄ + 6Fe²⁺ → 6Fe³⁺ + 2NO↑ + 4SO₄²⁻ + 4H₂O", what: "Ferrous sulfate, then concentrated sulfuric acid down the side", page: "nine:10" },
            { eq: "Fe²⁺ + NO↑ → [Fe(NO)]²⁺", what: "Brown ring forms", page: "nine:10" }
          ]
        },
        {
          label: "Nitrite · NO₂⁻",
          rows: [
            { eq: "NO₂⁻ (aq) + H⁺ (aq) → HNO₂ (aq)", what: "6 M sulfuric acid: nitrous acid forms", page: "nine:11" },
            { eq: "2HNO₂ (aq) → NO + NO₂ + H₂O (l)", what: "Nitrous acid decomposes", page: "nine:11" },
            { eq: "2NO + O₂ → 2NO₂", what: "Brown nitrogen dioxide fumes", page: "nine:11" }
          ]
        },
        {
          label: "Chlorate · ClO₃⁻",
          rows: [
            { eq: "ClO₃⁻ (aq) + Fe²⁺ (aq) + 6H⁺ (aq) → 6Fe³⁺ (aq) + 3H₂O (l)", what: "6 M nitric acid, then 6 M ferrous sulfate: pale yellow-green solution", page: "nine:12", note: "Not balanced as printed: one Fe²⁺ on the left, six Fe³⁺ on the right, and no chlorine product." },
            { eq: "ClO₃⁻ (aq) + 6I⁻ (aq) + 6H⁺ (aq) → Cl⁻ (aq) + 3H₂O (l)", what: "6 M nitric acid, then 6 M potassium chloride: yellow solution", page: "nine:12", note: "The equation uses iodide (I⁻), but the step adds KCl; the iodine formed is not shown." }
          ]
        },
        {
          label: "Acetate · CH₃COO⁻",
          rows: [
            { eq: "CH₃COONa (aq) + H₂SO₄ (aq) → CH₃COO (aq) + NaHSO₄ (aq)", what: "6 M sulfuric acid: vinegar odour", page: "nine:13", note: "The product is printed as “CH₃COO”; the vinegar odour is acetic acid, CH₃COOH." },
            { eq: "CH₃COOH (l) + C₂H₅CH (l) → CH₃COOC₂H₅ (l) + H₂O (l)", what: "Concentrated sulfuric acid and 96% ethanol: fruity, glue-like odour", page: "nine:13", note: "Ethanol is printed as “C₂H₅CH”; ethanol is C₂H₅OH." }
          ]
        }
      ]
    },
    {
      type: 'table',
      id: 'acids',
      title: 'Behaviour toward mineral acids',
      page: 'nine:4',
      columns: [{ label: 'Anions' }, { label: 'Behaviour', recall: true }],
      rows: [
        ['Nitrite and acetate', 'React with dilute mineral acid, with gentle warming'],
        ['Nitrate and chlorate', 'Completely unreactive with dilute acid; react only with concentrated sulfuric acid']
      ]
    },
    {
      type: 'diagram',
      id: 'ring',
      art: 'brownring',
      title: 'The brown ring test for nitrate',
      page: 'nine:5-10',
      labels: {
        top: '<b>Nitrate sample + fresh saturated FeSO₄</b> (2 mL + 3 mL)',
        ring: '<b>Brown ring</b>, [Fe(NO)]²⁺, where the layers meet',
        acid: '<b>Concentrated H₂SO₄</b>: dense, settles below',
        pour: 'Pour 3 mL down the side; <b>do not shake</b>'
      },
      caption: 'Simplified tube. Shaking would spread the ring out.'
    },
    {
      type: 'table',
      id: 'reasons',
      title: 'Reasons for the important steps',
      page: 'nine:5-8',
      columns: [{ label: 'Step' }, { label: 'Reason', recall: true }],
      rows: [
        ['Conc. H₂SO₄ added to nitrate', 'Strong, non-volatile H₂SO₄ displaces volatile HNO₃ from the salt, so it can be detected'],
        ['Freshly prepared, saturated FeSO₄', 'Fe²⁺ oxidizes to Fe³⁺ in air; only fresh Fe²⁺ reduces nitrate to NO, and a saturated solution supplies enough Fe²⁺ for the coloured complex'],
        ['Conc. H₂SO₄ poured slowly down the side; do not shake', 'The dense acid forms a separate layer; the ring forms only where the layers meet'],
        ['6 M H₂SO₄ to nitrite', 'Forms nitrous acid (HNO₂), which is unstable in solution'],
        ['Observe the evolved gas (nitrite)', 'HNO₂ decomposes to NO, which reacts with air O₂ to give brown NO₂ fumes, the positive sign'],
        ['Brown ring test not used for nitrite', 'Nitrite also gives a brown ring with Fe²⁺ in acid, so the test cannot tell it from nitrate'],
        ['6 M H₂SO₄ to acetate, then smell', 'Liberates acetic acid, with its vinegar-like odour; warming releases more vapour'],
        ['Conc. H₂SO₄ with 96% ethanol (acetate)', 'Acetic acid and ethanol form ethyl acetate (fruity odour); H₂SO₄ catalyzes and takes up water']
      ]
    },
    {
      type: 'figureGrid',
      id: 'results',
      title: 'Results',
      page: 'nine:10-13',
      cols: 4,
      items: [
        { svg: gas(C.reddishBrown), label: 'Nitrate + 10 drops conc. H₂SO₄', value: 'Reddish-brown vapour' },
        { svg: tube(C.paleGreen, null), label: 'Chlorate + 6 M HNO₃ + 6 M FeSO₄', value: 'Pale yellow-green solution' },
        { svg: gas(null), label: 'Acetate + 6 M H₂SO₄', value: 'Vinegar odour' },
        { svg: gas(null), label: 'Acetate solid + conc. H₂SO₄ + 96% ethanol', value: 'Fruity odour (ethyl acetate)' }
      ],
      caption: 'Simplified drawings.'
    },
    {
      type: 'table',
      id: 'uses',
      title: 'Guide question: compounds and uses',
      page: 'nine:15-16',
      columns: [{ label: 'Compound' }, { label: 'Use', recall: true }],
      rows: [
        ['Silver nitrate, AgNO₃', 'Caustic agent'],
        ['Potassium nitrate, KNO₃', 'Sensitive-teeth toothpaste (desensitizing agent)'],
        ['Sodium nitrite', 'Antidote for cyanide poisoning'],
        ['Potassium nitrite', 'Vasodilator and diuretic'],
        ['Potassium chlorate, KClO₃', 'Antiseptic gargle, mouthwashes'],
        ['Sodium chlorate, NaClO₃', 'Topical antiseptic agent'],
        ['Calcium acetate', 'Phosphate binder'],
        ['Sodium acetate', 'IV electrolyte replacement']
      ]
    },
    {
      type: 'booknote',
      html: 'Nitrite is reported three ways: the results expect brown NO₂ fumes (page 11), the guide answer gives a “pungent acid vapor of nitric acid” (page 14), and the conclusion says no reaction was seen (page 17). The chlorate reasons slide (page 7) is a copy of the nitrate slide, so the report gives no chlorate reasons, and the second chlorate test names “6M KCl” while its equation uses iodide (page 12).',
      page: 'nine:11'
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'The brown ring test is <b>not reliable for nitrite</b>: it is mainly for nitrate.', page: 'nine:14' },
        { html: 'Chlorate vs perchlorate: <b>aniline sulfate</b> gives a violet complex with chlorate and no reaction with perchlorate.', page: 'nine:14' }
      ]
    }
  ],
  full: [
    {
      id: 'background',
      title: 'Background and reasons',
      page: 9,
      groups: [
        ['The group', [['Nitrate, nitrite, chlorate, acetate: the “soluble group” or “independent group”.', 'nine:3'], ['Exceptional water solubility (no precipitates); nitrite and acetate react with dilute mineral acid on gentle warming; nitrate and chlorate only with concentrated H₂SO₄; strong oxidizing properties.', 'nine:4']]],
        ['Reasons', [['Nitrate: conc. H₂SO₄ displaces HNO₃; fresh saturated FeSO₄; acid poured slowly down the side, no shaking.', 'nine:5'], ['Nitrite: 6 M H₂SO₄ gives unstable HNO₂, decomposing to NO and brown NO₂; brown ring not used for nitrite.', 'nine:6'], ['Chlorate: the slide repeats the nitrate reasons.', 'nine:7'], ['Acetate: 6 M H₂SO₄ frees acetic acid (vinegar); warm and sniff the rod if no odour; conc. H₂SO₄ + 96% ethanol gives fruity ethyl acetate.', 'nine:8']]]
      ]
    },
    {
      id: 'results-notes',
      title: 'Results, guide questions and conclusion',
      page: 9,
      groups: [
        ['Nitrate and nitrite', [['Nitrate + 10 drops conc. H₂SO₄: reddish-brown vapour. 2 mL nitrate + 3 mL fresh saturated FeSO₄, then 3 mL conc. H₂SO₄ down the side: brown ring, [Fe(NO)]²⁺.', 'nine:10'], ['Nitrite + 10 drops 6 M H₂SO₄: nitrous acid forms and decomposes, expected to give brown NO₂ fumes.', 'nine:11']]],
        ['Chlorate and acetate', [['Chlorate acidified with 6 M HNO₃ + 6 M FeSO₄: pale yellow-green solution; second test: yellow solution.', 'nine:12'], ['Acetate + 6 M H₂SO₄ (warmed if needed): vinegar odour. Solid acetate + conc. H₂SO₄ + 96% ethanol: fruity odour / strong glue odour.', 'nine:13']]],
        ['Guide answers', [['With dilute H₂SO₄: nitrate none; nitrite “pungent acid vapor”. Brown ring not reliable for nitrite. Aniline sulfate: chlorate violet, perchlorate no reaction.', 'nine:14'], ['Compounds: AgNO₃, KNO₃, sodium and potassium nitrite.', 'nine:15'], ['Compounds: KClO₃, NaClO₃, calcium acetate, sodium acetate.', 'nine:16']]],
        ['Conclusion', [['Brown ring for nitrate, vinegar odour for acetate and the chlorate colour change matched theory; nitrite showed no visible reaction. Recommendations: careful layering, white background, fresh FeSO₄, clean glassware.', 'nine:17']]]
      ]
    }
  ],
  summary: [
    'Group IV anions = soluble (independent) group: nitrate, nitrite, chlorate, acetate; they do not precipitate.',
    'Nitrite and acetate react with dilute acid; nitrate and chlorate need concentrated H₂SO₄.',
    'Nitrate: brown ring [Fe(NO)]²⁺ at the layer boundary (fresh FeSO₄, acid down the side, no shaking). Not reliable for nitrite.',
    'Acetate: vinegar odour with H₂SO₄; fruity ethyl acetate with ethanol. Aniline sulfate: chlorate violet, perchlorate none.'
  ],
  rapid: [
    ['Other names of Group IV anions', 'The soluble group or independent group', 'nine:3'],
    ['Complex in the brown ring', '[Fe(NO)]²⁺', 'nine:10'],
    ['Why FeSO₄ must be freshly prepared', 'Fe²⁺ oxidizes to Fe³⁺ in air; only fresh Fe²⁺ reduces nitrate to NO', 'nine:5'],
    ['Odour of acetate + conc. H₂SO₄ + ethanol', 'Fruity (ethyl acetate)', 'nine:13'],
    ['Test to tell chlorate from perchlorate', 'Aniline sulfate: chlorate violet, perchlorate no reaction', 'nine:14']
  ],
  questions: [
    ['lab2-a4-name', 'r', 'nine:3', 'Group IV anions are also called the:', ['Soluble group or independent group', 'Stated in the background (Ex. 9 p. 3).'], ['Silver group', 'That is Group III anions (Ex. 8 p. 2).'], ['Concentrated sulfuric acid group', 'That is Group II anions (Ex. 7 p. 2).'], ['Sulfide group', 'Group IV is the soluble or independent group (Ex. 9 p. 3).']],
    ['lab2-a4-conc', 'r', 'nine:4', 'Which Group IV anions react only with concentrated sulfuric acid?', ['Nitrate and chlorate', 'Stated in the background (Ex. 9 p. 4).'], ['Nitrite and acetate', 'These react with dilute mineral acid (Ex. 9 p. 4).'], ['Nitrate and acetate', 'Acetate reacts with dilute acid (Ex. 9 p. 4).'], ['Nitrite and chlorate', 'Nitrite reacts with dilute acid (Ex. 9 p. 4).']],
    ['lab2-a4-ring', 'r', 'nine:10', 'In the brown ring test, the brown ring is the complex:', ['[Fe(NO)]²⁺', 'Stated in the nitrate results (Ex. 9 p. 10).'], ['[FeSCN]²⁺', 'That is the blood-red thiocyanate complex (Ex. 8 p. 5).'], ['Ag₂S', 'That is the black sulfide precipitate (Ex. 6 p. 12).'], ['CrO(O₂)₂', 'That is the blue chromate product (Ex. 6 p. 13).']],
    ['lab2-a4-fresh', 'u', 'nine:5', 'The FeSO₄ for the brown ring test must be freshly prepared because:', ['Fe²⁺ oxidizes to Fe³⁺ in air, and only fresh Fe²⁺ reduces nitrate to NO', 'Stated in the reasons (Ex. 9 p. 5).'], ['Old FeSO₄ is too dense', 'The reason is oxidation of Fe²⁺ in air (Ex. 9 p. 5).'], ['Fresh FeSO₄ releases acetic acid', 'The reason is oxidation of Fe²⁺ in air (Ex. 9 p. 5).'], ['Old FeSO₄ turns the ring violet', 'The reason is oxidation of Fe²⁺ in air (Ex. 9 p. 5).']],
    ['lab2-a4-noshake', 'u', 'nine:5', 'Concentrated H₂SO₄ is poured slowly down the side without shaking because:', ['The dense acid forms a separate layer, and the ring forms only where the layers meet', 'Stated in the reasons (Ex. 9 p. 5).'], ['Shaking releases chlorine gas', 'The reason is keeping the layers apart (Ex. 9 p. 5).'], ['The acid must dissolve the ring', 'The reason is keeping the layers apart (Ex. 9 p. 5).'], ['Shaking makes the ring blood red', 'The reason is keeping the layers apart (Ex. 9 p. 5).']],
    ['lab2-a4-nitrite-ring', 'r', 'nine:14', 'Is the brown ring test a reliable test for nitrite?', ['No; it is primarily used to identify nitrate', 'Stated in the guide answer (Ex. 9 p. 14).'], ['Yes; it is the specific nitrite test', 'The answer says no (Ex. 9 p. 14).'], ['Yes, but only with dilute acid', 'The answer says no (Ex. 9 p. 14).'], ['No, because nitrite precipitates first', 'Group IV anions do not precipitate (Ex. 9 p. 4).']],
    ['lab2-a4-aniline', 'r', 'nine:14', 'Chlorate is differentiated from perchlorate by:', ['The aniline sulfate test: chlorate violet, perchlorate no reaction', 'Stated in the guide answer (Ex. 9 p. 14).'], ['The brown ring test', 'That is for nitrate (Ex. 9 p. 14).'], ['The Magenta test', 'That is the fuchsin test for bromide (Ex. 8 p. 12).'], ['Silver nitrate', 'The answer names aniline sulfate (Ex. 9 p. 14).']],
    ['lab2-a4-ester', 'r', 'nine:13', 'Solid acetate with concentrated H₂SO₄ and 96% ethanol gives:', ['A fruity odour of ethyl acetate', 'Stated in the acetate results (Ex. 9 p. 13).'], ['A rotten-egg odour', 'Rotten egg is H₂S (Ex. 6 p. 14).'], ['A reddish-brown vapour', 'Reddish-brown vapour is nitrate (Ex. 9 p. 10).'], ['A brown ring', 'The brown ring is nitrate (Ex. 9 p. 10).']],
    ['lab2-a4-nano2', 'r', 'nine:15', 'Sodium nitrite is used as:', ['An antidote for cyanide poisoning', 'Stated in the table (Ex. 9 p. 15).'], ['A caustic agent', 'That is silver nitrate (Ex. 9 p. 15).'], ['A phosphate binder', 'That is calcium acetate (Ex. 9 p. 16).'], ['A topical antiseptic', 'That is sodium chlorate (Ex. 9 p. 16).']],
    ['lab2-a4-ap-no3', 'ap', 'nine:10', 'A salt solution shows no reaction with dilute H₂SO₄, but reddish-brown vapour appears with 10 drops of concentrated H₂SO₄. The anion is most likely:', ['Nitrate, NO₃⁻', 'Nitrate reacts only with concentrated H₂SO₄, giving reddish-brown vapour (Ex. 9 p. 10).'], ['Acetate, CH₃COO⁻', 'Acetate reacts with dilute acid, giving a vinegar odour (Ex. 9 p. 4).'], ['Nitrite, NO₂⁻', 'Nitrite reacts with dilute mineral acid (Ex. 9 p. 4).'], ['Sulfate, SO₄²⁻', 'Sulfate is Group II, tested with BaCl₂ (Ex. 7 p. 6).']],
    ['lab2-a4-ap-ester', 'ap', 'nine:13', 'An unknown solid warmed with concentrated H₂SO₄ and 96% ethanol gives a fruity odour. The anion is:', ['Acetate', 'Acetic acid and ethanol form fruity ethyl acetate (Ex. 9 p. 13).'], ['Nitrate', 'Nitrate gives reddish-brown vapour (Ex. 9 p. 10).'], ['Sulfide', 'Sulfide gives rotten-egg H₂S (Ex. 6 p. 6).'], ['Carbonate', 'Carbonate gives CO₂ with acid (Ex. 6 p. 5).']],
    ['lab2-a4-ap-ca', 'ap', 'nine:16', 'A patient with kidney disease needs a phosphate binder. Which Group IV compound fits?', ['Calcium acetate', 'Listed as a phosphate binder (Ex. 9 pp. 15-16).'], ['Sodium nitrite', 'That is a cyanide antidote (Ex. 9 pp. 15-16).'], ['Potassium chlorate', 'That is an antiseptic gargle (Ex. 9 pp. 15-16).'], ['Silver nitrate', 'That is a caustic agent (Ex. 9 pp. 15-16).']],
    ['lab2-a4-an-ring', 'an', 'nine:8', 'A sample gives a brown ring with fresh FeSO₄ and concentrated H₂SO₄. What can be concluded?', ['Nitrate or nitrite is present; the ring alone cannot tell them apart', 'Nitrite also gives a brown ring with Fe²⁺ in acid (Ex. 9 p. 8).'], ['Only nitrate is present', 'Nitrite gives the same ring (Ex. 9 p. 8).'], ['Acetate is present', 'Acetate is shown by vinegar or fruity odours (Ex. 9 p. 12).'], ['Chlorate is present', 'The brown ring is the nitrate test (Ex. 9 p. 5).']],
    ['lab2-a4-an-acid', 'an', 'nine:4', 'Nitrate and chlorate differ from nitrite and acetate in that nitrate and chlorate:', ['Do not react with dilute acid and react only with concentrated H₂SO₄', 'Nitrite and acetate react with dilute acid on gentle warming (Ex. 9 p. 4).'], ['React with dilute acid on gentle warming', 'That describes nitrite and acetate (Ex. 9 p. 4).'], ['Form insoluble barium salts', 'Insoluble barium salts mark Group II (Ex. 7 p. 8).'], ['Form silver precipitates with AgNO₃', 'Silver precipitates mark Group III (Ex. 8 p. 12).']]
  ]
};
