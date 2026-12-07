/* 1.10 Manganese subgroup, iron triad and platinum metals. Source: pp. 20–22. */
const S = (n) => `<sub>${n}</sub>`;
export default {
  slug: 'manganese-iron-platinum',
  number: '1.10',
  title: 'Manganese subgroup, iron triad and platinum metals',
  pages: [20, 22],
  intro: { html: 'Manganese is the one useful metal of Group VIIB, mostly as permanganate. Group VIIIB holds iron, cobalt and nickel, then six platinum metals. Iron salts treat anemia, and two platinum drugs treat cancer.', page: 20 },
  quick: [
    {
      type: 'elements',
      id: 'viiib-tiles',
      title: 'Group VIIB / 7 and Group VIIIB / 8–10: metals with a use',
      page: [20, 22],
      items: [
        [25, 'Mn', 'Manganese', 'Trace element; permanganate 0.011%'],
        [43, 'Tc', 'Technetium', 'First artificial element; <sup>99</sup>Tc diagnostic'],
        [75, 'Re', 'Rhenium', 'Catalyst for dehydrogenation'],
        [26, 'Fe', 'Iron', 'Ferrous ion is a hematinic'],
        [27, 'Co', 'Cobalt', 'Cyanocobalamin (vitamin B<sub>12</sub>)'],
        [78, 'Pt', 'Platinum', 'Cisplatin, carboplatin for cancer']
      ]
    },
    {
      type: 'flow',
      id: 'cobalt-colors',
      title: 'Cobaltous chloride shows how wet a desiccant is',
      page: 22,
      steps: [
        { title: 'Anhydrous', text: 'Blue.' },
        { title: 'With two water molecules', text: 'Violet.' },
        { title: 'Further hydrated', text: 'Pink.' }
      ]
    },
    {
      type: 'table',
      id: 'iron-products',
      title: 'Official iron preparations',
      page: 21,
      columns: [{ label: 'Preparation' }, { label: 'Dosage forms or make-up', recall: true }],
      rows: [
        ['Ferrous fumarate', 'Tablets; extended-release tablets with docusate sodium'],
        ['Ferrous gluconate', 'Tablets, capsules, elixir'],
        ['Ferrous sulfate', 'Oral solution, syrup, tablets; also dried ferrous sulfate'],
        ['Iron dextran injection', 'Colloidal ferric hydroxide with partly hydrolyzed dextran'],
        ['Iron sorbitex injection', 'Iron complex with sorbitol and citric acid']
      ]
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Take care to keep permanganate from organic and easily oxidized compounds: <b>dangerous explosions</b> are possible.', page: 20 },
        { html: 'Do not give hematinics without real need. A Finnish study found men with higher ferritin more prone to heart attack.', page: 21 },
        { html: 'Ferric ion, when taken, is <b>reduced to ferrous</b> ion; ferrous ion is the hematinic.', page: 21 }
      ]
    }
  ],
  full: [
    {
      id: 'manganese-group',
      title: 'Group VIIB / Group 7: manganese subgroup',
      page: [20, 22],
      groups: [
        ['The group', [
          'Members: manganese (Mn, 25), technetium (Tc, 43), rhenium (Re, 75).',
          'Manganese is the only metal of pharmaceutical importance in the group.',
          'The +7 oxidation state shows the group’s resemblance to Group VIIA.'
        ]],
        ['Manganese', [
          'The most important element of Group VIIB; an essential trace element that activates enzymes.',
          `Potassium permanganate USP 38 / NF 33 (KMnO${S(4)}), “mineral chameleon”: local anti-infective, astringent, deodorant and cleanser. Use only dilute, at 0.011%.`,
          'Keep permanganate away from organic and other easily oxidized compounds, because dangerous explosions are possible.',
          'Dilute permanganate given by gastric lavage is an antidote to various alkaloids and other toxins swallowed in small amounts that can be oxidized.',
          `Official compounds: manganese chloride USP 38 / NF 33 (MnCl${S(2)}, scacchite), manganese gluconate USP 38 / NF 33, manganese sulfate USP 38 / NF 33 (MnSO${S(4)}).`
        ]],
        ['Technetium and rhenium', [
          'Technetium is the first artificially produced element. <sup>99</sup>Tc is distributed as a diagnostic radiopharmaceutical.',
          'Rhenium is a catalyst for dehydrogenation, a reaction that removes hydrogen from a molecule.'
        ]]
      ]
    },
    {
      id: 'viiib-group',
      title: 'Group VIIIB / Groups 8, 9, 10',
      page: 21,
      groups: [['The group', [
        'Ferrous metals: iron (Fe, 26), cobalt (Co, 27), nickel (Ni, 28).',
        'Platinum metals: ruthenium (Ru, 44), rhodium (Rh, 45), palladium (Pd, 46) are light; osmium (Os, 76), iridium (Ir, 77), platinum (Pt, 78) are heavy.',
        'All are metallic, form coordination complexes, and form colored compounds.',
        'Compounds of the first triad are stable under most conditions; the second triad, moderately stable. Osmium, iridium and platinum compounds are unstable and easily revert to the free element.',
        'The iron triad can form simple cations; the platinum metals prefer higher oxidation states.',
        'Atomic size increases from the iron triad to the platinum metals, but the platinum metals do not differ much in size from each other.'
      ]]]
    },
    {
      id: 'iron',
      title: 'Iron',
      page: 21,
      groups: [
        ['In the body', [
          'Widely distributed in nature; an essential trace element.',
          'Ferrous ion is a hematinic, an agent that increases the hemoglobin content of blood. Ferric ion taken in is reduced to ferrous ion.',
          'Important in oxygen transport by hemoglobin.',
          'Can give rise to free radicals after reacting with oxygen.'
        ]],
        ['Preparations', [
          'Official oral iron: ferrous fumarate USP 38 / NF 33 (tablets, and extended-release tablets with docusate sodium); ferrous gluconate USP 38 / NF 33 (tablets, capsules, elixir); ferrous sulfate USP 38 / NF 33 (oral solution, syrup, tablets); dried ferrous sulfate USP 38 / NF 33.',
          'Iron dextran injection USP 38 / NF 33 (colloidal ferric hydroxide with partly hydrolyzed dextran) and iron sorbitex injection USP 38 / NF 33 (iron complex with sorbitol and citric acid) are for patients with poor GI tolerance or poor iron absorption.',
          'Hematinics should not be used without real need: a study in Finland found men with higher ferritin (an iron storage protein) more prone to heart attack.',
          'Ferric compounds are astringent.',
          'Sodium nitroprusside USP 38 / NF 33 is a vasodilator.'
        ]]
      ]
    },
    {
      id: 'cobalt-platinum',
      title: 'Cobalt and the platinum metals',
      page: 22,
      groups: [
        ['Cobalt', [
          'Traces of cobalt may catalyze the body’s use of iron.',
          'Specialty products of iron with cobalt treat iron deficiency anemia, where the body lacks healthy red blood cells because it lacks iron, which helps make them.',
          'Cyanocobalamin (vitamin B<sub>12</sub>) is called the only official cobalt compound.',
          `Cobaltous chloride USP 38 / NF 33 (CoCl${S(2)}) indicates how saturated with water a desiccant is: anhydrous it is blue, with two water molecules violet, and with more water pink.`
        ], [{ type: 'booknote', id: 'cobalt-note', html: 'The book calls cyanocobalamin the only official cobalt compound, then lists cobaltous chloride as USP 38 / NF 33. The site keeps both as printed, and no question asks which cobalt compound is the only official one.', page: 22 }]],
        ['Platinum metals', [
          'Cisplatin (cis-diamminedichloroplatinum(II)) and carboplatin (cis-diammine(1,1-cyclobutanedicarboxylato)platinum(II)) are platinum compounds for cancer chemotherapy.',
          'The book states cisplatin is used in chemotherapy for prostate cancer.'
        ]]
      ]
    }
  ],
  summary: [
    'VIIB: only manganese matters. KMnO<sub>4</sub> (“mineral chameleon”) at 0.011%; explodes with organics; gastric lavage antidote for alkaloids. Tc: first artificial element. Re: dehydrogenation catalyst.',
    'VIIIB: iron triad stable and forms simple cations; Os, Ir, Pt compounds unstable; all colored.',
    'Fe: ferrous ion is the hematinic; fumarate, gluconate, sulfate orally; iron dextran and iron sorbitex injections; avoid needless use (ferritin and heart attack).',
    'Co: aids iron use; B<sub>12</sub>; CoCl<sub>2</sub> blue → violet → pink with water. Pt: cisplatin and carboplatin for cancer.'
  ],
  rapid: [
    ['Only Group VIIB metal of pharmaceutical importance', 'manganese', 20],
    ['Mineral chameleon', 'potassium permanganate', 20],
    ['Permanganate use concentration', '0.011%', 20],
    ['Permanganate by gastric lavage', 'antidote to alkaloids and other oxidizable toxins', 20],
    ['Scacchite', 'manganese chloride', 20],
    ['First artificially produced element', 'technetium', 20],
    ['Rhenium use', 'catalyst for dehydrogenation', 20],
    ['Group VIIIB compounds that easily revert to the free element', 'osmium, iridium, platinum', 21],
    ['Hematinic iron ion', 'ferrous ion', 21],
    ['Injectable iron preparations', 'iron dextran, iron sorbitex', 21],
    ['Iron compound that is a vasodilator', 'sodium nitroprusside', 21],
    ['Vitamin B<sub>12</sub>', 'cyanocobalamin', 22],
    ['Cobaltous chloride colors', 'anhydrous blue, dihydrate violet, more water pink', 22],
    ['Platinum cancer drugs', 'cisplatin and carboplatin', 22]
  ],
  questions: [
    ['ch01-mn-permanganate', 'r', 20, 'At what dilute concentration must potassium permanganate be used?', ['0.011%', 'The book gives only 0.011% (p. 20).'], ['0.025%', '0.025% is sodium hypochlorite topical solution (p. 19).'], ['2%', '2% w/v is the boric acid eyewash (p. 9).'], ['3%', '3% is topical hydrogen peroxide (p. 16).']],
    ['ch01-mn-explode', 'u', 20, 'Why must permanganate be kept from organic and easily oxidized compounds?', ['Dangerous explosions are possible', 'This is the book’s caution (p. 20).'], ['It turns them pink', 'Pink is the color of hydrated cobaltous chloride (p. 22).'], ['It loses its astringent property', 'The book gives explosion risk as the reason (p. 20).'], ['It forms methemoglobin', 'Nitrite ions form methemoglobin (p. 14).']],
    ['ch01-mn-cobalt-color', 'r', 22, 'In a desiccant, what does a pink cobaltous chloride indicator show?', ['It is well hydrated: it has taken up more than two water molecules', 'Pink follows further hydration past the violet dihydrate (p. 22).'], ['It is fully dry (anhydrous)', 'Anhydrous cobaltous chloride is blue (p. 22).'], ['It holds exactly two water molecules', 'The dihydrate is violet (p. 22).'], ['It has oxidized to cobaltic chloride', 'The book links the color change only to water (p. 22).']],
    ['ch01-mn-ferrous', 'u', 21, 'What happens to ferric ion when it is taken?', ['It is reduced to ferrous ion, the hematinic form', 'The book says ferric ion is reduced to ferrous (p. 21).'], ['It is oxidized to ferrous ion', 'Ferric to ferrous is a reduction, not an oxidation (p. 21).'], ['It is stored as cyanocobalamin', 'Cyanocobalamin is vitamin B<sub>12</sub>, a cobalt compound (p. 22).'], ['It is excreted unchanged as an astringent', 'Ferric compounds are astringent, but the book says ferric ion is reduced to ferrous (p. 21).']],
    ['ch01-ap-cobalt', 'ap', 22, 'The cobaltous chloride indicator in a desiccant has turned pink. This means the desiccant:', ['Has taken up a lot of water', 'Cobaltous chloride is pink when further hydrated (p. 22).'], ['Is fully dry', 'Anhydrous cobaltous chloride is blue (p. 22).'], ['Has taken up exactly two water molecules', 'With two water molecules it is violet (p. 22).'], ['Has been oxidized by air', 'The colour change tracks water, not oxidation (p. 22).']],
    ['ch01-ev-iron', 'ev', 21, 'A healthy man with normal iron levels wants to take a hematinic daily “just in case”. The best judgment is:', ['Not advised: hematinics should not be given without real need, and men with higher ferritin were more prone to heart attack', 'This is the book’s caution, citing a Finnish study (p. 21).'], ['Advised, because extra iron is simply stored and harmless', 'The book warns against hematinics without need (p. 21).'], ['Advised, as long as he takes ferric rather than ferrous iron', 'Ferric iron is reduced to ferrous anyway; the issue is need (p. 21).'], ['Not advised, because iron cannot be absorbed by men', 'The caution is about need and heart attack risk (p. 21).']]
  ]
};
