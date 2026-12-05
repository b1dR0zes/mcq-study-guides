/* 1.8 Chalcogens and chromium subgroup. Source: pp. 16–17. */
const S = (n) => `<sub>${n}</sub>`;
const H2O2 = `H${S(2)}O${S(2)}`;
export default {
  slug: 'chalcogens-chromium',
  number: '1.8',
  title: 'Chalcogens and chromium subgroup',
  pages: [16, 17],
  intro: { html: 'Group VIA runs from non-metallic oxygen to metallic polonium. Oxygen gives hydrogen peroxide, sulfur gives skin remedies, and selenium is a trace element and a dandruff treatment. Group VIB adds chromium and molybdenum.', page: 16 },
  quick: [
    {
      type: 'elements',
      id: 'chalcogen-tiles',
      title: 'Group VIA / Group 16: the chalcogens',
      page: 16,
      items: [
        [8, 'O', 'Oxygen', 'Most abundant element in the crust; treats hypoxia'],
        [16, 'S', 'Sulfur', 'Brimstone; scabicide, keratolytic'],
        [34, 'Se', 'Selenium', 'Trace element; sulfide for dandruff'],
        [52, 'Te', 'Tellurium', 'No use given in this chapter'],
        [84, 'Po', 'Polonium', 'Metallic; radioisotope from actinide decay']
      ]
    },
    {
      type: 'numbers',
      id: 'peroxide-numbers',
      title: 'Hydrogen peroxide strengths',
      items: [
        { n: '3%', label: 'Topical solution: mild, fast-acting oxidizing germicide. Equals “ten volume”.', page: 16 },
        { n: '6%', label: 'The only common bleach mild enough for hair', page: 16 },
        { n: '30%', label: 'Concentrate: must not be applied on skin', page: 16 },
        { n: '3, 6, 30, 70, 90%', label: 'Strengths available; 3% and 6% are the common ones', page: 16 }
      ]
    },
    {
      type: 'table',
      id: 'sulfur-products',
      title: 'Sulfur products',
      page: [16, 17],
      columns: [{ label: 'Product' }, { label: 'Use', recall: true }],
      rows: [
        ['Precipitated sulfur (in ointments)', 'Scabicide'],
        ['Sulfur ointments and lotions', 'Keratolytics'],
        ['Sublimed sulfur', 'Cathartic'],
        ['Sulfurated potash', 'Psoriasis and other skin conditions; parasiticide'],
        ['Sulfurated lime topical solution', 'Scabicide; keratolytic for acne'],
        ['White lotion USP', 'Astringent and protective']
      ]
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Peroxide strength is given as <b>volume strength</b>, the volume of active oxygen it yields: ten volume is 3%.', page: 16 },
        { html: 'Oxygen combines directly with every element <b>except</b> mercury, silver, gold and the platinum family.', page: 16 },
        { html: 'Keep selenium sulfide away from the eyes and mouth: it damages the sensitive membranes.', page: 17 }
      ]
    }
  ],
  full: [
    {
      id: 'chalcogen-group',
      title: 'Group VIA / Group 16: chalcogens',
      page: 16,
      groups: [['The group', [
        'Members: oxygen (O, 8), sulfur (S, 16), selenium (Se, 34), tellurium (Te, 52), polonium (Po, 84).',
        'Oxygen is non-metallic; polonium is metallic and occurs as a radioisotope from the decay of the actinide elements.',
        'Sulfur occurs in the Earth’s crust free and combined, as metal sulfides and sulfates.',
        'Allotropic forms of sulfur: rhombic, monoclinic, mobile, viscous, and plastic or amorphous.'
      ]]]
    },
    {
      id: 'oxygen',
      title: 'Oxygen and hydrogen peroxide',
      page: 16,
      groups: [
        ['Oxygen', [
          'The most abundant element in the Earth’s crust.',
          'A therapeutic gas for hypoxia, low oxygen levels in the blood.',
          'Very reactive: under the right conditions it combines directly with all elements except mercury, silver, gold and the platinum family.',
          `Ozone (O${S(3)}), an allotrope of oxygen, is a powerful oxidizing agent.`
        ]],
        ['Hydrogen peroxide', [
          `Hydrogen peroxide USP 38 / NF 33 (${H2O2}) comes as 3%, 6%, 30%, 70% and 90% solutions; 3% and 6% are the common ones.`,
          'Its concentration is given as volume strength: ten volume is 3%. The strength is the volume of active oxygen it yields.',
          'The 30% concentrate must not be applied on skin.',
          'The 3% topical solution is a mild, fast-acting oxidizing germicide that destroys pathogenic bacteria.',
          'The 6% solution is the only common bleach mild enough for hair.',
          'Its solutions yield nascent oxygen, the basis of its germicide and deodorant actions.'
        ]]
      ]
    },
    {
      id: 'sulfur',
      title: 'Sulfur',
      page: [16, 17],
      groups: [['Facts', [
        ['Also called brimstone.', 16],
        ['Precipitated sulfur USP 38 / NF 33 in ointments is a scabicide.', 16],
        ['Sulfur ointments and lotions are keratolytics.', 16],
        ['Sublimed sulfur USP 38 / NF 33 is a cathartic.', 16],
        ['Sulfurated potash, as lotions, ointments and solutions, treats psoriasis and other skin conditions and is a parasiticide. Store it tightly sealed so it cannot react with oxygen and carbon dioxide.', '16–17'],
        ['Sulfurated lime topical solution: scabicide and keratolytic for acne.', 17],
        ['White lotion USP: astringent and protective. Made by adding freshly prepared, filtered sulfurated potash solution to zinc sulfate solution.', 17]
      ]]]
    },
    {
      id: 'selenium',
      title: 'Selenium',
      page: 17,
      groups: [['Facts', [
        'Toxic in large doses; absorbed very slowly through the skin.',
        'An important trace element.',
        'Selenomethionine (<sup>75</sup>Se) injection USP helps diagnose pancreatic tumors and growths.',
        'Selenium sulfide USP 38 / NF 33 (and lotion USP), as a 2.5% suspension, treats seborrheic dermatitis. It must not touch the eyes or mouth, as it damages the sensitive membranes.'
      ]]]
    },
    {
      id: 'chromium-group',
      title: 'Group VIB / Group 6: chromium subgroup',
      page: 17,
      groups: [
        ['The group', [
          'Members: chromium (Cr, 24), molybdenum (Mo, 42), tungsten (W, 74), uranium (U, 92).',
          'All distinctly metallic. Their oxides (those of higher molecular weight) are acidic and form a series of compounds resembling Group VIA.',
          'They tend to unite with oxygen and replace the hydrogen of acids to form salts; this increases with atomic number.',
          'Molybdenum and tungsten are definitely acidic; uranium is both acid- and base-forming.'
        ]],
        ['Chromium', [
          '<sup>51</sup>Cr is a biological tracer in certain hematological procedures.',
          'Official: chromic chloride USP 38 / NF 33 (printed as CrCl<sub>2</sub>) and chromium picolinate USP 38 / NF 33.'
        ]],
        ['Molybdenum', [
          'The only official compound is ammonium molybdate USP 38 / NF 33, a parenteral mineral (Molypen).'
        ]]
      ]
    }
  ],
  summary: [
    'VIA: oxygen non-metallic, polonium metallic and radioactive; sulfur has five allotropic forms.',
    'O: most abundant element in the crust; treats hypoxia; reacts with all but Hg, Ag, Au, Pt family. H<sub>2</sub>O<sub>2</sub>: 3% (ten volume) germicide, 6% hair bleach, 30% never on skin.',
    'S: precipitated = scabicide; sublimed = cathartic; sulfurated potash for psoriasis; white lotion = sulfurated potash + zinc sulfate.',
    'Se: <sup>75</sup>Se for pancreatic tumors; 2.5% selenium sulfide for seborrheic dermatitis. Cr: <sup>51</sup>Cr tracer. Mo: ammonium molybdate (Molypen).'
  ],
  rapid: [
    ['Most abundant element in the Earth’s crust', 'oxygen', 16],
    ['Elements oxygen does not combine with directly', 'mercury, silver, gold, platinum family', 16],
    ['Allotrope of oxygen', 'ozone, a powerful oxidizer', 16],
    ['Ten volume hydrogen peroxide', '3%', 16],
    ['Peroxide strength mild enough for hair bleach', '6%', 16],
    ['Basis of peroxide’s germicide action', 'nascent oxygen', 16],
    ['Brimstone', 'sulfur', 16],
    ['Sulfur form that is a cathartic', 'sublimed sulfur', 16],
    ['White lotion is made from', 'sulfurated potash solution + zinc sulfate solution', 17],
    ['Selenium isotope for pancreatic tumors', '<sup>75</sup>Se (selenomethionine)', 17],
    ['Selenium sulfide strength', '2.5% suspension', 17],
    ['Chromium tracer isotope', '<sup>51</sup>Cr', 17],
    ['Molypen', 'ammonium molybdate; parenteral mineral', 17]
  ],
  questions: [
    ['ch01-ch-tenvol', 'r', 16, 'Ten volume hydrogen peroxide has what percent strength?', ['3%', 'The book says ten volume is 3% (p. 16).'], ['10%', 'Ten volume refers to oxygen yield, not 10% (p. 16).'], ['6%', '6% is the strength used to bleach hair (p. 16).'], ['30%', '30% is the concentrate that must not touch skin (p. 16).']],
    ['ch01-ch-hair', 'a', 16, 'A customer wants a common bleach mild enough for hair. Which hydrogen peroxide strength does the book name?', ['6%', 'The book calls 6% the only common bleach mild enough for hair (p. 16).'], ['3%', '3% is the topical germicide (p. 16).'], ['30%', '30% must not be applied on skin (p. 16).'], ['90%', '90% is listed only as an available strength (p. 16).']],
    ['ch01-ch-nascent', 'u', 16, 'What is the basis of hydrogen peroxide’s germicide and deodorant actions?', ['Its solutions yield nascent oxygen', 'The book gives nascent oxygen as the basis (p. 16).'], ['It precipitates proteins', 'Silver compounds precipitate proteins (p. 6).'], ['It is a strong reducing agent', 'The book describes peroxide as an oxidizing germicide (p. 16).'], ['It forms crusts over wounds', 'Talc forms crusts on wounds (p. 11).']],
    ['ch01-ch-white-lotion', 'r', 17, 'White lotion USP is made by adding sulfurated potash solution to which solution?', ['Zinc sulfate', 'Freshly prepared, filtered sulfurated potash solution is added to zinc sulfate solution (p. 17).'], ['Copper sulfate', 'Copper sulfate with calcium oxide makes Bordeaux mixture (p. 7).'], ['Calcium hydroxide', 'Calcium hydroxide is used for a protective topical solution (p. 7).'], ['Selenium sulfide', 'Selenium sulfide is a separate 2.5% suspension (p. 17).']],
    ['ch01-ch-se-sulfide', 'r', 17, 'Selenium sulfide 2.5% suspension treats which condition?', ['Seborrheic dermatitis', 'The book gives this use (p. 17).'], ['Pancreatic tumors', 'Selenomethionine (<sup>75</sup>Se) injection helps diagnose these (p. 17).'], ['Scabies', 'Precipitated sulfur and sulfurated lime are scabicides (pp. 16–17).'], ['Acne', 'Sulfurated lime topical solution is a keratolytic for acne (p. 17).']]
  ]
};
