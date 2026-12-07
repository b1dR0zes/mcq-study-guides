/* 5.6 Laxatives and saline cathartics. Source: pp. 77–79. */
const S = (n) => `<sub>${n}</sub>`;
export default {
  slug: 'laxatives-saline-cathartics',
  number: '5.6',
  title: 'Laxatives and saline cathartics',
  pages: [77, 79],
  intro: { html: 'Cathartics quicken and increase bowel evacuation; laxatives are the mild ones. There are four laxative types. Saline cathartics work by osmosis and are taken with plenty of water.', page: 77 },
  quick: [
    {
      type: 'table',
      id: 'laxative-types',
      title: 'The four laxative types',
      page: 77,
      columns: [{ label: 'Type' }, { label: 'How it works', recall: true }, { label: 'Example', recall: true }],
      rows: [
        ['Stimulant', 'Stimulates motor activity; more water in the stool, faster colonic transit', 'Senna extract'],
        ['Bulk-forming', 'Non-digestible polysaccharides swell when wet; the bulk stimulates peristalsis', 'Psyllium seed, methyl cellulose'],
        ['Emollient', 'Lubricates compacted stool or softens it', 'Mineral oil (main lubricant)'],
        ['Saline cathartic', 'Raises osmotic load; the gut secretes fluid and the bulk stimulates peristalsis', 'Salts of biphosphate, phosphate, sulfate, tartrate; soluble magnesium salts']
      ]
    },
    {
      type: 'table',
      id: 'saline-products',
      title: 'Official saline cathartics',
      page: [78, 79],
      columns: [{ label: 'Salt' }, { label: 'Also called', recall: true }, { label: 'Use or dose', recall: true }],
      rows: [
        [`Sodium biphosphate (NaH${S(2)}PO${S(4)})`, 'Sodium dihydrogen phosphate, sodium acid phosphate, primary sodium phosphate', 'Urinary acidifier and cathartic'],
        [`Sodium phosphate (Na${S(2)}HPO${S(4)})`, 'Dibasic sodium phosphate, disodium hydrogen phosphate, secondary sodium phosphate', '4 g'],
        ['Potassium sodium tartrate', 'Rochelle salt, Seignette salt', 'Cathartic, hydragogue, in Seidlitz powder; 10 g'],
        [`Magnesium sulfate (MgSO${S(4)})`, 'Epsom salt, bitter salt', 'Cathartic by mouth, anticonvulsant by injection; 15 g'],
        ['Magnesium citrate solution', 'Citrate of magnesia, purgative lemonade, lemonada purgante', '200 mL'],
        [`Magnesium hydroxide (Mg(OH)${S(2)})`, 'Milk of magnesia, magnesia magma', 'Antacid 5 mL four times a day; cathartic 15–30 mL']
      ]
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Laxatives are for <b>short-term use</b>; the “laxative habit” causes dependence and loss of spontaneous bowel rhythm.', page: 77 },
        { html: 'Saline cathartics are taken with <b>plenty of water</b>, to prevent fluid loss and reduce nausea and vomiting.', page: 78 },
        { html: 'Never confuse sodium phosphate with commercial <b>tribasic</b> sodium phosphate, which is very alkaline and caustic.', page: 78 }
      ]
    }
  ],
  full: [
    {
      id: 'cathartic-uses',
      title: 'Cathartics and laxatives',
      page: 77,
      groups: [
        ['Definitions', [
          'Saline cathartics are purgatives that quicken and increase evacuation from the bowel. Laxatives are mild cathartics.',
          'Laxatives speed fecal passage or decrease fecal consistency, by promoting one or more of the mechanisms that cause diarrhea.',
          'They are for short-term use only. Prolonged use, the “laxative habit”, causes dependence and loss of spontaneous bowel rhythm.'
        ]],
        ['Uses (1971 A.M.A. Drug Evaluation)', [
          'To ease defecation with painful hemorrhoids or other rectal disorders.',
          'To avoid dangerous rises in blood pressure during defecation in hypertension, cerebral or arterial disease.',
          'To relieve acute constipation.',
          'To clear solid material from the intestine before certain roentgenographic studies.'
        ]]
      ]
    },
    {
      id: 'laxative-types-notes',
      title: 'Four types of laxatives',
      page: [77, 78],
      groups: [
        ['Stimulant, bulk-forming and emollient', [
          ['Stimulant laxatives act on the intestine in several ways, stimulating motor activity and affecting water reabsorption and secretion. All raise stool water and shorten colonic transit time. Example: senna extract.', 77],
          ['Bulk-forming laxatives are made from cellulose and other non-digestible polysaccharides that swell when wet; the added bulk stimulates peristalsis. Examples: psyllium seed and methyl cellulose.', 77],
          ['Emollient laxatives act as lubricants that ease passage of compacted stool, or as stool softeners. Mineral oil is the main lubricant laxative.', 77]
        ]],
        ['Saline cathartics', [
          ['They raise the osmotic load of the GI tract. They are salts of poorly absorbed anions, and sometimes cations.', 77],
          ['The body relieves the gut’s hypertonicity by secreting extra fluid into it; the added bulk stimulates peristalsis.', 77],
          ['Poorly absorbed anions that act as saline cathartics: biphosphate, phosphate, sulfate and tartrate.', 77],
          ['Soluble magnesium salts are cathartics because the magnesium ion is poorly absorbed.', 77],
          ['They are water-soluble and taken with large amounts of water, to prevent excessive fluid loss and to reduce nausea and vomiting if too hypertonic a solution reaches the stomach.', 78]
        ]]
      ]
    },
    {
      id: 'sodium-cathartics',
      title: 'Sodium- and potassium-containing cathartics',
      page: 78,
      official: 'USP 38 / NF 33',
      groups: [
        ['Sodium phosphates', [
          `Sodium biphosphate (NaH${S(2)}PO${S(4)}): sodium dihydrogen phosphate, sodium acid phosphate, primary sodium phosphate. Uses: urinary acidifier and cathartic.`,
          `Sodium phosphate (Na${S(2)}HPO${S(4)}): dibasic sodium phosphate, disodium hydrogen phosphate, secondary sodium phosphate. Usual dose: 4 g.`,
          'Never confuse it with commercial tribasic sodium phosphate, which is very alkaline and caustic and is not prescribed for intestinal use.'
        ]],
        ['Potassium sodium tartrate', [
          `Formula KNaC${S(4)}H${S(4)}O${S(6)}. Synonyms: Rochelle salt, Seignette salt.`,
          'Uses: a cathartic, a hydragogue, and an ingredient of Seidlitz powder. Usual dose: 10 g.'
        ]]
      ]
    },
    {
      id: 'magnesium-cathartics',
      title: 'Magnesium-containing cathartics',
      page: [78, 79],
      official: 'USP 38 / NF 33',
      groups: [
        ['Magnesium sulfate and citrate', [
          [`Magnesium sulfate (MgSO${S(4)}): Epsom salt, bitter salt (see <a href="@ch04/replacement-electrolytes#calcium-magnesium-rx">4.4 Magnesium sulfate</a>).`, 78],
          ['Uses: an active cathartic by mouth, an anticonvulsant by injection, and an anesthetic to reduce inflammation. Usual dose: 15 g.', 78],
          [`Magnesium citrate solution (C${S(6)}H${S(6)}MgO${S(7)}): citrate of magnesia, purgative lemonade, lemonada purgante. Usual dose: 200 mL.`, 79]
        ]],
        ['Magnesium hydroxide as a cathartic', [
          ['Milk of magnesia or magnesia magma: an antacid and a cathartic (see <a href="@ch05/calcium-magnesium-antacids#magnesium-antacids">5.3</a>).', 79],
          ['At an antacid dose of 300 to 600 mg it may have some laxative effect. At 2–4 g it is an antacid saline cathartic, because the intestine is poorly permeable to magnesium.', 79],
          ['As a cathartic it is given as an emulsion or suspension with citric acid and volatile oils for flavor.', 79],
          ['Citric acid lessens the effect of its alkalinity on soft glass; it may be left out if hard glass is used.', 79],
          ['Usual dose: as an antacid, 5 mL four times a day; as a cathartic, 15–30 mL.', 79]
        ]]
      ]
    },
    {
      id: 'nonofficial-cathartics',
      title: 'Nonofficial saline cathartics',
      page: 79,
      groups: [
        ['Four nonofficial salts', [
          'Sodium sulfate, or Glauber’s salt.',
          'Potassium phosphate: dibasic potassium phosphate, dipotassium hydrogen phosphate.',
          'Potassium bitartrate: cream of tartar, potassium acid tartrate, potassium hydrogen tartrate.',
          'Calomel: mercurous chloride, mild mercury chloride (see <a href="@ch01/volatile-metals#mercury">1.5 Mercury</a>).'
        ]]
      ]
    }
  ],
  summary: [
    'Cathartics quicken evacuation; laxatives are mild cathartics. Short-term only: the laxative habit causes dependence.',
    'Types: stimulant (senna), bulk-forming (psyllium, methyl cellulose), emollient (mineral oil), saline (osmotic).',
    'Saline anions: biphosphate, phosphate, sulfate, tartrate; soluble magnesium salts. Take with plenty of water.',
    'Rochelle salt 10 g; Epsom salt 15 g; magnesium citrate 200 mL; milk of magnesia 15–30 mL as cathartic. Nonofficial: Glauber’s salt, cream of tartar, calomel.'
  ],
  rapid: [
    ['Cathartic uses in the 1971 A.M.A. Drug Evaluation', 'painful hemorrhoids, blood pressure risk, acute constipation, before X-ray studies', 77],
    ['Stimulant laxative example', 'senna extract', 77],
    ['Main lubricant laxative', 'mineral oil', 77],
    ['Poorly absorbed saline anions', 'biphosphate, phosphate, sulfate, tartrate', 77],
    ['Sodium biphosphate uses', 'urinary acidifier and cathartic', 78],
    ['Magnesium citrate solution dose', '200 mL', 79],
    ['Milk of magnesia cathartic dose', '15–30 mL', 79],
    ['Cream of tartar', 'potassium bitartrate (nonofficial)', 79],
    ['Calomel', 'mercurous chloride, mild mercury chloride (nonofficial)', 79]
  ],
  questions: [
    ['ch05-lx-mild', 'u', 77, 'How do laxatives relate to cathartics?', ['Laxatives are mild cathartics', 'The book states this (p. 77).'], ['Laxatives are stronger than cathartics', 'The book calls laxatives mild cathartics (p. 77).'], ['Laxatives are adsorbents', 'Adsorbents treat diarrhea (p. 75).'], ['Laxatives are antacids', 'Antacids alter gastric pH (p. 70).']],
    ['ch05-lx-habit', 'u', 77, 'Why are laxatives meant for short-term use only?', ['Prolonged use causes dependence and loss of spontaneous bowel rhythm', 'This is the “laxative habit” (p. 77).'], ['They cause metabolic alkalosis', 'That is a risk of excessive antacid intake (p. 71).'], ['They stop working after one dose', 'The book’s reason is dependence (p. 77).'], ['They need a prescription', 'The book’s reason is dependence (p. 77).']],
    ['ch05-lx-bulk', 'r', 77, 'Psyllium seed and methyl cellulose are which type of laxative?', ['Bulk-forming', 'They are the book’s examples (p. 77).'], ['Stimulant', 'Senna extract is the stimulant example (p. 77).'], ['Emollient', 'Mineral oil is the main lubricant laxative (p. 77).'], ['Saline cathartic', 'Saline cathartics are salts of poorly absorbed ions (p. 77).']],
    ['ch05-lx-osmotic', 'u', 77, 'How do saline cathartics work?', ['They raise the osmotic load; the gut secretes fluid, and the bulk stimulates peristalsis', 'This is the book’s mechanism (p. 77).'], ['They lubricate compacted stool', 'That is how emollient laxatives work (p. 77).'], ['They swell when wet', 'That is how bulk-forming laxatives work (p. 77).'], ['They are absorbed and act on nerves', 'They work because their ions are poorly absorbed (p. 77).']],
    ['ch05-lx-water', 'u', 78, 'Why are saline cathartics taken with a large amount of water?', ['To prevent excessive fluid loss and reduce nausea and vomiting', 'This is the book’s reason (p. 78).'], ['To dissolve an insoluble salt', 'Saline cathartics are water-soluble (p. 78).'], ['To make the ions absorbable', 'They work because the ions are poorly absorbed (p. 77).'], ['To protect the dental enamel', 'That is why dilute HCl is taken through a straw (p. 70).']],
    ['ch05-lx-rochelle', 'r', 78, 'What is Rochelle salt?', ['Potassium sodium tartrate', 'The book gives this synonym (p. 78).'], ['Magnesium sulfate', 'Magnesium sulfate is Epsom salt or bitter salt (p. 78).'], ['Sodium sulfate', 'Sodium sulfate is Glauber’s salt (p. 79).'], ['Potassium bitartrate', 'Potassium bitartrate is cream of tartar (p. 79).']],
    ['ch05-lx-epsom', 'r', 78, 'Which saline cathartic is given by mouth as a cathartic and by injection as an anticonvulsant?', ['Magnesium sulfate', 'The book lists both uses (p. 78).'], ['Magnesium citrate solution', 'Only its synonyms and 200 mL dose are given (p. 79).'], ['Sodium biphosphate', 'It is a urinary acidifier and cathartic (p. 78).'], ['Potassium sodium tartrate', 'It is a cathartic, hydragogue and Seidlitz powder ingredient (p. 78).']],
    ['ch05-lx-citric', 'u', 79, 'Why is citric acid added to magnesium hydroxide cathartic mixtures?', ['To lessen the effect of its alkalinity on soft glass', 'This is the book’s reason (p. 79).'], ['To flavor the mixture', 'Volatile oils are added for flavor (p. 79).'], ['To strengthen the laxative action', 'The book’s reason is protecting soft glass (p. 79).'], ['To prevent hard lumps', 'Hard lumps concern mixing magnesium oxide with water (p. 73).']],
    ['ch05-ev-habit', 'ev', 77, 'A patient has taken a stimulant laxative every day for months to stay regular. The best judgment is:', ['Inappropriate: laxatives are for short-term use, and the habit causes dependence and loss of spontaneous bowel rhythm', 'Stated as the laxative habit (p. 77).'], ['Appropriate, because stimulant laxatives are safe for daily use', 'Laxatives are for short-term use (p. 77).'], ['Appropriate, if a bulk-forming laxative is added', 'The problem is long-term use itself (p. 77).'], ['Inappropriate, because stimulant laxatives do not work in the colon', 'They speed colonic transit (p. 77).']]
  ]
};
