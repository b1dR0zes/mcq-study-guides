/* 1.6 Boron family, Group 3 and carbon family. Source: pp. 9–12. */
const S = (n) => `<sub>${n}</sub>`;
export default {
  slug: 'boron-carbon',
  number: '1.6',
  title: 'Boron family, Group 3 and carbon family',
  pages: [9, 12],
  intro: { html: 'Group IIIA gives boric acid, aluminum antacids and clays. Group IIIB holds the lanthanides and actinides, with no drugs named. Group IVA gives charcoal, the silicates and silicone, tin fluoride and the poison lead.', page: 9 },
  quick: [
    {
      type: 'elements',
      id: 'boron-tiles',
      title: 'Group IIIA / Group 13: the boron family',
      page: 9,
      items: [
        [5, 'B', 'Boron', 'Boric acid eyewash 2% w/v'],
        [13, 'Al', 'Aluminum', 'Most abundant metal; antacids, antiperspirants'],
        [31, 'Ga', 'Gallium', 'Isotopes as diagnostic aids; nitrate for hypercalcemia'],
        [49, 'In', 'Indium', 'Isotopes as diagnostic aids'],
        [81, 'Tl', 'Thallium', 'Among the most toxic']
      ],
      caption: 'All in the +3 state. Hydroxides tend to be amphoteric, except the top and bottom elements.'
    },
    {
      type: 'elements',
      id: 'carbon-tiles',
      title: 'Group IVA / Group 14: the carbon family',
      page: 11,
      items: [
        [6, 'C', 'Carbon', 'Catenation; activated charcoal'],
        [14, 'Si', 'Silicon', 'Second most abundant element in the crust'],
        [32, 'Ge', 'Germanium', 'No use given in this chapter'],
        [50, 'Sn', 'Tin', 'Stannous fluoride: dental prophylactic'],
        [82, 'Pb', 'Lead', 'Cumulative poison stored in bone']
      ],
      caption: '+2 and +4 states. Metallic character appears with Si and Ge and dominates in Sn and Pb.'
    },
    {
      type: 'table',
      id: 'silicates',
      title: 'Silicon and aluminum products',
      columns: [{ label: 'Product' }, { label: 'Use', recall: true }, { label: 'Page', cls: 'pgc' }],
      rows: [
        ['Siliceous earth (diatomaceous earth, Fuller’s earth, Kieselguhr, Celite)', 'Inert, nonabsorbent filter aid', '11'],
        ['Talc (magnesium silicate), the softest mineral', 'Dusting powder: protective and lubricant', '11'],
        ['Bentonite (hydrated aluminum silicate)', 'Oil emulsifier; plaster and ointment base; protective colloid; suspending agent', '10, 12'],
        ['Attapulgite', 'Adsorptive in antidiarrheals', '12'],
        ['Kaolin', 'Adsorbent, demulcent, intestinal protective; clarifying and decolorizing agent', '10, 12'],
        ['Pumice; aluminum, sodium and potassium silicates', 'Abrasives in dentistry and dermatology', '12'],
        ['Simethicone (polymeric dimethylsiloxane)', 'Antiflatulent for bloating and postoperative gas', '12']
      ]
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Never use talc on broken skin, surgical wounds or incisions: it forms <b>crusts that slow healing</b>.', page: 11 },
        { html: 'Insoluble aluminum compounds are <b>antacids</b>; soluble aluminum salts are <b>astringents</b> in antiperspirants and deodorants.', page: 10 },
        { html: 'Breathing aluminum or aluminum oxide dust at regular intervals <b>prevents</b> silicosis.', page: 11 }
      ]
    }
  ],
  full: [
    {
      id: 'boron-group',
      title: 'Group IIIA / Group 13: boron family',
      page: 9,
      groups: [
        ['The group', [
          'Members: boron (B, 5), aluminum (Al, 13), gallium (Ga, 31), indium (In, 49), thallium (Tl, 81).',
          'All exist in the +3 oxidation state, which becomes more electrovalent as atomic number increases.',
          'They oxidize readily when heated in air but are stable at ordinary temperatures.',
          'Their oxides are readily reduced back to the free metal; the metals react readily with sulfur and the halogens.',
          'Hydroxides tend to be amphoteric, except for the top and bottom elements of the group.'
        ]],
        ['Boron', [
          'Toxic by ingestion and by absorption through the skin.',
          `Boric acid USP 38 / NF 33 (H${S(3)}BO${S(3)}): topical anti-infective in various dosage forms; in solution, an eyewash at 2% w/v.`,
          `Sodium borate USP 38 / NF 33 (Na${S(2)}B${S(4)}O${S(7)}), borax: bacteriostatic; often in cold creams, eyewashes and mouthwashes.`
        ]]
      ]
    },
    {
      id: 'aluminum',
      title: 'Aluminum, gallium, indium, thallium',
      page: 10,
      groups: [
        ['Aluminum', [
          'The most abundant metal and the third most abundant element in the Earth’s crust.',
          'Insoluble aluminum compounds are gastric antacids.',
          'Soluble aluminum salts are astringent, so they are used as antiperspirants and in deodorants.',
          `Kaolin USP 38 / NF 33 (Al${S(2)}Si${S(2)}O${S(5)}(OH)${S(4)}): adsorbent and demulcent that soothes abraded mucous membranes.`,
          'Bentonite USP 38 / NF 33: suspending agent in pharmaceutical suspensions.',
          'Elemental aluminum paste: topical protective.',
          'Protectives have no pharmacologic effect; they only give a physical barrier against abrasions and harsh substances.'
        ], [{ type: 'booknote', id: 'bentonite-note', html: 'On page 10 the book prints bentonite’s formula as BaTiSi<sub>3</sub>O<sub>9</sub>, but on page 12 it calls bentonite a hydrated aluminum silicate. The site keeps both as printed, and no question tests the formula.', page: 10 }]],
        ['Gallium, indium, thallium', [
          'No pharmaceutical use except radioactive isotopes as diagnostic aids.',
          'Thallium is among the most toxic; it is absorbed in the intestine and through the skin from ointments and creams.',
          'Gallium nitrate: for hypercalcemia secondary to cancer.'
        ]]
      ]
    },
    {
      id: 'group-3',
      title: 'Group IIIB / Group 3: lanthanides and actinides',
      page: 10,
      groups: [['The group', [
        'Members: scandium (Sc, 21), yttrium (Y, 39), lanthanum (La, 57), actinium (Ac, 89), and the lanthanide and actinide series.',
        'Oxidation numbers +3 or +2; typical metallic physical properties; all quite reactive, forming basic oxides.',
        'The lanthanides occur in mixtures that are hard to separate because their chemistry is so similar.',
        'Actinides beyond uranium are made synthetically and exist only as radioactive isotopes, usually not very stable.'
      ]]]
    },
    {
      id: 'carbon-group',
      title: 'Group IVA / Group 14: carbon family',
      page: 11,
      groups: [
        ['The group', [
          'Members: carbon (C, 6), silicon (Si, 14), germanium (Ge, 32), tin (Sn, 50), lead (Pb, 82).',
          'They may show +2 and +4 oxidation states and are usually non-metallic.',
          'Carbon shows catenation (it forms chains) and is exclusively non-metallic.',
          'Metallic properties appear with silicon and germanium and become predominant in tin and lead.',
          'Oxides of carbon and silicon are acidic; those of the others are amphoteric. Silicon may form complex insoluble aluminosilicates.'
        ]],
        ['Carbon', [
          'Two allotropic forms: amorphous (coal, charcoal, anthracite) and crystalline (diamond, graphite).',
          'Activated charcoal, finely powdered, is official in the USP and is an adsorbent for diarrhea (see <a href="@ch08/antidotes#activated-charcoal">8.5 Activated charcoal</a>).',
          'Carbon dioxide is an effective respiratory stimulant, as cited in the USP (see <a href="@ch08/inhalants#carbon-dioxide">8.2 Carbon dioxide</a>).',
          'Important carbon acids: carbonic, percarbonic, and the pseudo-binary hydrocyanic acid (HCN).'
        ]]
      ]
    },
    {
      id: 'silicon',
      title: 'Silicon',
      page: [11, 12],
      groups: [
        ['Facts', [
          ['The second most abundant element in the Earth’s crust.', 11],
          [`Not found free; it occurs as silicon dioxide (SiO${S(2)}), silica, which is inert.`, 11],
          ['Siliceous earth, also called diatomaceous earth, Fuller’s earth, Kieselguhr or Celite, is an excellent inert, nonabsorbent filter aid.', 11],
          ['Official: purified siliceous earth USP 38 / NF 33 and colloidal silicon dioxide USP 38 / NF 33.', 11],
          ['Silicosis resembles chronic tuberculosis and develops after long exposure (7 years or more) to silicon “respirable dust”.', 11],
          ['Breathing aluminum dust or aluminum oxide dust at regular intervals prevents silicosis.', 11]
        ]],
        ['Silicates and silicone', [
          [`Talc, magnesium silicate USP 38 / NF 33 (Mg${S(3)}(OH)${S(2)}Si${S(4)}O${S(10)}), the softest mineral: dusting powder that protects and lubricates against friction. Not for broken skin, surgical wounds or incisions, where it forms crusts that impede healing.`, 11],
          ['Bentonite USP 38 / NF 33, a hydrated aluminum silicate: oil emulsifier, base for plasters and ointments, protective colloid that stabilizes suspensions. Official forms: bentonite magma and purified bentonite.', 12],
          ['Attapulgite USP 38 / NF 33: adsorptive in antidiarrheal products.', 12],
          ['Pumice and aluminum, sodium and potassium silicates: abrasives in dentistry and dermatology.', 12],
          ['Kaolin USP 38 / NF 33: intestinal adsorbent, protective, and clarifying and decolorizing agent.', 12],
          ['Glass: a vitreous silicate made by fusing a base with pure silica, then cooling to a vitreous mass.', 12],
          ['Simethicone USP 38 / NF 33, a polymeric dimethylsiloxane: antiflatulent for gastric bloating and postoperative gas distention in the GI tract.', 12]
        ]]
      ]
    },
    {
      id: 'tin-lead',
      title: 'Tin and lead',
      page: 12,
      groups: [
        ['Tin', [
          `Stannous fluoride (SnF${S(2)}), fluoristan: topical dental prophylactic.`,
          `Tin dioxide (SnO${S(2)}), cassiterite: external germicide against staphylococcal organisms.`
        ]],
        ['Lead', [
          'The most metallic element of the group.',
          'Highly toxic cumulative poison: readily absorbed from the intestinal tract and broken skin, and deposited in bone.'
        ]]
      ]
    }
  ],
  summary: [
    'IIIA: +3 state. Boric acid eyewash 2% w/v; borax bacteriostatic. Al: most abundant metal; insoluble = antacids, soluble = astringent antiperspirants; kaolin, bentonite.',
    'Ga, In, Tl: only isotopes for diagnosis; thallium among the most toxic; gallium nitrate for cancer hypercalcemia.',
    'IIIB: lanthanides hard to separate; actinides beyond uranium synthetic and radioactive.',
    'IVA: carbon catenation; activated charcoal; CO<sub>2</sub> respiratory stimulant. Si: silicosis (7+ years); talc, attapulgite, simethicone. SnF<sub>2</sub> dental; lead stored in bone.'
  ],
  rapid: [
    ['Boric acid eyewash strength', '2% w/v', 9],
    ['Third most abundant element in the Earth’s crust', 'aluminum', 10],
    ['Protectives', 'no pharmacologic effect; physical barrier only', 10],
    ['Gallium nitrate', 'hypercalcemia secondary to cancer', 10],
    ['Actinides beyond uranium', 'synthetic; only radioactive isotopes', 10],
    ['Carbon property of forming chains', 'catenation', 11],
    ['Amorphous carbon examples', 'coal, charcoal, anthracite', 11],
    ['Second most abundant element in the Earth’s crust', 'silicon', 11],
    ['Kieselguhr, Celite', 'siliceous earth; inert filter aid', 11],
    ['Softest mineral', 'talc (magnesium silicate)', 11],
    ['Antidiarrheal adsorptive silicate', 'attapulgite', 12],
    ['Antiflatulent', 'simethicone', 12],
    ['Fluoristan', 'stannous fluoride; dental prophylactic', 12],
    ['Cassiterite', 'tin dioxide; germicide against staphylococci', 12],
    ['Most metallic carbon-family element', 'lead', 12]
  ],
  questions: [
    ['ch01-bc-boric', 'r', 9, 'At what strength is boric acid solution used as an eyewash?', ['2% w/v', 'The book gives 2% w/v (p. 9).'], ['3%', '3% is the usual topical hydrogen peroxide strength (p. 16).'], ['0.025%', '0.025% is sodium hypochlorite topical solution (p. 19).'], ['2.5%', '2.5% is the selenium sulfide suspension (p. 17).']],
    ['ch01-bc-talc', 'u', 11, 'Why must talc not be used on broken skin or surgical wounds?', ['It forms crusts that impede wound healing', 'This is the book’s reason (p. 11).'], ['It is extremely toxic when absorbed', 'The book gives crust formation as the reason (p. 11).'], ['It is a strong astringent', 'Soluble aluminum salts are the astringents (p. 10).'], ['It releases nascent oxygen', 'Hydrogen peroxide releases nascent oxygen (p. 16).']],
    ['ch01-bc-silicosis', 'r', 11, 'What prevents silicosis?', ['Breathing aluminum or aluminum oxide dust at regular intervals', 'The book says this prevents silicosis (p. 11).'], ['Breathing barium dust', 'Barium dust causes baritosis (p. 8).'], ['Taking simethicone', 'Simethicone is an antiflatulent (p. 12).'], ['Inhaling zirconium dust', 'Zirconium dust causes pulmonary granuloma (p. 13).']],
    ['ch01-bc-aluminum', 'r', 10, 'Which element is the most abundant metal and the third most abundant element in the Earth’s crust?', ['Aluminum', 'The book states both facts for aluminum (p. 10).'], ['Silicon', 'Silicon is the second most abundant element in the crust (p. 11).'], ['Oxygen', 'Oxygen is the most abundant element in the crust (p. 16).'], ['Calcium', 'Calcium is the most abundant cation in the body (p. 7).']],
    ['ch01-bc-simethicone', 'r', 12, 'Which silicon compound is an antiflatulent for bloating and postoperative gas?', ['Simethicone', 'Simethicone, a polymeric dimethylsiloxane, is the antiflatulent (p. 12).'], ['Attapulgite', 'Attapulgite is an antidiarrheal adsorptive (p. 12).'], ['Colloidal silicon dioxide', 'The book lists it only as an official silicon compound (p. 11).'], ['Pumice', 'Pumice is an abrasive (p. 12).']],
    ['ch01-ev-talc', 'ev', 11, 'A caregiver plans to dust talc on a fresh surgical incision to keep it dry. The best judgment is:', ['Not advisable: on wounds or incisions talc forms crusts that slow healing', 'Talc is never used on broken skin, wounds or incisions (p. 11).'], ['Advisable, because talc is the softest mineral', 'Softness does not make it safe on wounds (p. 11).'], ['Advisable, because talc is a protective dusting powder', 'It is a dusting powder for intact skin only (p. 11).'], ['Not advisable, because talc is absorbed into the blood', 'The problem is crusts that slow healing (p. 11).']]
  ]
};
