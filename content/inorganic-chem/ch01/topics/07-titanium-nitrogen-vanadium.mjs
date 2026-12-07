/* 1.7 Titanium subgroup, nitrogen family and vanadium subgroup. Source: pp. 12–15. */
const S = (n) => `<sub>${n}</sub>`;
export default {
  slug: 'titanium-nitrogen-vanadium',
  number: '1.7',
  title: 'Titanium subgroup, nitrogen family and vanadium subgroup',
  pages: [12, 15],
  intro: { html: 'Group IVB starts the transition elements, where color comes from d electrons. Group VA holds nitrogen, phosphorus and three toxic heavier members with useful drugs. Group VB adds tantalum for bone repair.', page: 12 },
  quick: [
    {
      type: 'elements',
      id: 'nitrogen-tiles',
      title: 'Group VA / Group 15: the nitrogen family',
      page: 13,
      items: [
        [7, 'N', 'Nitrogen', '78% of air; inert atmosphere in ampules'],
        [15, 'P', 'Phosphorus', 'White form poisonous; antidote cupric sulfate'],
        [33, 'As', 'Arsenic', 'No official compounds; As<sub>2</sub>O<sub>3</sub> for APL'],
        [51, 'Sb', 'Antimony', 'Tartrates for schistosomiasis'],
        [83, 'Bi', 'Bismuth', 'Astringent antacids; black stools']
      ],
      caption: 'States +3 and +5, and −3 except bismuth, which does not tend to accept electrons.'
    },
    {
      type: 'table',
      id: 'antidotes',
      title: 'Poison and antidote',
      columns: [{ label: 'Poison' }, { label: 'Antidote', recall: true }, { label: 'Page', cls: 'pgc' }],
      rows: [
        ['Cyanide', 'Sodium nitrite', '13'],
        ['White phosphorus', 'Cupric sulfate', '14'],
        ['Arsenic still in the GI tract', 'Freshly prepared mixture of iron and magnesium hydroxides', '14'],
        ['Arsenic already absorbed', 'Dimercaprol, IM', '14'],
        ['Soluble bismuth compounds', 'Dimercaprol, IM', '15']
      ]
    },
    {
      type: 'elements',
      id: 'ivb-vb-tiles',
      title: 'Groups IVB / 4 and VB / 5: transition elements with a use',
      page: 13,
      items: [
        [22, 'Ti', 'Titanium', 'TiO<sub>2</sub>: UV protection, opacifier'],
        [40, 'Zr', 'Zirconium', 'Lotions for contact dermatitis; antiperspirants'],
        [72, 'Hf', 'Hafnium', 'Found in unpurified zirconium ores'],
        [73, 'Ta', 'Tantalum', 'Sheets for surgical bone repair']
      ]
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Nitrite is an antidote (to cyanide) <b>and</b> a toxin: it turns hemoglobin into methemoglobin, and nitrate can be reduced to nitrite in the gut.', page: 14 },
        { html: 'Arsenic antidote depends on <b>where</b> the arsenic is: still in the gut, or already absorbed.', page: 14 },
        { html: 'Warn patients on bismuth that their stools may look black.', page: 15 }
      ]
    }
  ],
  full: [
    {
      id: 'titanium-group',
      title: 'Group IVB / Group 4: titanium subgroup',
      page: [12, 13],
      groups: [
        ['The group', [
          ['Members: titanium (Ti, 22), zirconium (Zr, 40), hafnium (Hf, 72).', 12],
          ['These are transition elements; the earlier groups were main group elements.', 12],
          ['Hafnium is so like zirconium that whatever applies to one applies to the other.', 12],
          ['Trivalent titanium is the most important in the group.', 12],
          ['Compounds with the tetravalent form are generally not colored; those with lower valences are. This is common among transition element ions, whose d orbitals are only partly filled.', 12],
          ['Color comes from d electrons being promoted to higher energy levels when they absorb visible light.', 12]
        ]],
        ['Titanium', [
          ['Three oxides: titanium oxide (TiO), titanium trioxide (Ti<sub>2</sub>O<sub>3</sub>) and titanium dioxide USP 38 / NF 33 (TiO<sub>2</sub>), also called rutile.', 13],
          ['Titanium dioxide protects against the sun’s UV rays and is an opacifying agent in pharmaceutics.', 13]
        ]],
        ['Zirconium and hafnium', [
          ['Unpurified zirconium ores contain hafnium.', 13],
          ['Zirconium hydroxide and carbonate are used in lotions or creams for contact dermatitis, and in antiperspirants and deodorants.', 13],
          ['Zirconium dust causes pulmonary granuloma.', 13]
        ]]
      ]
    },
    {
      id: 'nitrogen-group',
      title: 'Group VA / Group 15: nitrogen family',
      page: 13,
      groups: [['The group', [
        'Members: nitrogen (N, 7), phosphorus (P, 15), arsenic (As, 33), antimony (Sb, 51), bismuth (Bi, 83).',
        'Oxidation states +3 and +5, and also −3, except bismuth, which does not tend to accept electrons.',
        'Oxides of nitrogen and phosphorus are acidic. Those of arsenic and antimony are amphoteric but acidic enough to class these elements as nonmetals.',
        'The common oxide of bismuth is basic.'
      ]]]
    },
    {
      id: 'nitrogen',
      title: 'Nitrogen',
      page: [13, 14],
      groups: [
        ['The element', [
          ['Makes up 78% of the atmosphere; also combined in nitrates and organic compounds.', 13],
          ['Printed as a brown, odorless, tasteless inert gas. It is nonflammable and does not support combustion.', 13],
          ['Therapeutically inactive; used as an inert atmosphere in ampules and other containers of substances harmed by air (see <a href="@ch08/inhalants#nitrogen">8.2 Nitrogen</a>).', 13]
        ], [{ type: 'booknote', id: 'nitrogen-color-note', html: 'Page 13 calls nitrogen a “brown” gas, but page 104 describes Nitrogen USP as colorless. The site keeps both as printed, and no question tests nitrogen’s color.', page: 13 }]],
        ['Compounds', [
          [`Nitrous oxide USP 38 / NF 33 (N${S(2)}O), laughing gas: inhaled general anesthetic (see <a href="@ch08/inhalants#nitrous-oxide">8.2 Nitrous oxide</a>).`, 13],
          ['Nitric oxide USP 38 / NF 33 (NO): an important neurotransmitter made by neurons and other cells. It causes vasodilation, among other effects, by acting as a ligand for the iron in heme, which lowers blood pressure.', 13],
          [`Sodium nitrite USP 38 / NF 33 (NaNO${S(2)}), Chile nitro or Chile saltpeter: antidote for cyanide poisoning (see <a href="@ch08/antidotes#sodium-nitrite">8.5 Sodium nitrite</a>).`, 13],
          ['Nitrite ions are toxic: they react with hemoglobin to form methemoglobin, and form N-nitroso derivatives of amines and amides that may cause cancer.', 14],
          ['Nitrate ions can be reduced to nitrite in the intestines, causing methemoglobinemia.', 14],
          ['Nitrate is often the anion for active cations, as in silver nitrate and thiamine mononitrate.', 14]
        ]]
      ]
    },
    {
      id: 'phosphorus',
      title: 'Phosphorus',
      page: 14,
      groups: [
        ['The element', [
          'Two allotropes, white and red. White is poisonous and flammable; red is not poisonous and not flammable, except at high temperatures.',
          `The antidote for white phosphorus poisoning is cupric sulfate (CuSO${S(4)}) (see <a href="@ch08/antidotes#cupric-sulfate">8.5 Cupric sulfate</a>).`
        ]],
        ['Important compounds', [
          'Tribasic calcium, magnesium and aluminum phosphates: gastric antacids.',
          'Monobasic alkali phosphate: urinary acidifier.',
          'Dibasic sodium phosphate: active ingredient of saline cathartics and enemas.',
          'Phosphoric acid NF: forms soluble salts of insoluble medicinal bases.',
          'Hypophosphorous acid NF: antioxidant, mainly with iodide and ferrous salts.',
          'Hydroxyapatite, a complex basic calcium phosphate: main inorganic part of bones and teeth.',
          'Dihydrogen phosphate and monohydrogen phosphate: the ion pair of one of the buffer systems of blood and body fluids.'
        ]]
      ]
    },
    {
      id: 'arsenic-antimony-bismuth',
      title: 'Arsenic, antimony, bismuth',
      page: [14, 15],
      groups: [
        ['Arsenic', [
          ['Arsenic compounds are poisonous, so none is official.', 14],
          ['If swallowed arsenic is still in the GI tract, the antidote is a freshly prepared mixture of iron and magnesium hydroxides. If it is already absorbed, dimercaprol is injected IM.', 14],
          ['Arsenic trioxide (As<sub>2</sub>O<sub>3</sub>) injection (1 mg/mL), arsenolite, has been used for acute promyelocytic leukemia. Supervision is essential to avoid serious side effects, including ECG abnormalities.', 14],
          ['Salvarsan (arsphenamine, Compound 606) and Neosalvarsan 914 are early arsenic compounds for syphilis, a sexually transmitted infection.', 14]
        ]],
        ['Antimony', [
          ['Antimony potassium tartrate USP 38 / NF 33 (tartar emetic) and antimony sodium tartrate USP 38 / NF 33 are the only usable antimony compounds.', 14],
          ['Both treat schistosomiasis, a helminthic infestation endemic in eastern Philippines. Formerly used as an emetic and expectorant.', 14]
        ]],
        ['Bismuth', [
          ['Bismuth subcarbonate, bismuth subgallate, bismuth subnitrate and milk of bismuth (bismuth hydroxide and subnitrate) are used as astringents, mild germicides and antacids.', 15],
          ['Colloidal bismuth subcitrate is prescribed for peptic ulcer.', 15],
          ['Patients taking bismuth should be told their stools may look black.', 15],
          ['Soluble bismuth compounds are toxic; dimercaprol given IM is the effective antidote.', 15]
        ]]
      ]
    },
    {
      id: 'vanadium-group',
      title: 'Group VB / Group 5: vanadium subgroup',
      page: 15,
      groups: [
        ['The group', [
          'Members: vanadium (V, 23), niobium (Nb, 41), tantalum (Ta, 73).',
          'Not much like Group VA; shows variable valences.',
          'Acidity of the oxides decreases as atomic number increases; basicity of the hydroxides decreases as oxidation state increases.',
          'Non-reactive unless finely divided. Good reducing action, but mostly inert to chemical reaction.'
        ]],
        ['Tantalum', [
          'Unaffected by body fluids; used in sheets for surgical repair of bones, because muscle attaches to it as though it were bone.'
        ]]
      ]
    }
  ],
  summary: [
    'IVB: transition elements; lower valences colored (d electrons absorb visible light). TiO<sub>2</sub> (rutile) UV protective and opacifier; zirconium dust → pulmonary granuloma.',
    'N: 78% of air, inert atmosphere; N<sub>2</sub>O anesthetic; NO vasodilator; NaNO<sub>2</sub> cyanide antidote; nitrite → methemoglobin.',
    'P: white is poisonous (antidote CuSO<sub>4</sub>); phosphates as antacids, acidifier, cathartics, buffer pair.',
    'As: no official compounds; As<sub>2</sub>O<sub>3</sub> for APL; antidote by location. Sb tartrates for schistosomiasis. Bi: astringent antacids, black stools, dimercaprol. Ta: bone repair.'
  ],
  rapid: [
    ['Most important titanium valence', 'trivalent', 12],
    ['Why transition compounds are colored', 'd electrons absorb visible light and are promoted', 12],
    ['Rutile', 'titanium dioxide; UV protective, opacifier', 13],
    ['Zirconium dust causes', 'pulmonary granuloma', 13],
    ['Nitrogen in the atmosphere', '78%', 13],
    ['How nitric oxide lowers blood pressure', 'ligand for heme iron → vasodilation', 13],
    ['Chile saltpeter', 'sodium nitrite; cyanide antidote', 13],
    ['Nitrite toxicity', 'methemoglobin; carcinogenic N-nitroso derivatives', 14],
    ['Antidote for white phosphorus', 'cupric sulfate', 14],
    ['Phosphate urinary acidifier', 'monobasic alkali phosphate', 14],
    ['Hypophosphorous acid', 'antioxidant with iodide and ferrous salts', 14],
    ['Arsenic trioxide injection', '1 mg/mL; acute promyelocytic leukemia', 14],
    ['Compound 606', 'Salvarsan (arsphenamine) for syphilis', 14],
    ['Tartar emetic', 'antimony potassium tartrate; schistosomiasis', 14],
    ['Bismuth for peptic ulcer', 'colloidal bismuth subcitrate', 15],
    ['Metal for surgical bone repair', 'tantalum', 15]
  ],
  questions: [
    ['ch01-tn-arsenic', 'r', 14, 'Which antidote is used for arsenic still in the GI tract?', ['A freshly prepared mixture of iron and magnesium hydroxides', 'This is the antidote while arsenic is still in the gut (p. 14).'], ['Dimercaprol IM', 'Dimercaprol is used once arsenic is already absorbed (p. 14).'], ['Cupric sulfate', 'Cupric sulfate is the antidote for white phosphorus (p. 14).'], ['Sodium nitrite', 'Sodium nitrite is the antidote for cyanide (p. 13).']],
    ['ch01-tn-nitrite', 'u', 14, 'Why are nitrite ions toxic?', ['They turn hemoglobin into methemoglobin', 'The book also notes N-nitroso derivatives that may be carcinogenic (p. 14).'], ['They release nascent oxygen', 'Hydrogen peroxide releases nascent oxygen (p. 16).'], ['They precipitate proteins in the tissues', 'Silver compounds precipitate proteins (p. 6).'], ['They block calcium channels', 'Magnesium is a natural calcium channel blocker (p. 7).']],
    ['ch01-tn-phosphorus', 'r', 14, 'What is the antidote for white phosphorus poisoning?', ['Cupric sulfate', 'The book names cupric sulfate (p. 14).'], ['Magnesium sulfate', 'Magnesium sulfate is the antidote for barium (p. 8).'], ['Egg albumin', 'Egg albumin is for mercury (p. 9).'], ['Sodium thiosulfate', 'The book gives sodium thiosulfate for elemental iodine toxicity (p. 19).']],
    ['ch01-tn-bismuth', 'r', 15, 'What should patients taking bismuth-containing medicines be told?', ['Their stools may look black', 'The book says patients should be told this (p. 15).'], ['Their urine may turn pink', 'The book links pink color to hydrated cobaltous chloride (p. 22).'], ['To avoid sunlight on the skin', 'The book gives no such warning for bismuth (p. 15).'], ['To take an egg white with each dose', 'Egg white is an antidote for mercury (p. 9).']],
    ['ch01-tn-color', 'u', 12, 'Why are many compounds of the transition elements colored?', ['Their d electrons absorb visible light and are promoted to higher energy levels', 'This is the book’s explanation (p. 12).'], ['They have closed outer orbitals', 'Closed outer orbitals explain the noble gases’ stability (p. 2).'], ['They contain the 18-electron configuration', 'That configuration describes Group IIB (p. 8).'], ['Their tetravalent forms are the most stable', 'Tetravalent Group IVB compounds are generally not colored (p. 12).']],
    ['ch01-ap-bismuth', 'ap', 15, 'A patient shows toxicity from a soluble bismuth compound. The antidote is:', ['Dimercaprol, intramuscularly', 'Dimercaprol IM is the antidote for soluble bismuth compounds (p. 15).'], ['Magnesium sulfate', 'Magnesium sulfate is for soluble barium poisoning (p. 8).'], ['Calcium gluconate', 'Calcium gluconate is for magnesium toxicity (p. 7).'], ['Sodium bicarbonate', 'Sodium bicarbonate is for soluble zinc compounds (p. 8).']]
  ]
};
