/* 6.6 Astringents. Source: pp. 92–94. */
const S = (n) => `<sub>${n}</sub>`;
export default {
  slug: 'astringents',
  number: '6.6',
  title: 'Astringents',
  pages: [92, 94],
  intro: { html: 'Astringents are protein precipitants that do not penetrate far. They stop small bleeds, cut sweating, remove tissue or calm inflamed membranes. The products are mostly aluminum and soluble zinc salts.', page: 92 },
  quick: [
    {
      type: 'table',
      id: 'astringent-uses',
      title: 'Four uses of astringents',
      page: 92,
      columns: [{ label: 'Use' }, { label: 'How it works', recall: true }],
      rows: [
        ['Styptic', 'Stops bleeding of small cuts by promoting clotting and constricting small capillaries'],
        ['Antiperspirant', 'Cuts perspiration by constricting pores at the skin surface'],
        ['Corrosive', 'Removes unwanted tissue by direct action; needs a stronger protein precipitant'],
        ['Anti-inflammatory', 'Restricts blood supply to the mucous membrane surface to reduce inflammation']
      ]
    },
    {
      type: 'table',
      id: 'astringent-products',
      title: 'Astringent products',
      page: [92, 94],
      columns: [{ label: 'Product' }, { label: 'Also called', recall: true }, { label: 'Use', recall: true }],
      rows: [
        ['Aluminum chloride', 'None given', 'Local astringent and mild antiseptic, 10–25% solution'],
        ['Aluminum chlorohydrate', 'None given', 'Antiperspirant (20%); replaced aluminum chloride'],
        ['Aluminum sulfate', 'Pickle alum, pearl alum, papermaker’s alum', 'Antiperspirant component'],
        ['Aluminum subacetate solution', 'None given', 'Astringent soak, wash or wet dressing, diluted in 20 to 40 parts water'],
        ['Aluminum acetate solution', 'Burow’s solution', 'Antiseptic and astringent, effective even at 1%'],
        ['Alum', 'Tawas, ammonium alum, potassium alum', 'Astringent; footbaths; styptic pencils; biological products'],
        ['Zinc chloride', 'Butter of zinc', 'Astringent, dentin desensitizer, escharotic'],
        ['Zinc sulfate', 'White vitriol', 'Ophthalmic astringent; white lotion'],
        ['Toughened silver nitrate', 'None given', 'Cauterizes wounds, removes warts']
      ]
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Aluminum chloride irritated sensitive tissue and damaged clothing (<b>HCl forms by hydrolysis</b>), so aluminum chlorohydrate replaced it as an antiperspirant.', page: 92 },
        { html: '<b>White lotion</b> is made from zinc sulfate and sulfurated potash.', page: 94 },
        { html: 'Alum footbaths <b>toughen the skin</b> and prevent blisters.', page: 93 }
      ]
    }
  ],
  full: [
    {
      id: 'astringent-actions',
      title: 'What astringents do',
      page: 92,
      groups: [
        ['Definition and uses', [
          'Astringents are protein precipitants of limited penetrating power.',
          'Styptic: stops bleeding of small cuts by promoting blood coagulation and constricting small capillaries.',
          'Antiperspirant: decreases perspiration by constricting pores at the skin surface.',
          'Corrosive: removes unwanted tissue by direct action on skin, which needs a stronger protein precipitant.',
          'Anti-inflammatory: restricts the blood supply to the mucous membrane surface to reduce inflammation.'
        ]]
      ]
    },
    {
      id: 'aluminum-astringents',
      title: 'Aluminum compounds',
      page: [92, 93],
      groups: [
        ['Chloride, chlorohydrate and sulfate USP 38 / NF 33', [
          [`Aluminum chloride (printed Al(Cl${S(3)})·6H${S(2)}O): a local external astringent and mild antiseptic, in aqueous solution from 10 to 25% (see <a href="@ch01/boron-carbon#aluminum">1.6 Aluminum</a>).`, 92],
          ['Caution: first used as an antiperspirant, it irritated sensitive tissue and damaged clothing, partly from HCl formed by hydrolysis.', 92],
          [`Aluminum chlorohydrate (Al${S(2)}(OH)${S(5)}Cl·2H${S(2)}O): mainly an antiperspirant at 20%, replacing the more acidic, irritating aluminum chloride.`, 92],
          [`Aluminum sulfate (Al${S(2)}(SO${S(4)})${S(3)}): pickle alum, pearl alum, papermaker’s alum. Use: an antiperspirant component.`, 93]
        ]],
        ['Acetate solutions', [
          [`Aluminum subacetate solution (C${S(4)}H${S(7)}AlO${S(5)}): a topical astringent, diluted with 20 to 40 parts of water, as a soak, wash or wet dressing.`, 93],
          [`Aluminum acetate solution (Al(CH${S(3)}COO)${S(3)}) USP 38 / NF 33, Burow’s solution: a topical antiseptic and astringent that works well even at 1%.`, 93]
        ]],
        ['Alum USP 38 / NF 33', [
          [`Formula printed (NH${S(4)})${S(2)}Al(SO${S(4)})${S(2)} or KAl(SO${S(4)})${S(2)}. Synonyms: tawas, ammonium alum, potassium alum.`, 93],
          ['A source of aluminum ion for topical astringent use.', 93],
          ['In footbaths, it toughens the skin and prevents blisters.', 93],
          ['The active ingredient of styptic pencils, to stop bleeding of small cuts.', 93],
          ['Used to prepare several biological products, because it precipitates protein.', 93]
        ]]
      ]
    },
    {
      id: 'zinc-silver-astringents',
      title: 'Soluble zinc compounds and toughened silver nitrate',
      page: [93, 94],
      official: 'USP 38 / NF 33',
      groups: [
        ['Zinc chloride and zinc sulfate', [
          [`Zinc chloride (ZnCl${S(2)}), butter of zinc: an astringent and dentin desensitizer, and an escharotic.`, 93],
          [`Zinc sulfate (ZnSO${S(4)}), white vitriol: externally, an ophthalmic astringent.`, 93],
          ['With sulfurated potash, zinc sulfate is a starting material for white lotion.', 94],
          ['Formerly used for acne vulgaris, seborrheic dermatitis and other skin problems. The benefit came from sulfur’s keratolytic and antifungal actions plus zinc’s astringent action.', 94]
        ]],
        ['Toughened silver nitrate', [
          ['Use: to cauterize wounds and remove warts (see <a href="@ch06/protein-precipitant-antimicrobials#silver-nitrate">6.5 Silver nitrate</a>).', 94]
        ]]
      ]
    }
  ],
  summary: [
    'Astringents: protein precipitants of limited penetration. Uses: styptic, antiperspirant, corrosive, anti-inflammatory.',
    'Aluminum chloride (10–25%) irritated tissue and rotted clothing via HCl; aluminum chlorohydrate (20%) replaced it. Aluminum sulfate is pickle alum.',
    'Burow’s solution (aluminum acetate) works at 1%; subacetate is diluted in 20 to 40 parts water. Alum (tawas): footbaths, styptic pencils.',
    'Zinc chloride (butter of zinc): desensitizer, escharotic. Zinc sulfate (white vitriol): eye astringent, white lotion. Toughened silver nitrate: cauterizes, removes warts.'
  ],
  rapid: [
    ['Astringent use that removes unwanted tissue', 'corrosive', 92],
    ['Aluminum chloride solution strength', '10–25%', 92],
    ['Aluminum chlorohydrate antiperspirant strength', '20%', 92],
    ['Aluminum sulfate synonyms', 'pickle alum, pearl alum, papermaker’s alum', 92],
    ['Aluminum subacetate dilution', '20 to 40 parts water', 93],
    ['Alum uses', 'astringent, footbaths, styptic pencils, biological products', 93],
    ['Why zinc sulfate helped skin problems', 'keratolytic, antifungal sulfur plus astringent zinc', 94],
    ['Toughened silver nitrate use (astringent)', 'cauterizes wounds, removes warts', 94]
  ],
  questions: [
    ['ch06-as-def', 'r', 92, 'Astringents are defined as:', ['Protein precipitants of limited penetrating power', 'This is the book’s definition (p. 92).'], ['Strong oxidizing agents', 'Oxidizers such as permanganate are antimicrobials (p. 87).'], ['Insoluble, inert powders', 'That describes protectives (p. 82).'], ['Hypohalite antiseptics', 'Hypohalites act by halogenation (p. 85).']],
    ['ch06-as-styptic', 'u', 92, 'How does a styptic stop the bleeding of small cuts?', ['It promotes blood clotting and constricts small capillaries', 'This is the book’s description (p. 92).'], ['It constricts pores at the skin surface', 'That is the antiperspirant use (p. 92).'], ['It removes unwanted tissue', 'That is the corrosive use (p. 92).'], ['It restricts blood supply to mucous membranes', 'That is the anti-inflammatory use (p. 92).']],
    ['ch06-as-chlorohydrate', 'u', 92, 'Which antiperspirant replaced aluminum chloride because it is less irritating?', ['Aluminum chlorohydrate', 'It replaced the more acidic, irritating aluminum chloride (p. 92).'], ['Aluminum acetate solution', 'Burow’s solution is an antiseptic and astringent (p. 93).'], ['Zinc chloride', 'Zinc chloride is an astringent, desensitizer and escharotic (p. 93).'], ['Alum', 'Alum is used in footbaths and styptic pencils (p. 93).']],
    ['ch06-as-clothing', 'u', 92, 'Why did aluminum chloride damage clothing?', ['HCl formed by hydrolysis', 'This is part of the book’s explanation (p. 92).'], ['It left a brown stain', 'Brown stains come from permanganate (p. 87).'], ['It is a strong oxidizer', 'The book blames HCl from hydrolysis (p. 92).'], ['It deposited free silver', 'Free silver deposits cause argyria (p. 90).']],
    ['ch06-as-burow', 'r', 93, 'What is Burow’s solution?', ['Aluminum acetate solution', 'The book gives this synonym (p. 93).'], ['Aluminum subacetate solution', 'Aluminum subacetate is diluted in 20 to 40 parts water (p. 93).'], ['Sodium hypochlorite solution', 'That is Dakin’s solution (p. 88).'], ['Zinc sulfate', 'That is white vitriol (p. 93).']],
    ['ch06-as-tawas', 'r', 93, 'What is tawas?', ['Alum', 'Tawas is a synonym for alum (p. 93).'], ['Zinc chloride', 'Zinc chloride is butter of zinc (p. 93).'], ['Talc', 'Talc is French chalk or soapstone (p. 82).'], ['Zinc sulfate', 'Zinc sulfate is white vitriol (p. 93).']],
    ['ch06-as-zncl2', 'r', 93, 'What are the uses of zinc chloride (butter of zinc)?', ['Astringent, dentin desensitizer and escharotic', 'These are its listed uses (p. 93).'], ['Ophthalmic astringent', 'That is zinc sulfate (p. 94).'], ['Antiperspirant at 20%', 'That is aluminum chlorohydrate (p. 92).'], ['UV screening', 'That is titanium dioxide (p. 84).']],
    ['ch06-as-white-lotion', 'r', 94, 'Which two materials are used to make white lotion?', ['Zinc sulfate and sulfurated potash', 'The book names these starting materials (pp. 91, 94).'], ['Zinc oxide and ferric oxide', 'These make calamine (p. 83).'], ['Talc and boric acid', 'Talc powders may be medicated with boric acid (p. 83).'], ['Aluminum chloride and water', 'That is an aluminum chloride astringent solution (p. 92).']],
    ['ch06-an-dilute', 'an', 86, 'A metal salt that precipitates microbial protein can also act as an astringent. What mainly makes it act as an astringent?', ['Using a very dilute solution, so only surface protein precipitates and the tissue firms', 'Astringent action comes from very dilute metal cation solutions (p. 86).'], ['Using a concentrated solution, so tissue is removed', 'Removing tissue is corrosive action, needing a stronger precipitant (p. 92).'], ['Oxidizing the protein’s sulfhydryl groups', 'That is the oxidation mechanism (p. 85).'], ['Replacing hydrogen in the protein with chlorine', 'That is halogenation (p. 86).']]
  ]
};
