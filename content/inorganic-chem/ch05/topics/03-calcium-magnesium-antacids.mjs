/* 5.3 Calcium and magnesium antacids. Source: pp. 72–74. */
const S = (n) => `<sub>${n}</sub>`;
export default {
  slug: 'calcium-magnesium-antacids',
  number: '5.3',
  title: 'Calcium and magnesium antacids',
  pages: [72, 74],
  intro: { html: 'Calcium antacids constipate; magnesium antacids loosen the bowel. That is why the two are often combined. Each salt has its own synonym, action and dose.', page: 72 },
  quick: [
    {
      type: 'table',
      id: 'ca-mg-antacids',
      title: 'Calcium and magnesium antacids',
      page: [72, 74],
      columns: [{ label: 'Antacid' }, { label: 'Also called', recall: true }, { label: 'Key point', recall: true }, { label: 'Usual dose', recall: true }],
      rows: [
        [`Calcium carbonate (CaCO${S(3)})`, 'Precipitated chalk (Tums)', 'Fast and popular; solubility depends on gastric HCl; CO₂ may cause flatulence', '1 g four to six times a day'],
        ['Tribasic calcium phosphate', 'Precipitated or tertiary calcium phosphate', 'Makes primary and secondary phosphate; no gas, no systemic alkalinizing', '1 to 4 g six or more times daily'],
        [`Magnesium carbonate (MgCO${S(3)})`, 'Carbonate of magnesia, heavy magnesium carbonate, magnesia', 'Carbonate reacts with gastric HCl', '500 mg to 2 g four times a day'],
        [`Magnesium hydroxide (Mg(OH)${S(2)})`, 'Milk of magnesia, magnesia magma', 'Forms magnesium chloride: mild laxative “salt action”; inhibits pepsin', '300 to 600 mg as antacid'],
        ['Magnesium oxide (MgO)', 'Calcined magnesia', 'Laxative, diuretic, antacid, arsenic antidote', '250 mg four times a day'],
        ['Magnesium trisilicate', 'None given', 'Forms colloidal silicic acid that protects the ulcer', '1 g four times daily'],
        ['Magnesium phosphate', 'Tribasic magnesium phosphate', 'None given', '1 g']
      ]
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Long use of large doses of sodium bicarbonate or calcium carbonate with much milk can cause <b>milk-alkali (Burnett) syndrome</b>.', page: 72 },
        { html: 'Magnesium antacids are contraindicated in <b>impaired renal function</b>; magnesium retention can cause magnesium poisoning.', page: 73 },
        { html: 'Add magnesium oxide <b>to</b> the water, not water to it, to avoid hard lumps.', page: 73 }
      ]
    }
  ],
  full: [
    {
      id: 'calcium-antacids',
      title: 'Calcium-containing antacids',
      page: [72, 73],
      groups: [
        ['In general', [
          ['They depend on their basic properties.', 72],
          ['They tend to constipate, so they are usually combined with magnesium.', 72],
          ['Prolonged large doses of sodium bicarbonate or calcium carbonate with large amounts of milk may cause milk-alkali syndrome (Burnett syndrome).', 72]
        ]],
        [`Precipitated calcium carbonate (CaCO${S(3)}) USP 38 / NF 33`, [
          ['Synonym: precipitated chalk; brand name Tums. Its fast action makes it popular (see <a href="@ch01/alkaline-earth-metals#calcium">1.4 Calcium</a>).', 72],
          ['Its action is limited by its solubility, which depends on gastric HCl consuming the dissolved carbonate.', 72],
          ['Contraindicated in renal disease, a history of urinary calculi, GI hemorrhage, hypertension or dehydration.', 72],
          ['Also contraindicated in electrolyte imbalance from excessive vomiting or aspiration of gastric contents.', 72],
          ['It tends to liberate CO₂, which may cause flatulence. Usual dose: 1 g four to six times a day.', 72]
        ]],
        ['Tribasic calcium phosphate', [
          [`Formula Ca${S(5)}(OH)(PO${S(4)})${S(3)}. Synonyms: precipitated calcium phosphate, tertiary calcium phosphate, calcium phosphate.`, 72],
          ['Recommended for hyperacidity.', 72],
          ['Action: producing primary and secondary phosphate lowers the H⁺ concentration of gastric HCl.', 72],
          ['Advantage: it makes no gas to cause flatulence and does not alkalinize the system.', 73],
          ['Usual dose: 1 to 4 g with water six or more times daily; for severe symptoms, 2 to 4 g every hour.', 73]
        ]]
      ]
    },
    {
      id: 'magnesium-antacids',
      title: 'Magnesium-containing antacids',
      page: [73, 74],
      official: 'USP 38 / NF 33',
      groups: [
        ['In general', [
          ['The magnesium cation has a laxative action.', 73],
          ['They are combined with aluminum and calcium antacids to balance constipating and laxative actions.', 73],
          ['Most magnesium is not absorbed, but some is absorbed and excreted by the kidneys, so they are contraindicated in impaired renal function.', 73],
          ['Magnesium retention may lead to magnesium poisoning (see <a href="@ch01/alkaline-earth-metals#magnesium">1.4 Magnesium</a>).', 73]
        ]],
        ['Magnesium carbonate and hydroxide', [
          [`Magnesium carbonate (MgCO${S(3)}): carbonate of magnesia, heavy magnesium carbonate, magnesia. The carbonate reacts with gastric HCl. Usual dose: 500 mg to 2 g four times a day.`, 73],
          [`Magnesium hydroxide (Mg(OH)${S(2)}): milk of magnesia, magnesia magma. Sold as an antacid, or as a laxative in high doses (see <a href="@ch05/laxatives-saline-cathartics#magnesium-cathartics">5.6</a>).`, 73],
          ['It forms magnesium chloride in the stomach, whose “salt action” in the intestine gives a mild laxative effect.', 73],
          ['It also neutralizes gastric acid, raising the pH of the stomach and duodenal bulb, and inhibits pepsin. Antacid dose: 300 to 600 mg.', 73]
        ]],
        ['Magnesium oxide (MgO)', [
          ['Synonym: calcined magnesia. Two kinds: light and heavy magnesium oxide.', 73],
          ['Marketed as a laxative, diuretic, antacid and antidote in arsenic poisoning.', 73],
          ['Give it in about 20 times its weight of water to prevent a gelatinous mass. Add the magnesia to the water, not the reverse, to avoid hard lumps.', 73],
          ['Usual dose: 250 mg four times a day.', 74]
        ]],
        ['Magnesium trisilicate and phosphate', [
          [`Magnesium trisilicate, printed as 2MgO·3SiO${S(3)}·xH${S(2)}O: a gastric antacid for peptic ulcer.`, 74],
          ['The colloidal silicic acid (hydrous silica) formed in the reaction adsorbs, protecting the ulcer from acid and peptic attack.', 74],
          ['Usual dose: 1 g four times daily.', 74],
          [`Magnesium phosphate (Mg${S(3)}(PO${S(4)})${S(2)}·5H${S(2)}O), tribasic magnesium phosphate: usual dose 1 g.`, 74]
        ]]
      ]
    }
  ],
  summary: [
    'Calcium antacids constipate and are combined with magnesium. Large doses of NaHCO₃ or CaCO₃ with much milk: milk-alkali (Burnett) syndrome.',
    'Calcium carbonate (precipitated chalk, Tums): fast; flatulence; many contraindications. Tribasic calcium phosphate: no gas, no systemic alkalinizing.',
    'Magnesium antacids are laxative; contraindicated in impaired renal function.',
    'Milk of magnesia forms magnesium chloride (salt action). Calcined magnesia: arsenic antidote, mixed into 20 times its weight of water. Trisilicate: silica protects ulcers.'
  ],
  rapid: [
    ['Calcium antacids are usually combined with', 'magnesium', 72],
    ['Calcium carbonate usual dose', '1 g four to six times a day', 72],
    ['Tribasic calcium phosphate dose', '1 to 4 g six or more times daily', 73],
    ['Magnesium antacid contraindication', 'impaired renal function', 73],
    ['Magnesium carbonate synonyms', 'carbonate of magnesia, heavy magnesium carbonate, magnesia', 73],
    ['Magnesium oxide uses', 'laxative, diuretic, antacid, arsenic antidote', 73],
    ['Magnesium trisilicate protective product', 'colloidal silicic acid (hydrous silica)', 74],
    ['Magnesium phosphate synonym', 'tribasic magnesium phosphate', 74]
  ],
  questions: [
    ['ch05-ca-milk-alkali', 'r', 72, 'What may result from prolonged large doses of sodium bicarbonate or calcium carbonate taken with large amounts of milk?', ['Milk-alkali syndrome (Burnett syndrome)', 'The book names this result (p. 72).'], ['Magnesium poisoning', 'Magnesium retention causes magnesium poisoning (p. 73).'], ['Phosphate depletion', 'Dihydroxyaluminum aminoacetate causes phosphate depletion (p. 72).'], ['Reflux esophagitis', 'Reflux esophagitis comes from regurgitated stomach contents (p. 75).']],
    ['ch05-ca-chalk', 'r', 72, 'What is precipitated chalk?', ['Precipitated calcium carbonate', 'The book gives this synonym (p. 72).'], ['Magnesium oxide', 'Magnesium oxide is calcined magnesia (p. 73).'], ['Tribasic calcium phosphate', 'Its synonyms are precipitated or tertiary calcium phosphate (p. 72).'], ['Kaolin', 'Kaolin is porcelain clay or China clay (p. 76).']],
    ['ch05-ca-calculi', 'u', 72, 'Which statement about calcium carbonate for patients with a history of urinary calculi is correct?', ['Calcium carbonate is contraindicated with a history of urinary calculi', 'This is on the book’s list of contraindications (p. 72).'], ['Calcium carbonate is the preferred choice', 'The book lists urinary calculi as a contraindication (p. 72).'], ['It is safe if taken with plenty of milk', 'Large doses with much milk risk milk-alkali syndrome (p. 72).'], ['Only magnesium antacids are a concern here', 'Calcium carbonate is itself contraindicated here (p. 72).']],
    ['ch05-ca-tcp-gas', 'r', 73, 'What advantage does tribasic calcium phosphate have as an antacid?', ['It makes no gas and does not alkalinize the system', 'This is its stated advantage (p. 73).'], ['It acts as a laxative', 'Magnesium is the laxative cation (p. 73).'], ['It releases CO₂ quickly', 'Calcium carbonate liberates CO₂ (p. 72).'], ['It is the fastest-acting antacid', 'Calcium carbonate is the one popular for its fast action (p. 72).']],
    ['ch05-mg-renal', 'r', 73, 'Which antacid group is contraindicated in impaired renal function?', ['Magnesium-containing antacids', 'Some absorbed magnesium is excreted by the kidneys, so these are contraindicated (p. 73).'], ['Aluminum phosphate', 'The book gives renal impairment as a contraindication for magnesium antacids (p. 73).'], ['Dihydroxyaluminum aminoacetate', 'Its listed side effects are constipation and phosphate depletion (p. 72).'], ['Tribasic calcium phosphate', 'The book gives renal impairment as a contraindication for magnesium antacids (p. 73).']],
    ['ch05-mg-oh-laxative', 'u', 73, 'How does magnesium hydroxide produce a mild laxative action?', ['It forms magnesium chloride in the stomach, which exerts a “salt action” in the intestine', 'This is the book’s mechanism (p. 73).'], ['It forms colloidal silicic acid', 'That is magnesium trisilicate (p. 74).'], ['It swells with water in the gut', 'Swelling is how bulk-forming laxatives work (p. 77).'], ['It lubricates the stool', 'Lubrication is how emollient laxatives work (p. 77).']],
    ['ch05-mg-oxide-mix', 'u', 73, 'How should magnesium oxide be mixed with water?', ['Add it to about 20 times its weight of water, not water to it', 'This prevents a gelatinous mass and hard lumps (p. 73).'], ['Add water to the powder', 'This order risks hard lumps (p. 73).'], ['Mix it with an equal weight of water', 'The book says about 20 times its weight of water (p. 73).'], ['Dissolve it in citric acid', 'Citric acid goes into magnesium hydroxide cathartic mixtures (p. 79).']],
    ['ch05-mg-arsenic', 'r', 73, 'Which magnesium antacid is also an antidote in arsenic poisoning?', ['Magnesium oxide', 'The book lists this use (p. 73).'], ['Magnesium carbonate', 'Its carbonate reacts with gastric HCl; no antidote use is given (p. 73).'], ['Magnesium trisilicate', 'It protects peptic ulcers (p. 74).'], ['Magnesium phosphate', 'Only its synonym and dose are given (p. 74).']],
    ['ch05-ap-burnett', 'ap', 72, 'After months of large doses of calcium carbonate taken with a lot of milk, a patient falls ill. The likely condition is:', ['Milk-alkali (Burnett) syndrome', 'Long use of large doses of calcium carbonate with much milk can cause it (p. 72).'], ['Magnesium poisoning', 'That comes from magnesium antacids in impaired renal function (p. 73).'], ['The laxative habit', 'That comes from long laxative use (p. 77).'], ['Wilson’s disease', 'Wilson’s disease is copper toxicity (p. 45).']]
  ]
};
