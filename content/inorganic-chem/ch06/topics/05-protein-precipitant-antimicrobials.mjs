/* 6.5 Protein-precipitant antimicrobials. Source: pp. 89–91. */
const S = (n) => `<sub>${n}</sub>`;
export default {
  slug: 'protein-precipitant-antimicrobials',
  number: '6.5',
  title: 'Protein-precipitant antimicrobials',
  pages: [89, 91],
  intro: { html: 'Silver, sulfur, boron and antimony compounds act by precipitating protein. Silver treats burns and newborn eyes; sulfur treats scabies and oily skin; boric acid washes the eyes.', page: 89 },
  quick: [
    {
      type: 'table',
      id: 'precipitants',
      title: 'Protein-precipitant products',
      page: [89, 91],
      columns: [{ label: 'Agent' }, { label: 'Also called', recall: true }, { label: 'Main uses', recall: true }],
      rows: [
        ['Silver nitrate', 'Lunar caustic, Azotas Argenticus, Cristales Lunares, lapis infernalis', 'Bacteriostatic; burn dressings; newborn eye drops'],
        ['Sublimed sulfur', 'Flowers of sulfur, azufre', 'Ointments for scabies'],
        ['Precipitated sulfur', 'Milk of sulfur', 'Scabicide; seborrhea, acne, psoriasis'],
        ['Sulfurated potash', 'Liver of sulfur', 'Parasiticide; acne, psoriasis; white lotion; source of sulfide'],
        ['Selenium sulfide', 'Selenium disulfide', 'Anti-seborrheic'],
        ['Cadmium sulfide', 'None given', 'Anti-seborrheic; less irritating than selenium; limited by toxicity'],
        ['Boric acid', 'None given', 'Bacteriostatic eye wash'],
        ['Sodium borate', 'None given', 'External use in 1–2% solutions and raw form; eye wash'],
        ['Antimony potassium tartrate', 'Tartar emetic', 'Schistosomiasis; drug of choice for Schistosoma japonicum']
      ]
    },
    {
      type: 'numbers',
      id: 'precipitant-numbers',
      items: [
        { n: '0.5%', label: 'Silver nitrate wet dressing for third-degree burns', page: 89 },
        { n: '1%', label: 'Silver nitrate eye solution for newborns', page: 90 },
        { n: '10%', label: 'Precipitated sulfur scabicide ointment or paste', page: 90 }
      ]
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Long use of silver darkens the skin (<b>argyria</b>) as free silver deposits below the epidermis.', page: 90 },
        { html: 'Silver ion treatment can upset electrolytes by <b>precipitating chloride</b>.', page: 90 },
        { html: 'Antimony potassium tartrate was <b>formerly</b> an emetic and expectorant; officially it treats schistosomiasis.', page: 91 }
      ]
    }
  ],
  full: [
    {
      id: 'silver-nitrate',
      title: 'Silver nitrate (AgNO₃)',
      page: [89, 90],
      official: 'USP 38 / NF 33',
      groups: [
        ['Uses', [
          ['Synonyms: Azotas Argenticus, Cristales Lunares, lunar caustic, lapis infernalis (see <a href="@ch01/coinage-metals#silver">1.3 Silver</a>).', 89],
          ['Bacteriostatic; an antimicrobial in solution.', 89],
          ['Its most recent important use: a 0.5% aqueous solution as a wet dressing on third-degree burns.', 89],
          ['Silver nitrate ophthalmic solution, 1%, is instilled in the eyes of newborns whose mothers have gonorrhea.', 90],
          ['Silver salts work against gonococci; two drops in each eye prevent gonococcal infection.', 90],
          ['Silver ion reduces infection by Staphylococcus aureus, Proteus species and Pseudomonas aeruginosa.', 90],
          ['Toughened silver nitrate (lunar caustic) is an escharotic and germicide, especially for small septic wounds and ulcers (see <a href="@ch03/nonessential-silver-to-strontium#silver-barium-cadmium">3.6 Silver</a>).', 90]
        ]],
        ['Disadvantages', [
          ['Long use darkens the skin as free silver deposits below the epidermis: argyria.', 90],
          ['A common side effect is electrolyte imbalance, because silver precipitates chloride.', 90]
        ]]
      ]
    },
    {
      id: 'sulfur-compounds',
      title: 'Sulfur-containing compounds',
      page: [90, 91],
      groups: [
        ['Elemental sulfur USP 38 / NF 33', [
          ['Sublimed sulfur (flowers of sulfur, azufre): used to prepare ointments for scabies (see <a href="@ch01/chalcogens-chromium#sulfur">1.8 Sulfur</a>).', 90],
          ['Precipitated sulfur (milk of sulfur): a parasiticide, specifically a scabicide as a 10% ointment or paste.', 90],
          ['Sulfur is mainly a skin agent for seborrhea, acne and psoriasis. Its keratolytic property makes it useful in preparations.', 90],
          ['Seborrhea: abnormal sebum secretion from the sebaceous glands, giving the skin an oily or scaly look.', 90]
        ]],
        ['Sulfides', [
          [`Sulfurated potash (printed K${S(4)}S${S(3)}O${S(2)}), liver of sulfur: a parasiticide; treats acne and psoriasis.`, 90],
          ['It is also used to prepare white lotion, and is a source of sulfide (a pharmaceutical aid).', 91],
          [`Selenium sulfide (SeS${S(2)}) USP 38 / NF 33, selenium disulfide: an anti-seborrheic.`, 91],
          ['Cadmium sulfide (CdS): an anti-seborrheic like selenium but less irritating; limited use because of its toxicity (see <a href="@ch03/nonessential-silver-to-strontium#silver-barium-cadmium">3.6 Cadmium</a>).', 91]
        ]]
      ]
    },
    {
      id: 'boron-antimony',
      title: 'Boric acid, sodium borate and antimony',
      page: 91,
      official: 'USP 38 / NF 33',
      groups: [
        ['Boron compounds', [
          `Boric acid (H${S(3)}BO${S(3)}): a weak bacteriostatic agent, non-irritating on intact skin and mucous membranes (see <a href="@ch02/official-acids#boric-acid">2.2 Boric acid</a>).`,
          'Use: a bacteriostatic eye wash.',
          `Sodium borate (Na${S(2)}B${S(4)}O${S(7)}·10H${S(2)}O): used externally in 1–2% solutions and in raw form, as an eye wash.`
        ]],
        ['Antimony potassium tartrate', [
          `Formula K${S(2)}Sb${S(2)}(C${S(4)}H${S(2)}O${S(6)})${S(2)}. Synonym: tartar emetic (see <a href="@ch03/nonessential-fluoride-to-aluminum#arsenic-antimony-aluminum">3.5 Antimony</a>).`,
          'Formerly an emetic and expectorant.',
          'Officially a treatment for schistosomiasis.',
          'The drug of choice for Schistosoma japonicum infection; better agents exist for other species.'
        ]]
      ]
    }
  ],
  summary: [
    'Silver nitrate (lunar caustic): 0.5% dressings for third-degree burns; 1% eye drops for newborns of mothers with gonorrhea; argyria and chloride loss.',
    'Sulfur: sublimed (flowers) and precipitated (milk, 10% scabicide); keratolytic for seborrhea, acne, psoriasis.',
    'Liver of sulfur: parasiticide, white lotion. Selenium sulfide: anti-seborrheic; cadmium sulfide less irritating but toxic.',
    'Boric acid and sodium borate: eye washes. Tartar emetic: schistosomiasis, drug of choice for S. japonicum.'
  ],
  rapid: [
    ['Organisms silver ion reduces infection from', 'Staphylococcus aureus, Proteus species, Pseudomonas aeruginosa', 90],
    ['Toughened silver nitrate use (antimicrobial)', 'escharotic and germicide for small septic wounds and ulcers', 90],
    ['Prophylactic silver dose for newborn eyes', 'two drops in each eye', 90],
    ['Sublimed sulfur synonyms', 'flowers of sulfur, azufre', 90],
    ['Property that makes sulfur useful in skin preparations', 'keratolytic', 90],
    ['Sulfurated potash uses', 'parasiticide; acne, psoriasis; white lotion; sulfide source', 91],
    ['Boric acid on intact skin', 'weak bacteriostatic, non-irritating', 91],
    ['Tartar emetic former uses', 'emetic and expectorant', 91]
  ],
  questions: [
    ['ch06-pr-burns', 'a', 89, 'A patient has third-degree burns. How does the book use silver nitrate for them?', ['As a 0.5% aqueous solution in wet dressings', 'This is its most recent important use (p. 89).'], ['As a 1% eye solution', '1% is the newborn eye solution (p. 90).'], ['As a toughened stick', 'Toughened silver nitrate is an escharotic for small septic wounds (p. 90).'], ['As a 10% ointment', '10% is the sulfur scabicide strength (p. 90).']],
    ['ch06-pr-newborn', 'r', 90, 'Who receives 1% silver nitrate ophthalmic solution?', ['Newborns whose mothers have gonorrhea', 'This is the book’s use (p. 90).'], ['Adults with seborrhea', 'Selenium sulfide treats seborrhea (p. 91).'], ['Patients with Vincent’s angina', 'Povidone iodine gargles treat Vincent’s angina (p. 89).'], ['Patients with athlete’s foot', 'Permanganate wet dressings treat athlete’s foot (p. 87).']],
    ['ch06-pr-chloride', 'u', 90, 'Why can silver ion treatment cause electrolyte imbalance?', ['Silver precipitates chloride', 'This is the book’s explanation (p. 90).'], ['Free silver deposits below the epidermis', 'That causes argyria, a skin darkening (p. 90).'], ['Silver releases oxygen', 'Released oxygen is permanganate’s action (p. 87).'], ['Silver forms HCl by hydrolysis', 'HCl from hydrolysis is an aluminum chloride problem (p. 92).']],
    ['ch06-pr-scabies', 'r', 90, 'Which agent is a scabicide as a 10% ointment or paste?', ['Precipitated sulfur', 'The book gives this use (p. 90).'], ['Selenium sulfide', 'Selenium sulfide is an anti-seborrheic (p. 91).'], ['Boric acid', 'Boric acid is a bacteriostatic eye wash (p. 91).'], ['Zinc sulfate', 'Zinc sulfate is an ophthalmic astringent (p. 94).']],
    ['ch06-pr-liver', 'r', 90, 'What is liver of sulfur?', ['Sulfurated potash', 'The book gives this synonym (p. 90).'], ['Precipitated sulfur', 'Precipitated sulfur is milk of sulfur (p. 90).'], ['Sublimed sulfur', 'Sublimed sulfur is flowers of sulfur (p. 90).'], ['Selenium sulfide', 'Selenium sulfide is selenium disulfide (p. 91).']],
    ['ch06-pr-cds', 'u', 91, 'How does cadmium sulfide compare with selenium sulfide as an anti-seborrheic?', ['It is less irritating, but its toxicity limits its use', 'This is the book’s comparison (p. 91).'], ['It is more irritating', 'The book says it is less irritating (p. 91).'], ['It is the drug of choice', 'Its use is limited by toxicity (p. 91).'], ['It is used as an eye wash', 'Boric acid and sodium borate are eye washes (p. 91).']],
    ['ch06-pr-boric', 'r', 91, 'What does the book give as the use of boric acid in this chapter?', ['A bacteriostatic eye wash', 'This is its listed use (p. 91).'], ['Treatment of schistosomiasis', 'Antimony potassium tartrate treats schistosomiasis (p. 91).'], ['An anti-seborrheic', 'Selenium and cadmium sulfides are anti-seborrheics (p. 91).'], ['An antiperspirant', 'Aluminum chlorohydrate is the antiperspirant (p. 92).']],
    ['ch06-pr-japonicum', 'a', 91, 'A patient has an infection with Schistosoma japonicum. Which agent does the book call the drug of choice?', ['Antimony potassium tartrate', 'The book names it for S. japonicum (p. 91).'], ['Potassium arsenite', 'Fowler’s solution treats trypanosomiasis and amoebiasis (p. 50).'], ['Silver nitrate', 'Silver nitrate is bacteriostatic and used on burns and newborn eyes (pp. 89–90).'], ['Sodium borate', 'Sodium borate is an eye wash (p. 91).']]
  ]
};
