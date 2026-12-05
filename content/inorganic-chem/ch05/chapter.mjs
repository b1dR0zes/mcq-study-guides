/* Chapter 5. Page numbers are the book's printed pages. Page 80 is references only. */
export default {
  number: 5,
  title: 'Gastrointestinal Agents',
  pages: [69, 80],
  intro: {
    html: 'The gastrointestinal tract breaks food into nutrients the body can absorb. When it fails, inorganic agents help: acidifiers, antacids, protectives and adsorbents, and saline cathartics.',
    page: 69
  },
  blankPages: [80],
  objectives: [
    'Name the four groups of GI agents and the pharmacist’s duty with them.',
    'Explain achlorhydria and how dilute hydrochloric acid is given.',
    'List the criteria for an ideal antacid and the side effects of each antacid cation.',
    'Compare sodium, aluminum, calcium and magnesium antacids by action, drawbacks and dose.',
    'Match each combination antacid and protective-adsorbent with its contents and use.',
    'Tell the four laxative types apart and match each saline cathartic with its synonyms and dose.'
  ],
  terms: [
    ['Achlorhydria', 'Absence of hydrochloric acid in the gastric secretions', 70],
    ['Gastritis', 'General inflammation of the gastric mucosa', 70],
    ['Peptic ulcer', 'A circumscribed lesion: esophageal, gastric or duodenal', 70],
    ['Antacid', 'Alkaline base that neutralizes excess gastric HCl and inactivates pepsin', 70],
    ['Milk-alkali syndrome', 'Burnett syndrome, from long use of large doses of sodium bicarbonate or calcium carbonate with much milk', 72],
    ['Precipitated chalk', 'Precipitated calcium carbonate (Tums)', 72],
    ['Milk of magnesia', 'Magnesium hydroxide, also called magnesia magma', 73],
    ['Calcined magnesia', 'Magnesium oxide', 73],
    ['Simethicone', 'Antacid additive that lowers the surface tension of gas bubbles so they merge and pass', 74],
    ['Reflux esophagitis', 'Inflammation of the esophagus from regurgitated stomach contents', 75],
    ['Spanish white', 'Bismuth subnitrate', 76],
    ['Bolus Alba', 'Kaolin, also called porcelain clay or China clay', 76],
    ['Laxative habit', 'Dependence and loss of spontaneous bowel rhythm from prolonged laxative use', 77],
    ['Epsom salt', 'Magnesium sulfate, also called bitter salt', 78],
    ['Rochelle salt', 'Potassium sodium tartrate, also called Seignette salt', 78],
    ['Glauber’s salt', 'Sodium sulfate, a nonofficial saline cathartic', 79]
  ],
  plan: [
    { number: '5.1', slug: 'gi-tract-acidifiers-antacids', title: 'GI tract, acidifiers and antacid basics', pages: [69, 71] },
    { number: '5.2', slug: 'sodium-aluminum-antacids', title: 'Sodium and aluminum antacids', pages: [71, 72] },
    { number: '5.3', slug: 'calcium-magnesium-antacids', title: 'Calcium and magnesium antacids', pages: [72, 74] },
    { number: '5.4', slug: 'combination-antacids', title: 'Combination antacids', pages: [74, 75] },
    { number: '5.5', slug: 'protectives-adsorbents', title: 'Protectives and adsorbents', pages: [75, 76] },
    { number: '5.6', slug: 'laxatives-saline-cathartics', title: 'Laxatives and saline cathartics', pages: [77, 79] }
  ]
};
