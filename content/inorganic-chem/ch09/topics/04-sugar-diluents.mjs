/* 9.4 Diluents: lactose and sugars. Source: pp. 115–117, with the p. 119 postscript on mannitol. */
export default {
  slug: 'sugar-diluents',
  number: '9.4',
  title: 'Diluents: lactose and sugars',
  pages: [115, 117],
  intro: { html: 'Diluents are inactive solids that add weight so a tablet can be compressed. Lactose and the sugars are the classic choices. Their weak points are browning and, for some, hardness or moisture uptake.', page: 115 },
  quick: [
    {
      type: 'table',
      id: 'sugar-diluents',
      title: 'Sugar diluents compared',
      page: [115, 119],
      columns: [{ label: 'Diluent' }, { label: 'Key points', recall: true }, { label: 'Drawback', recall: true }],
      rows: [
        ['Lactose', 'Grades: lactose, anhydrous, spray dried; crystalline browns least', 'Browns by the Maillard reaction with amine-containing compounds'],
        ['Anhydrous lactose', 'Direct compression; low moisture, so it suits moisture-sensitive drugs; usable in IV injections', 'May brown on storage; mold growth at 80% relative humidity and above'],
        ['Dextrose', 'Adjusts tonicity, sweetens; diluent and binder in wet granulation and direct compression', 'Excess heat lowers pH and caramelizes solutions; tablets need more lubrication and harden'],
        ['Sucrose', 'Chewable tablets; syrup, binder, coating, sweetener', 'Browns over time; large amounts harden tablets and slow disintegration'],
        ['Mannitol', 'Not hygroscopic; negative heat of solution cools the mouth; preferred in chewables', 'Expensive, so not a popular choice'],
        ['Sorbitol', 'Hygroscopic; inert and compatible; about 50–60% as sweet as sucrose', 'Powder cakes more than granules, flakes or pellets']
      ]
    },
    {
      type: 'table',
      id: 'sucrose-table',
      title: 'Sucrose uses',
      page: 116,
      columns: [{ label: 'Use' }, { label: 'Concentration (% w/w)', recall: true }],
      rows: [
        ['Syrup for oral liquid formulations', '67'],
        ['Sweetening agent', '67'],
        ['Tablet binder (dry granulation)', '2–20'],
        ['Tablet binder (wet granulation)', '50–67'],
        ['Tablet coating (syrup)', '50–67']
      ]
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Crystalline lactose has the <b>least</b> tendency to brown of the lactose grades.', page: 115 },
        { html: 'Mannitol is <b>not hygroscopic</b>; sorbitol <b>is</b> hygroscopic.', page: 116 },
        { html: 'Mannitol is almost as sweet as glucose and <b>half as sweet as sucrose</b>.', page: 116 }
      ]
    }
  ],
  full: [
    {
      id: 'diluents-lactose',
      title: 'Diluents and lactose',
      page: 115,
      official: 'USP 38 / NF 33',
      groups: [
        ['Diluents', [
          'Diluents are inactive solid ingredients mixed with a medication to bring up tablet weight so it can be easily compressed.',
          'Lactose comes in several grades: lactose, anhydrous lactose and spray dried lactose.',
          'Its main disadvantage: it turns brown by the Maillard reaction with amine-containing compounds. Crystalline lactose browns least.',
          'Sucrose is a useful diluent for chewable tablets, but it also browns over time.'
        ]],
        ['Anhydrous lactose', [
          'White to off-white crystalline particles or powder.',
          'Widely used in direct compression as a tablet and capsule diluent, filler and binder; also a dry powder inhaler carrier and lyophilization aid.',
          'Its low moisture content suits moisture-sensitive drugs, and it may be used in intravenous injections.',
          'It may brown on storage and may promote mold growth at 80% relative humidity and above.'
        ]]
      ]
    },
    {
      id: 'dextrose',
      title: 'Dextrose',
      page: 115,
      official: 'USP 38 / NF 33',
      groups: [
        ['Dextrose', [
          'Odorless, sweet-tasting, colorless crystals, or a white crystalline or granular powder.',
          'Stable when stored dry, but excessive heating lowers the pH and caramelizes solutions.',
          'Used in solutions to adjust tonicity and as a sweetening agent.',
          'A wet granulation diluent and binder, and a direct-compression diluent and binder in chewable tablets.',
          'Compared with lactose, dextrose monohydrate tablets need more lubrication, are less friable and tend to harden.'
        ]]
      ]
    },
    {
      id: 'sucrose',
      title: 'Sucrose',
      page: [115, 116],
      official: 'USP 38 / NF 33',
      groups: [
        ['Properties', [
          ['Obtained from sugar cane, sugar beet and other sources.', 115],
          ['Colorless crystals, crystalline masses or blocks, or a white crystalline powder; odorless and sweet.', 115],
          ['Good stability at room temperature and moderate humidity.', 116]
        ]],
        ['Uses', [
          ['Sucrose syrup at 50–67%: a tablet-coating agent and a wet granulation binder.', 116],
          ['A vehicle in oral liquids to improve taste or raise viscosity; a diluent in freeze-dried protein; a food and confectionery additive.', 116],
          ['Powdered sucrose: a dry binder (2–20% w/w), or a bulking agent and sweetener in chewable tablets and lozenges.', 116],
          ['Directly-compressible sucrose comes in a range of particle sizes.', 116],
          ['Large amounts in tablets may harden them, giving poor disintegration.', 116]
        ]]
      ]
    },
    {
      id: 'mannitol',
      title: 'Mannitol',
      page: [116, 119],
      official: 'USP 38 / NF 33',
      groups: [
        ['Properties', [
          ['D-mannitol: a white, odorless crystalline powder or free-flowing granules.', 116],
          ['Almost as sweet as glucose and half as sweet as sucrose; gives a cooling feel in the mouth.', 116],
          ['Mainly a tablet diluent (10–90% w/w), since it is not hygroscopic and can be mixed with moisture-sensitive drugs.', 116],
          ['Works in direct compression (granular or spray-dried forms) and in wet granulation; mannitol granulations dry easily.', 116]
        ]],
        ['Uses', [
          ['Preferred in chewable tablets for its negative heat of solution, sweetness and mouth-feel.', 116],
          ['A diluent in rapidly dispersing oral forms; inhibits thickening of aqueous aluminum hydroxide antacid suspensions (below 7% w/v); a plasticizer in soft-gelatin capsules.', 116],
          ['A component of sustained-release tablets and a carrier in dry powder inhalers.', 116],
          ['In lyophilized preparations at 20–90% w/w it gives a stiff, even cake and improves the look of the plug in a vial; a pyrogen-free form exists for this use.', 116],
          ['In food, a bulking agent that adds volume and weight.', 116],
          ['Even so, it is not a popular diluent because it is expensive.', 119]
        ]]
      ]
    },
    {
      id: 'sorbitol',
      title: 'Sorbitol',
      page: 117,
      official: 'USP 38 / NF 33',
      groups: [
        ['Properties', [
          'An odorless, white or almost colorless, crystalline, hygroscopic powder.',
          'Comes in many grades and forms; granules, flakes and pellets cake less than the powder and compress better.',
          'Pleasant, cooling, sweet taste, about 50–60% as sweet as sucrose.',
          'Chemically inert and compatible with other excipients; used widely in cosmetics, foods and medicines.'
        ]],
        ['Uses with clear concentrations (%)', [
          'Humectant: 3–15.',
          'IM injections: 10–25.',
          'Moisture control agent in tablets: 3–10.',
          'Oral solutions: 20–35.'
        ]],
        ['Other listed uses', [
          'Oral suspensions; plasticizer for gelatin and cellulose; preventing “cap locking” in syrups and elixirs.',
          'Substitute for glycerin and propylene glycol; tablet binder and filler; toothpastes; topical emulsions.'
        ], [{ type: 'booknote', id: 'sorbitol-note', html: 'The printed sorbitol table is misaligned: the oral suspensions row has no figure beside it, and an extra figure (2–18%) sits below the last row. Read top to bottom, the remaining figures run 70, 5–20, 15–30, 25–90, 25–90, 20–60 and 2–18% from oral suspensions to topical emulsions. The site tests only the four rows that line up.', page: 117 }]]
      ]
    }
  ],
  summary: [
    'Diluents add weight for compression. Lactose browns (Maillard) with amines; crystalline lactose least. Anhydrous lactose: low moisture, direct compression, IV use; molds at 80% relative humidity.',
    'Dextrose: tonicity, sweetener, diluent and binder; heat caramelizes; tablets need more lubrication and harden.',
    'Sucrose: syrup 67%, wet binder and coating 50–67%, dry binder 2–20%; browns and hardens tablets.',
    'Mannitol: not hygroscopic, cooling, chewables, 10–90% diluent, but expensive. Sorbitol: hygroscopic, 50–60% as sweet as sucrose.'
  ],
  rapid: [
    ['Reaction that browns lactose', 'Maillard reaction with amine-containing compounds', 115],
    ['Lactose grade that browns least', 'crystalline lactose', 115],
    ['Humidity at which anhydrous lactose may grow mold', '80% relative humidity and above', 115],
    ['Sucrose concentration for syrup and sweetening', '67% w/w', 116],
    ['Mannitol diluent range in tablets', '10–90% w/w', 116],
    ['Why mannitol suits chewable tablets', 'negative heat of solution, sweetness, mouth-feel', 116],
    ['Sorbitol sweetness compared with sucrose', 'about 50–60%', 117]
  ],
  questions: [
    ['ch09-sd-maillard', 'r', 115, 'What is the principal disadvantage of lactose as a diluent?', ['It browns through the Maillard reaction with amine-containing compounds', 'This is the book’s main drawback (p. 115).'], ['It is too hygroscopic for any moisture-sensitive drug', 'Anhydrous lactose has low moisture and suits moisture-sensitive drugs (p. 115).'], ['It is too expensive', 'Expense is the book’s objection to mannitol (p. 119).'], ['It expands after compression', 'That is starch (p. 119).']],
    ['ch09-sd-moisture', 'r', 115, 'Which lactose form can be combined with moisture-sensitive drugs?', ['Anhydrous lactose, because of its low moisture content', 'This is the book’s point (p. 115).'], ['Lactose stored at 80% relative humidity', 'At that humidity anhydrous lactose may grow mold (p. 115).'], ['Sucrose syrup', 'Sucrose syrup is a liquid vehicle and coating agent (p. 116).'], ['Sorbitol', 'Sorbitol is hygroscopic (p. 117).']],
    ['ch09-sd-dextrose', 'u', 115, 'How do dextrose monohydrate tablets compare with lactose tablets?', ['They need more lubrication, are less friable and tend to harden', 'This is the book’s comparison (p. 115).'], ['They need less lubrication and crumble easily', 'This reverses the book (p. 115).'], ['They cannot be made by direct compression', 'Dextrose is a direct-compression diluent and binder (p. 115).'], ['Their solutions never caramelize', 'Excessive heat caramelizes dextrose solutions (p. 115).']],
    ['ch09-sd-sucrose-wet', 'r', 116, 'At what concentration is sucrose syrup used as a wet granulation binder and coating agent?', ['50 to 67%', 'This is the book’s range (p. 116).'], ['2 to 20%', 'That is the dry binder range (p. 116).'], ['10 to 90%', 'That is mannitol’s diluent range (p. 116).'], ['3 to 15%', 'That is sorbitol as a humectant (p. 117).']],
    ['ch09-sd-mannitol-chew', 'u', 116, 'Why is mannitol preferred in chewable tablets?', ['Its negative heat of solution, sweetness and mouth-feel', 'These are the book’s reasons (p. 116).'], ['It is cheap', 'The book says mannitol is expensive (p. 119).'], ['It is hygroscopic', 'Mannitol is not hygroscopic (p. 116).'], ['It is twice as sweet as sucrose', 'It is half as sweet as sucrose (p. 116).']],
    ['ch09-sd-mannitol-sweet', 'r', 116, 'How sweet is mannitol?', ['Almost as sweet as glucose and half as sweet as sucrose', 'This is the book’s comparison (p. 116).'], ['Sweeter than sucrose', 'Mannitol is half as sweet as sucrose (p. 116).'], ['Tasteless', 'Mannitol is sweet (p. 116).'], ['Bitter and salty', 'That describes stannous fluoride (p. 98).']],
    ['ch09-sd-sorbitol', 'r', 117, 'At what concentration (%) is sorbitol used as a humectant?', ['3 to 15', 'This is the book’s figure (p. 117).'], ['10 to 25', 'That is for IM injections (p. 117).'], ['20 to 35', 'That is for oral solutions (p. 117).'], ['3 to 10', 'That is as a moisture control agent in tablets (p. 117).']],
    ['ch09-ap-chew', 'ap', 116, 'A chewable tablet needs a diluent that does not take up moisture and leaves a cool feel in the mouth. The best choice is:', ['Mannitol', 'It is not hygroscopic, and its negative heat of solution cools the mouth (p. 116).'], ['Sorbitol', 'Sorbitol is hygroscopic (p. 116).'], ['Dextrose', 'Dextrose tablets need more lubrication and harden (p. 116).'], ['Sucrose', 'Large amounts harden tablets and it browns over time (p. 116).']]
  ]
};
