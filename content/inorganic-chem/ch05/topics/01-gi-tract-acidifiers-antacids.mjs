/* 5.1 GI tract, acidifiers and antacid basics. Source: pp. 69–71. */
export default {
  slug: 'gi-tract-acidifiers-antacids',
  number: '5.1',
  title: 'GI tract, acidifiers and antacid basics',
  pages: [69, 71],
  intro: { html: 'Too little stomach acid calls for an acidifier; too much calls for an antacid. This topic covers the GI tract, achlorhydria, peptic ulcers and what makes a good antacid.', page: 69 },
  quick: [
    {
      type: 'diagram',
      id: 'gi-diagram',
      art: 'gitract',
      title: 'The GI tract, mouth to anus',
      page: 69,
      caption: 'Simplified drawing.',
      labels: { oral: 'Oral cavity', pharynx: 'Pharynx', esophagus: 'Esophagus', stomach: 'Stomach', small: 'Small intestine', large: 'Large intestine', rectum: 'Rectum', anus: 'Anus' }
    },
    {
      type: 'numbers',
      id: 'acid-numbers',
      items: [
        { n: 'pH 1 to 4', label: 'Stomach pH, from empty to full', page: 70 },
        { n: '45 mEq/h', label: 'Hydrochloric acid secreted after a meal (about)', page: 70 },
        { n: '156 mEq', label: 'One antacid dose an hour after a meal; neutralizes for up to two hours', page: 70 },
        { n: '15 mEq', label: 'Acid from 5 mL dilute HCl in 200 mL water (about)', page: 70 }
      ]
    },
    {
      type: 'table',
      id: 'peptic-ulcers',
      title: 'The three peptic ulcers',
      page: 70,
      columns: [{ label: 'Type' }, { label: 'Site', recall: true }, { label: 'Common complication', recall: true }],
      rows: [
        ['Esophageal', 'Lower end of the esophagus', 'None given'],
        ['Gastric', 'Stomach', 'Malignancy and hemorrhage'],
        ['Duodenal', 'Duodenum', 'Perforation (more common than in gastric)']
      ]
    },
    {
      type: 'table',
      id: 'antacid-effects',
      title: 'Antacid side effects',
      page: 71,
      columns: [{ label: 'When' }, { label: 'Side effect', recall: true }],
      rows: [
        ['Taken with food', 'Impaired digestion'],
        ['Any antacid', 'Flatulence'],
        ['Magnesium-containing', 'Diarrhea'],
        ['Calcium- and aluminum-containing', 'Constipation'],
        ['Excessive, frequent intake', 'Metabolic alkalosis']
      ]
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Dilute HCl is taken <b>through a straw</b> so the acid does not touch the dental enamel.', page: 70 },
        { html: 'Malignancy and hemorrhage are common with <b>gastric</b> ulcers; perforation is more common with <b>duodenal</b> ulcers.', page: 70 },
        { html: 'An ideal antacid buffers in the <b>pH 4–6</b> range and is not absorbed, so it causes no systemic alkalosis.', page: 70 }
      ]
    }
  ],
  full: [
    {
      id: 'gi-overview',
      title: 'The GI tract and its agents',
      page: 69,
      groups: [
        ['The GI tract', [
          'A hollow muscular tube from the oral cavity through the pharynx, esophagus, stomach and intestines to the rectum and anus.',
          'Its main purpose is to break food into nutrients the body can absorb for energy.',
          'Digestion happens mainly in the stomach and small intestine, which break proteins, fats and carbohydrates into basic building blocks. Small molecules cross the small-intestine epithelium into the circulation.',
          'The large intestine reabsorbs excess water. Undigested material and waste leave the body by defecation.'
        ]],
        ['GI disorders and agents', [
          'In GI disease these functions fail, giving nausea, vomiting, diarrhea, malabsorption, constipation or obstruction.',
          'The agents: (1) products that alter gastric pH, (2) protectives for intestinal inflammation, (3) adsorbents for intestinal toxins, (4) cathartics or laxatives for constipation.',
          'Most need no prescription, so the pharmacist decides who may buy them.',
          'GI symptoms may signal a more serious condition. The pharmacist must explain how to use these agents and, more importantly, their limits.'
        ]]
      ]
    },
    {
      id: 'acidifiers',
      title: 'Acidifying agents',
      page: 70,
      groups: [
        ['Achlorhydria', [
          'The absence of hydrochloric acid in the gastric secretions; it calls for acidifying agents.',
          'Gastric acid kills bacteria in food and drink, softens fibrous foods and promotes formation of pepsin.',
          'The book adds that it hydrolyzes macromolecules such as carbohydrates in the stomach, so amylases cannot thrive.',
          'Achlorhydria may occur in chronic gastritis, carcinoma of the stomach and specific gastric surgery.'
        ]],
        ['Dilute hydrochloric acid', [
          'Dilute HCl USP 38 / NF 33, at 10% (w/v), relieves the GI symptoms of achlorhydria (see <a href="@ch02/official-acids#hydrochloric-acid">2.2 Hydrochloric acid</a>).',
          'Usual dose: 5 mL diluted to 200 mL of water, giving about 15 mEq of acid.',
          'It is taken through a straw so the acid does not touch the dental enamel.'
        ]]
      ]
    },
    {
      id: 'hyperacidity',
      title: 'Hyperacidity and antacids',
      page: 70,
      groups: [
        ['Hyperacidity and ulcers', [
          'Stomach pH runs from 1 (empty) to 4 (full).',
          'Hyperacidity can lead to gastritis, a general inflammation of the gastric mucosa, or worse, a peptic ulcer, a circumscribed lesion.',
          'Peptic ulcer types: esophageal (lower end of the esophagus), gastric (stomach) and duodenal (duodenum).',
          'Malignancy and hemorrhage are common with gastric ulcers; perforation is more common with duodenal ulcers.',
          'Tense people who hold in their emotions have more peptic ulcers than those who can release tension.'
        ]],
        ['How antacids work', [
          'Antacids alter gastric pH. These alkaline bases neutralize the excess HCl of gastritis and peptic ulcer.',
          'They also inactivate the proteolytic enzyme pepsin.',
          'About 45 mEq/h of HCl is secreted after a meal. One 156 mEq antacid dose an hour after a meal neutralizes the acid for up to two hours.'
        ]],
        ['The ideal antacid', [
          'Not absorbable, so it causes no systemic alkalosis.',
          'Not a laxative and not constipating (the printed wording runs these together).',
          'Acts quickly and over a long time.',
          'Releases little gas when it reacts with gastric HCl.',
          'Buffers in the pH 4–6 range.',
          'Inhibits pepsin.'
        ]]
      ]
    },
    {
      id: 'antacid-use',
      title: 'Using antacids',
      page: 71,
      groups: [
        ['Use and side effects', [
          'Antacids neutralize stomach acid to raise gastric pH, relieving the symptoms of hyperacidity.',
          'They are over-the-counter products, so pharmacists must give patients enough information to guide their therapy.',
          'Side effects: impaired digestion when taken with food, and flatulence.',
          'Diarrhea with magnesium antacids; constipation with calcium and aluminum antacids.',
          'Excessive, frequent intake may cause metabolic alkalosis (see <a href="@ch04/magnesium-phosphate-bicarbonate#bicarbonate">4.3 Bicarbonate</a>).'
        ]]
      ]
    }
  ],
  summary: [
    'GI agents: gastric pH products, protectives, adsorbents, cathartics or laxatives. Most are nonprescription, so the pharmacist explains their limits.',
    'Achlorhydria (no gastric HCl): dilute HCl 10% w/v, 5 mL in 200 mL water (about 15 mEq), through a straw.',
    'Stomach pH 1 to 4. Gastric ulcers: malignancy, hemorrhage; duodenal ulcers: perforation.',
    'Ideal antacid: not absorbed, not laxative or constipating, fast and long, little gas, buffers at pH 4–6, inhibits pepsin.'
  ],
  rapid: [
    ['Four groups of GI agents', 'gastric pH products, protectives, adsorbents, cathartics or laxatives', 69],
    ['Conditions with achlorhydria', 'chronic gastritis, stomach carcinoma, specific gastric surgery', 70],
    ['Dilute hydrochloric acid strength', '10% (w/v)', 70],
    ['Three jobs of gastric acid', 'kills bacteria, softens fibrous food, promotes pepsin', 70],
    ['Complications common with gastric ulcer', 'malignancy and hemorrhage', 70],
    ['HCl secreted after a meal', 'about 45 mEq/h', 70],
    ['Constipating antacids', 'calcium and aluminum antacids', 71],
    ['Result of excessive, frequent antacid intake', 'metabolic alkalosis', 71]
  ],
  questions: [
    ['ch05-gi-achlorhydria', 'r', 70, 'What is achlorhydria?', ['Absence of hydrochloric acid in the gastric secretions', 'The book defines it this way (p. 70).'], ['General inflammation of the gastric mucosa', 'That is gastritis (p. 70).'], ['A circumscribed lesion in the duodenum', 'That is a duodenal ulcer (p. 70).'], ['Inflammation of the esophagus from regurgitated stomach contents', 'That is reflux esophagitis (p. 75).']],
    ['ch05-gi-straw', 'u', 70, 'Why is dilute hydrochloric acid taken through a straw?', ['To keep the acid from touching the dental enamel', 'This is the book’s reason (p. 70).'], ['To dilute it further', 'It is diluted in 200 mL of water before it is taken (p. 70).'], ['To speed its absorption', 'The book’s reason is protecting the enamel (p. 70).'], ['To reduce gas release', 'The book’s reason is protecting the enamel (p. 70).']],
    ['ch05-gi-hcl-dose', 'r', 70, 'What is the usual dose of dilute hydrochloric acid?', ['5 mL diluted to 200 mL of water', 'This gives about 15 mEq of acid (p. 70).'], ['15 mL four to six times a day', 'This is the usual aluminum hydroxide dose (p. 71).'], ['156 mEq an hour after a meal', 'This is an antacid dose (p. 70).'], ['1 g four times daily', 'This is the usual magnesium trisilicate dose (p. 74).']],
    ['ch05-gi-perforation', 'r', 70, 'Which peptic ulcer more commonly perforates?', ['Duodenal ulcer', 'The book says perforation is more common with duodenal ulcers (p. 70).'], ['Gastric ulcer', 'Malignancy and hemorrhage are common with gastric ulcers (p. 70).'], ['Esophageal ulcer', 'The book gives no complication for esophageal ulcers (p. 70).'], ['Gastritis', 'Gastritis is general inflammation, not an ulcer (p. 70).']],
    ['ch05-gi-ideal-ph', 'r', 70, 'In what pH range should an ideal antacid buffer?', ['pH 4–6', 'This is the book’s criterion (p. 70).'], ['pH 1–4', 'This is the normal stomach range, empty to full (p. 70).'], ['pH 7.35–7.45', 'These are the limits of acidosis and alkalosis (p. 62).'], ['pH 8–10', 'The book gives pH 4–6 (p. 70).']],
    ['ch05-gi-mg-diarrhea', 'a', 71, 'A patient on an antacid develops diarrhea. Which kind of antacid most likely caused it?', ['Magnesium-containing', 'The book links diarrhea to magnesium antacids (p. 71).'], ['Calcium-containing', 'Calcium antacids cause constipation (p. 71).'], ['Aluminum-containing', 'Aluminum antacids cause constipation (p. 71).'], ['Sodium bicarbonate', 'Its drawbacks are belching, flatulence, sodium retention and systemic alkalosis (p. 71).']],
    ['ch05-gi-meal-dose', 'u', 70, 'How much antacid, given in one dose an hour after a meal, neutralizes gastric acid for up to two hours?', ['156 mEq', 'This is the book’s figure (p. 70).'], ['45 mEq', 'About 45 mEq/h is the HCl secreted after a meal (p. 70).'], ['15 mEq', 'About 15 mEq is the acid in a dose of dilute HCl (p. 70).'], ['300 mg', '300 mg is an aluminum hydroxide dose (p. 71).']]
  ]
};
