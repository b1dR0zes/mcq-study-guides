/* Chapter 1. Page numbers are the book's printed pages. Pages 22–23 end with the reference list; page 24 is blank. */
export default {
  number: 1,
  title: 'The Groupings of the Elements: Properties, Compounds, and Uses',
  pages: [1, 24],
  intro: {
    html: 'This chapter walks through the periodic table group by group. Elements in a group behave alike because of their outermost electron shells. For each group the book lists its members, shared properties, and the compounds that matter in pharmacy.',
    page: 1
  },
  blankPages: [23, 24],
  objectives: [
    'Explain the three group-numbering systems and the hybrid system the book uses.',
    'Name the members of each group and the property they share.',
    'Match each pharmaceutically important compound with its synonym and use.',
    'Recall the antidote the book gives for each poisonous element or compound.',
    'Recall the diseases the book links to exposure to an element (baritosis, itai-itai, Minamata, silicosis).',
    'Recall the radioactive isotopes the book names and what each is used for.'
  ],
  terms: [
    ['Edema', 'Abnormal infiltration and excess build-up of serous fluid in connective tissue or a serous cavity', 3],
    ['Deliquescent', 'Strongly absorbs moisture from the air and liquefies on exposure', 3],
    ['Gastric antacid', 'Agent that neutralizes acid in the stomach', 7],
    ['Cathartic', 'Agent that eases defecation; stronger than a laxative', 7],
    ['Emetic', 'Agent used to induce vomiting', 8],
    ['Astringent', 'Agent that causes shrinking or firming of tissues', 9],
    ['Protective', 'Agent with no pharmacologic effect that only gives a physical barrier against abrasion and harsh substances', 10],
    ['Catenation', 'Ability of an element (carbon) to form chains', 11],
    ['Baritosis', 'Benign pneumoconiosis from long-term exposure to barium dust', 8],
    ['Itai-itai disease', '“Ouch ouch” disease from drinking water contaminated with cadmium', 9],
    ['Minamata disease', 'Chronic poisoning by alkyl mercury compounds from industrial waste', 9],
    ['Silicosis', 'Lung condition like chronic tuberculosis after 7 years or more of breathing silicon “respirable dust”', 11],
    ['Hypoxia', 'Low oxygen levels in the blood', 16],
    ['Hematinic', 'Agent that increases the hemoglobin content of the blood', 21],
    ['Dehydrogenation', 'Chemical reaction that removes hydrogen from a molecule', 20]
  ],
  plan: [
    { number: '1.1', slug: 'numbering-noble-gases', title: 'Group numbering and the noble gases', pages: [1, 2] },
    { number: '1.2', slug: 'alkali-metals', title: 'Alkali metals and ammonium', pages: [3, 4] },
    { number: '1.3', slug: 'coinage-metals', title: 'Coinage metals', pages: [5, 6] },
    { number: '1.4', slug: 'alkaline-earth-metals', title: 'Alkaline earth metals', pages: [6, 8] },
    { number: '1.5', slug: 'volatile-metals', title: 'Volatile metals', pages: [8, 9] },
    { number: '1.6', slug: 'boron-carbon', title: 'Boron family, Group 3 and carbon family', pages: [9, 12] },
    { number: '1.7', slug: 'titanium-nitrogen-vanadium', title: 'Titanium subgroup, nitrogen family and vanadium subgroup', pages: [12, 15] },
    { number: '1.8', slug: 'chalcogens-chromium', title: 'Chalcogens and chromium subgroup', pages: [16, 17] },
    { number: '1.9', slug: 'halogens', title: 'The halogens', pages: [18, 19] },
    { number: '1.10', slug: 'manganese-iron-platinum', title: 'Manganese subgroup, iron triad and platinum metals', pages: [20, 22] }
  ]
};
