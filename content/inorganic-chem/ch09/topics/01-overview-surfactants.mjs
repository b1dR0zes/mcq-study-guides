/* 9.1 Excipient classes and surfactants. Source: pp. 111–113. */
const S = (n) => `<sub>${n}</sub>`;
export default {
  slug: 'overview-surfactants',
  number: '9.1',
  title: 'Excipient classes and surfactants',
  pages: [111, 113],
  intro: { html: 'Excipients are non-drug helpers in a formulation, and each class serves certain dosage forms. Surfactants come first: they lower the tension between the two phases of a dispersion.', page: 111 },
  quick: [
    {
      type: 'table',
      id: 'excipient-forms',
      title: 'Excipient classes and their dosage forms',
      page: 111,
      columns: [{ label: 'Excipient' }, { label: 'Dosage forms', recall: true }],
      rows: [
        ['Surfactants', 'Suspension, emulsion, cream, lotion'],
        ['Emulsifying agents', 'Emulsion'],
        ['Suspending, flocculating and wetting agents; dispersants', 'Suspension'],
        ['Sweetening agents', 'Syrup, suspension, emulsion, tablet'],
        ['Diluents and disintegrants', 'Tablet, capsule'],
        ['Glidants, lubricants, anti-adhesives, adsorbents, binders', 'Tablet'],
        ['Antioxidants and preservatives', 'Suspension, emulsion, cream, lotion, syrup, tablet, capsule']
      ]
    },
    {
      type: 'table',
      id: 'surfactant-classes',
      title: 'The four surfactant classes',
      page: [112, 113],
      columns: [{ label: 'Class' }, { label: 'Key feature', recall: true }, { label: 'Examples', recall: true }],
      rows: [
        ['Anionic', 'Ionizes in water; activity comes from the anion', 'Soaps; sodium lauryl sulfate; dioctyl sodium sulfosuccinate'],
        ['Cationic', 'Quaternary ammonium derivatives; in water, used mainly as antimicrobial preservatives', 'Benzalkonium chloride; cetyltrimethylammonium bromide'],
        ['Nonionic', 'Highly stable and compatible over a wide pH range; the most widely used', 'Spans, Tween, polyoxyethyleneglyceryl'],
        ['Amphoteric', 'Carboxylate or phosphate groups reacted with amino or quaternary ammonium groups', 'Dodecyl alanine']
      ]
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Nonionic surfactants are the <b>most widely used</b> in the pharmaceutical industry.', page: 113 },
        { html: 'Soap <b>precipitates in hard water</b>, since calcium and magnesium fatty acid salts are insoluble.', page: 112 },
        { html: `Sulfated compounds come from <b>sulfuric</b> acid (R.SO${S(4)}H); sulfonated ones from <b>sulfurous</b> acid (R.SO${S(3)}H).`, page: 112 }
      ]
    }
  ],
  full: [
    {
      id: 'overview',
      title: 'What excipients are',
      page: 111,
      groups: [
        ['Definition', [
          'Pharmaceutical excipients are non-drug adjuncts in a formulation. They aid the stability, concentration and protection of the final dosage form.',
          'The book tabulates the common excipient classes with the dosage forms each one serves (see the table above).'
        ], [{ type: 'booknote', id: 'table-note', html: 'In the printed table the dosage-form cells for preservatives and binders are shifted. Read in order, preservatives serve the same forms as antioxidants, and binders serve tablets.', page: 111 }]]
      ]
    },
    {
      id: 'surfactants',
      title: 'Surface active agents (surfactants)',
      page: [112, 113],
      groups: [
        ['Anionic agents', [
          ['Surfactants reduce the interfacial tension between the dispersed phase and the dispersion medium. They fall into four classes.', 112],
          ['Anionic surfactants ionize in water, and their surface activity comes from the anionic part.', 112],
          ['Soaps are made by saponifying natural fatty acid triglycerides in alkaline solution. Common cations: sodium, potassium, ammonium and triethanolamine.', 112],
          ['Soap water solubility depends strongly on alkyl chain length and on double bonds.', 112],
          ['Calcium and magnesium (multivalent) fatty acid salts are water insoluble, so soap precipitates in hard water.', 112],
          [`Sulfated compounds: sulfuric acid derivatives with one hydrogen replaced by an alkyl group (R.SO${S(4)}H), such as sodium lauryl sulfate and sodium cetyl sulfate (see <a href="@ch07/toothpaste-ingredients#dental-overview">7.1</a>).`, 112],
          [`Sulfonated compounds: sulfurous acid derivatives with one hydrogen replaced by an organic group (R.SO${S(3)}H), such as dioctyl sodium sulfosuccinate.`, 112]
        ]],
        ['Cationic agents', [
          ['Derivatives of quaternary ammonium compounds in which all four hydrogens are replaced by alkyl groups.', 112],
          ['Long-chain cations such as amine salts and quaternary ammonium salts are often used as surface active agents.', 112],
          ['Dissolved in water, they serve mainly as antimicrobial preservatives rather than surfactants: benzalkonium chloride and cetyltrimethylammonium bromide (USP 38 / NF 33).', 113]
        ]],
        ['Nonionic and amphoteric agents', [
          ['Nonionic surfactants are highly stable and compatible over a wide pH range, so they are the most widely used in the pharmaceutical industry.', 113],
          [`They are made by reacting ethylene oxide with hydrophobic compounds bearing COOH, OH, CONH${S(2)} or NH${S(2)} groups. Examples: Spans (sorbitan esters), Tween, polyoxyethyleneglyceryl.`, 113],
          ['Amphoteric agents are made by reacting carboxylate or phosphate groups with amino or quaternary ammonium groups.', 113],
          ['The amino type includes polypeptides and proteins; the quaternary ammonium type includes natural phospholipids such as lecithins and cephalins. Example: dodecyl alanine.', 113]
        ]]
      ]
    }
  ],
  summary: [
    'Excipients: non-drug adjuncts aiding stability, concentration and protection. Antioxidants and preservatives serve almost every form; glidants, lubricants, anti-adhesives, adsorbents and binders serve tablets.',
    'Anionic: soaps (precipitate in hard water), sulfated (sodium lauryl sulfate), sulfonated (dioctyl sodium sulfosuccinate).',
    'Cationic: quaternary ammonium; in water mostly preservatives (benzalkonium chloride). Nonionic: most used (Spans, Tween). Amphoteric: lecithins, cephalins, dodecyl alanine.'
  ],
  rapid: [
    ['Dosage form served by emulsifying agents', 'emulsion', 111],
    ['Cations commonly found in soaps', 'sodium, potassium, ammonium, triethanolamine', 112],
    ['Example of a sulfonated surfactant', 'dioctyl sodium sulfosuccinate', 112],
    ['Most widely used surfactant class', 'nonionic', 113],
    ['Reagent used to make nonionic surfactants', 'ethylene oxide', 113],
    ['Natural phospholipid amphoteric agents', 'lecithins and cephalins', 113]
  ],
  questions: [
    ['ch09-ov-definition', 'r', 111, 'How does the book define pharmaceutical excipients?', ['Non-drug adjuncts that aid the stability, concentration and protection of the final dosage form', 'This is the book’s definition (p. 111).'], ['The active drug in a dosage form', 'Excipients are non-drug adjuncts (p. 111).'], ['Agents added for their therapeutic effect', 'Excipients are non-drug adjuncts (p. 111).'], ['Only the coating of a tablet', 'Excipients serve many dosage forms, from suspensions to capsules (p. 111).']],
    ['ch09-ov-tablet-only', 'r', 111, 'According to the book’s table, which excipient class serves tablets only?', ['Glidants', 'The table lists tablet as the only form for glidants (p. 111).'], ['Antioxidants', 'Antioxidants serve suspensions, emulsions, creams, lotions, syrups, tablets and capsules (p. 111).'], ['Surfactants', 'Surfactants serve suspensions, emulsions, creams and lotions (p. 111).'], ['Emulsifying agents', 'Emulsifying agents serve emulsions (p. 111).']],
    ['ch09-ov-hard-water', 'r', 112, 'According to the book, why does a soap solution turn cloudy in hard water?', ['Calcium and magnesium fatty acid salts are water insoluble, so the soap precipitates', 'This is the book’s explanation (p. 112).'], ['Sodium soaps are insoluble in water', 'Sodium is a common soap cation; the insoluble salts are calcium and magnesium (p. 112).'], ['The soap was oxidized', 'The book’s reason is insoluble calcium and magnesium salts (p. 112).'], ['Hard water is too alkaline for saponification', 'The book’s reason is insoluble calcium and magnesium salts (p. 112).']],
    ['ch09-ov-sulfonated', 'r', 112, 'Which surfactant is a sulfonated compound?', ['Dioctyl sodium sulfosuccinate', 'The book gives it as the sulfonated example (p. 112).'], ['Sodium lauryl sulfate', 'It is a sulfated compound (p. 112).'], ['Benzalkonium chloride', 'It is a cationic agent (p. 113).'], ['Dodecyl alanine', 'It is an amphoteric agent (p. 113).']],
    ['ch09-ov-cationic', 'r', 113, 'In water-based preparations, what is benzalkonium chloride mainly used as?', ['An antimicrobial preservative rather than a surfactant', 'This is the book’s point about cationic agents (p. 113).'], ['A sweetening agent', 'Sweeteners include glucose, sorbitol and saccharin sodium (p. 120).'], ['A tablet lubricant', 'Lubricants include stearates and boric acid (p. 121).'], ['An antioxidant', 'Antioxidants include tocopherol and BHT (p. 114).']],
    ['ch09-ov-nonionic', 'r', 113, 'Why are nonionic surfactants the most widely used in the pharmaceutical industry?', ['They are highly stable and compatible over a wide pH range', 'This is the book’s reason (p. 113).'], ['They ionize strongly in water', 'Ionizing in water is the anionic class’s feature (p. 112).'], ['They are natural phospholipids', 'Lecithins and cephalins are amphoteric (p. 113).'], ['They act as antimicrobial preservatives', 'That is how cationic agents are used in water (p. 113).']]
  ]
};
