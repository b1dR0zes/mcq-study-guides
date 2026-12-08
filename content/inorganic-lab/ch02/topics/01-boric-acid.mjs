/* 2.1 Boric acid. Source: Exercise 10 post-lab report, pages 2 (introduction), 3–6 (reasons), 8–9 (steps), 10 (identity test),
 * 11–16 (guide questions; 11 and 15 are handwritten images), 17–18 (conclusion, recommendations).
 * The report gives only the theoretical yield (8.11 g); actual and percent yield are not given. */
import { flame, crystals, C } from '../../../../lib/figures-lab.mjs';

export default {
  slug: 'boric-acid',
  number: '2.1',
  title: 'Boric acid',
  pages: [10, 10],
  intro: { html: 'Boric acid is prepared by reacting <b>borax (sodium borate)</b> with <b>hydrochloric acid</b>. It is a weak inorganic acid: a colourless or white, odourless crystalline solid, soluble in water, alcohol, boiling water and glycerol, used for its mild antiseptic and buffering properties.', page: 'ten:2' },
  quick: [
    {
      type: 'equations',
      id: 'equations',
      title: 'Equations',
      groups: [
        {
          label: "Preparation",
          rows: [
            { eq: "Na₂B₄O₇·10H₂O + 2HCl → 4H₃BO₃ + 2NaCl + 5H₂O", what: "Borax and hydrochloric acid give boric acid", page: "ten:11" }
          ]
        },
        {
          label: "Identity test",
          rows: [
            { eq: "H₃BO₃ + 3CH₃OH ⇌ B(OCH₃)₃ + 3H₂O", what: "Methanol flame test: methyl borate", page: "ten:11" }
          ]
        }
      ]
    },
    {
      type: 'numbers',
      id: 'key-numbers',
      items: [
        { n: '12.5 g', label: 'sodium borate in 50 mL distilled water', page: 'ten:8' },
        { n: '80 °C', label: 'heat the borate solution to', page: 'ten:8' },
        { n: '10 mL', label: 'concentrated HCl, in small portions', page: 'ten:8' },
        { n: '8.11 g', label: 'theoretical yield', page: 'ten:15' }
      ]
    },
    {
      type: 'flow',
      id: 'steps',
      title: 'Procedure',
      page: 'ten:8-9',
      steps: [
        { title: 'Dissolve', text: '12.5 g sodium borate in 50 mL distilled water; heat to 80 °C.' },
        { title: 'Acidify', text: 'Add 10 mL concentrated HCl in small portions with a glass dropper, stirring constantly.' },
        { title: 'Cool', text: 'Cool to room temperature.' },
        { title: 'Filter', text: 'Filter the crystals with a Büchner funnel; if none form after 1 hour, set aside 48 hours.' },
        { title: 'Wash and dry', text: 'Collect on wet filter paper, wash with cold water on the funnel, drain, dry and weigh.' },
        { title: 'Package', text: 'Place in an appropriate container and label.' }
      ]
    },
    {
      type: 'figureGrid',
      id: 'identity',
      title: 'Product and identity test',
      page: 'ten:10-12',
      cols: 2,
      items: [
        { svg: crystals(C.white), label: 'Boric acid', value: 'White or colourless, odourless crystalline powder; weakly acidic; more soluble in hot water' },
        { svg: flame(C.green), label: 'Pinch + methanol, ignited', value: 'Green flame' }
      ]
    },
    {
      type: 'table',
      id: 'reasons',
      title: 'Reasons for the important steps',
      page: 'ten:3-6',
      columns: [{ label: 'Step' }, { label: 'Reason', recall: true }],
      rows: [
        ['HCl added dropwise', 'Converts borate to boric acid while controlling the heat released; prevents local excess acidity and splashing'],
        ['Cool to room temperature before filtering', 'Boric acid is less soluble when cool; the supersaturated solution forms crystals'],
        ['Büchner funnel', 'Vacuum filtration separates the crystals more efficiently'],
        ['Wash with cold water', 'Removes NaCl and leftover HCl; boric acid is less soluble in cold water, so less product is lost']
      ]
    },
    {
      type: 'table',
      id: 'guide',
      title: 'Guide questions',
      page: 'ten:11-16',
      columns: [{ label: 'Question' }, { label: 'Answer', recall: true }],
      rows: [
        ['Can sulfuric acid replace HCl?', 'Yes, it provides the H⁺; it gives sodium sulfate instead of sodium chloride'],
        ['Synonyms', 'Orthoboric acid, boracic acid, hydrogen borate, boron trihydroxide, trihydroxyborane'],
        ['Ophthalmic use', 'Formulate, adjust pH and tonicity, and sterilize; the lab crystals are not for direct eye use'],
        ['Products', 'Collyrium Tears (eye wash), United Home Burn (minor burn relief), AZO Boric Acid (vaginal pH product)']
      ]
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Boric acid’s use is <b>restricted because of potential toxicity</b>; it has mild antiseptic, buffering and limited antifungal uses.', page: 'ten:14' },
        { html: 'Theoretical yield: 12.5 g ÷ 381.37 g/mol = 0.03278 mol borax × 4 = 0.13112 mol × 61.83 g/mol = <b>8.11 g</b>. The report gives no actual or percent yield.', page: 'ten:15' }
      ]
    }
  ],
  full: [
    {
      id: 'notes',
      title: 'Preparation, tests and guide questions',
      page: 10,
      groups: [
        ['Introduction and reasons', [['Borax + HCl gives boric acid, a weak acid; white crystalline, odourless; soluble in water, alcohol, boiling water, glycerol.', 'ten:2'], ['HCl dropwise controls heat and splashing; cooling crystallizes the product; a Büchner funnel filters by vacuum; cold water washes off NaCl and HCl with little loss.', 'ten:3-6']]],
        ['Procedure and identity', [['12.5 g sodium borate in 50 mL water at 80 °C; 10 mL conc. HCl in portions; cool; Büchner filtration (48 hours if no crystals after 1 hour); wash with cold water; dry, weigh, package, label.', 'ten:8-9'], ['Identity: boric acid + methanol, ignited: green flame.', 'ten:10']]],
        ['Guide answers', [['H₃BO₃ + 3CH₃OH ⇌ B(OCH₃)₃ + 3H₂O; Na₂B₄O₇·10H₂O + 2HCl → 4H₃BO₃ + 2NaCl + 5H₂O.', 'ten:11'], ['Official description: white or colourless, odourless crystalline powder, weakly acidic, more soluble in hot water. H₂SO₄ can replace HCl but gives sodium sulfate.', 'ten:12'], ['Cold-water wash keeps the yield. Synonyms: orthoboric acid, boracic acid, hydrogen borate, boron trihydroxide, trihydroxyborane.', 'ten:13'], ['Uses: mild antiseptic in external preparations, buffering agent, limited antifungal use; restricted by toxicity. Ophthalmic solutions need pH and tonicity adjustment and sterilization.', 'ten:14'], ['Theoretical yield 8.11 g.', 'ten:15'], ['Products: Collyrium Tears, United Home Burn, AZO Boric Acid.', 'ten:16']]],
        ['Conclusion', [['The green flame matched theory. Recommendations: PPE, supervised handling of conc. HCl and methanol, accurate measuring, enough cooling time, cold-water wash, complete drying.', 'ten:17-18']]]
      ]
    }
  ],
  summary: [
    'Boric acid: 12.5 g borax in 50 mL water at 80 °C + 10 mL conc. HCl dropwise; cool; Büchner filter; wash with cold water.',
    'Na₂B₄O₇·10H₂O + 2HCl → 4H₃BO₃ + 2NaCl + 5H₂O; theoretical yield 8.11 g.',
    'Identity: methanol flame test gives a green flame. Synonyms include orthoboric and boracic acid.'
  ],
  rapid: [
    ['Boric acid identity test', 'With methanol, ignited: green flame', 'ten:10'],
    ['Why boric acid crystals are washed with cold water', 'It removes impurities while little boric acid dissolves, keeping the yield', 'ten:13'],
    ['Balanced equation for boric acid', 'Na₂B₄O₇·10H₂O + 2HCl → 4H₃BO₃ + 2NaCl + 5H₂O', 'ten:11'],
    ['By-product if H₂SO₄ replaces HCl', 'Sodium sulfate', 'ten:12'],
    ['Theoretical yield of boric acid in the report', '8.11 g', 'ten:15']
  ],
  questions: [
    ['lab3-ba-flame', 'r', 'ten:10', 'Boric acid mixed with methanol and ignited gives:', ['A green flame', 'Stated in the identity test (Ex. 10 p. 10).'], ['A violet flame', 'Violet to reddish-purple is potassium (Ex. 13 p. 5).'], ['A yellow flame', 'Yellow is sodium (Ex. 11 slide 7).'], ['A blue flame', 'The flame reported is green (Ex. 10 p. 10).']],
    ['lab3-ba-drop', 'u', 'ten:3', 'HCl is added dropwise in the boric acid preparation to:', ['Control the heat released and prevent local excess acidity and splashing', 'Stated in the reasons (Ex. 10 p. 3).'], ['Make the flame test green', 'The flame test uses methanol (Ex. 10 p. 10).'], ['Wash off sodium chloride', 'Cold water washes off NaCl (Ex. 10 p. 6).'], ['Speed up vacuum filtration', 'The Büchner funnel does that (Ex. 10 p. 5).']],
    ['lab3-ba-cool', 'u', 'ten:4', 'The solution is cooled to room temperature before filtering because:', ['Boric acid becomes less soluble as the temperature drops, so crystals form', 'Stated in the reasons (Ex. 10 p. 4).'], ['Hot solutions cannot be filtered', 'The reason given is solubility (Ex. 10 p. 4).'], ['Cooling removes HCl', 'Cold-water washing removes HCl (Ex. 10 p. 6).'], ['Boric acid is more soluble when cold', 'It is less soluble when cold (Ex. 10 p. 4).']],
    ['lab3-ba-wash', 'u', 'ten:6', 'Boric acid crystals are washed with cold water because:', ['Boric acid is less soluble in cold water, so little product is lost', 'Stated in the reasons (Ex. 10 p. 6).'], ['Cold water converts borax to boric acid', 'HCl does that (Ex. 10 p. 12).'], ['Boric acid is insoluble in hot water', 'It is more soluble in hot water (Ex. 10 p. 12).'], ['Cold water sterilizes the crystals', 'The reason given is solubility (Ex. 10 p. 6).']],
    ['lab3-ba-h2so4', 'r', 'ten:12', 'If sulfuric acid replaces HCl in the boric acid preparation, the by-product is:', ['Sodium sulfate', 'Stated in the guide answer (Ex. 10 p. 12).'], ['Sodium chloride', 'NaCl comes from HCl (Ex. 10 p. 12).'], ['Sodium acetate', 'That is the Exercise 11 product (Ex. 11 slide 3).'], ['No product forms', 'H₂SO₄ also works (Ex. 10 p. 12).']],
    ['lab3-ba-syn', 'r', 'ten:13', 'Which is a synonym of boric acid?', ['Boracic acid', 'Listed in the guide answer (Ex. 10 p. 13).'], ['Cream of tartar', 'That is potassium bitartrate (Ex. 13 p. 12).'], ['Precipitated chalk', 'That is calcium carbonate (Ex. 14 p. 10).'], ['Sodium ethanoate', 'That is sodium acetate (Ex. 11 slide 9).']],
    ['lab3-ba-eye', 'r', 'ten:14', 'Before an official boric acid solution is used as an ophthalmic solution, it must be:', ['Adjusted for pH and tonicity and sterilized', 'Stated in the guide answer (Ex. 10 p. 14).'], ['Mixed with methanol', 'Methanol is for the flame test (Ex. 10 p. 10).'], ['Stored in a blue glass bottle', 'That is magnesia magma (Ex. 15 p. 16).'], ['Used straight from the lab crystals', 'The crystals are not for direct ophthalmic use (Ex. 10 p. 14).']],
    ['lab3-ba-ap-yield', 'ap', 'ten:15', '12.5 g of borax (381.37 g/mol) gives 4 mol of boric acid (61.83 g/mol) per mole. The theoretical yield of boric acid is:', ['8.11 g', '12.5 ÷ 381.37 = 0.03278 mol × 4 = 0.13112 mol × 61.83 = 8.11 g (Ex. 10 p. 15).'], ['2.03 g', 'This leaves out the 4:1 mole ratio (Ex. 10 p. 15).'], ['0.131 g', '0.131 is the number of moles, not grams (Ex. 10 p. 15).'], ['12.5 g', 'Mass is not carried over one to one; convert with the molar masses (Ex. 10 p. 15).']],
    ['lab3-ba-an-cold', 'an', 'ten:4', 'Which two steps of the boric acid preparation both depend on boric acid being less soluble when cold?', ['Cooling to room temperature before filtering, and washing the crystals with cold water', 'Cooling forms crystals; the cold wash loses less product (Ex. 10 pp. 4-6).'], ['Heating to 80 °C, and adding HCl dropwise', 'Dropwise HCl controls the heat released (Ex. 10 p. 3).'], ['Using a Büchner funnel, and labelling the container', 'The Büchner funnel speeds filtration (Ex. 10 p. 5).'], ['Dissolving in 50 mL water, and the methanol flame test', 'The flame test checks identity (Ex. 10 p. 10).']],
    ['lab3-ba-ev-hcl', 'ev', 'ten:3', 'A student pours all 10 mL of concentrated HCl into the hot borate solution at once. The best judgment is:', ['Poor: dropwise addition controls the heat released and prevents local excess acidity and splashing', 'This is why HCl is added in small portions (Ex. 10 p. 3).'], ['Acceptable: the total HCl is the same, so nothing changes', 'The rate of addition matters for heat and splashing (Ex. 10 p. 3).'], ['Better: fast addition gives larger crystals', 'Crystals form on cooling, not from fast addition (Ex. 10 p. 4).'], ['Poor, because HCl cannot convert borate to boric acid', 'HCl converts borate to boric acid (Ex. 10 p. 3).']]
  ]
};
