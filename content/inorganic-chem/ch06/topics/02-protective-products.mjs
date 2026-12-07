/* 6.2 Protective products. Source: pp. 82–85. */
const S = (n) => `<sub>${n}</sub>`;
export default {
  slug: 'protective-products',
  number: '6.2',
  title: 'Protective products',
  pages: [82, 85],
  intro: { html: 'Six official protectives: talc, zinc oxide, calamine, zinc stearate, titanium dioxide and silicon polymer. Each soothes or shields the skin, and three carry a caution.', page: 82 },
  quick: [
    {
      type: 'table',
      id: 'protective-list',
      title: 'Protective products',
      page: [82, 85],
      columns: [{ label: 'Product' }, { label: 'Also called', recall: true }, { label: 'Key use', recall: true }, { label: 'Caution', recall: true }],
      rows: [
        ['Talc', 'French chalk, soapstone, Piedra grasca, Creta Gallica', 'Lubricating, anti-irritant dusting powder; filtration aid', 'On broken skin: sterile abscesses or granulomas'],
        ['Zinc oxide', 'Zinc white, flores de zinc', 'Astringent and protective in ointments, pastes, dusting powders', 'None given'],
        ['Calamine', 'Brand: Caladryl', 'Soothing, adsorbent, protective; helps exuding skin problems', 'None given'],
        ['Zinc stearate', 'None given', 'Protective dusting powder; tablet lubricant; not wetted by moisture', 'Inhaled dust inflames the lungs; avoid routine use in infants and children'],
        ['Titanium dioxide', 'None given', 'Screens out UV in sunscreens; white pigment', 'None given'],
        ['Silicon polymer', 'None given', 'Water repellent against contact irritants; simethicone is antiflatulent', 'Not on broken skin or draining wounds; avoid the eyes']
      ]
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Talc on broken skin, such as wounds and surgical incisions, can cause <b>sterile abscesses or granulomas</b>.', page: 83 },
        { html: 'Zinc stearate is <b>not wetted</b> by moisture, so it forms no crusty patches on heavily exuding skin.', page: 84 },
        { html: 'Calamine’s pink color comes from a small amount of <b>ferric oxide</b>.', page: 83 }
      ]
    }
  ],
  full: [
    {
      id: 'talc',
      title: 'Talc',
      page: [82, 83],
      official: 'USP 38 / NF 33',
      groups: [
        ['Nature', [
          [`Formula 3MgO·4SiO${S(2)}·H${S(2)}O. Synonyms: French chalk, soapstone, Piedra grasca, Creta Gallica.`, 82],
          ['The softest mineral. In lump form it becomes soapstone or steatite.', 82],
          ['The most desirable form for cosmetic and pharmaceutical use is printed as “pastelike foliated talc”.', 82],
          ['Its very low adsorptive property makes it a useful filtration aid, without the danger of removing important constituents.', 82]
        ]],
        ['Uses and caution', [
          ['A lubricating protective dusting powder and an anti-irritant powder.', 83],
          ['Preparations may be perfumed for cosmetic use or medicated with antimicrobials such as boric acid.', 83],
          ['On broken skin, such as wounds and surgical incisions, it can cause sterile abscesses or granulomas (nodules of inflamed tissue where granulation is occurring).', 83]
        ]]
      ]
    },
    {
      id: 'insoluble-zinc',
      title: 'Insoluble zinc compounds',
      page: [83, 84],
      official: 'USP 38 / NF 33',
      groups: [
        ['Zinc oxide (ZnO)', [
          ['Synonyms: zinc white, flores de zinc, and “lana or algodon filosoficos” (as printed).', 83],
          ['Occurs as calamine, willemite, smithsonite, franklinite or zincite (see <a href="@ch01/volatile-metals#zinc">1.5 Zinc</a>).', 83],
          ['Uses: an astringent and protective; a protective in ointments, pastes and dusting powders for skin ulceration and other skin problems.', 83],
          ['Also combined with other protectives and antimicrobials.', 83]
        ]],
        [`Calamine (ZnO·Fe${S(2)}O${S(3)})`, [
          ['Brand name: Caladryl. Zinc oxide with a small proportion of ferric oxide, which gives pink shades that vary with the method and the amount added.', 83],
          ['Used in dusting powders, ointments and lotions for its soothing, adsorbent and protective properties.', 83],
          ['Skin problems that involve exuding fluid respond reasonably well to calamine products.', 83],
          ['Calamine lotion is a protective with a good drying effect and a mild astringent action.', 84],
          ['Phenolated calamine lotion contains 1% liquefied phenol, giving local anesthetic and antipruritic actions.', 84]
        ]],
        [`Zinc stearate (Zn(C${S(18)}H${S(35)}O${S(2)})${S(2)})`, [
          ['Its mild astringent and antimicrobial properties make it a protective in dusting powders and ointments.', 84],
          ['Also a lubricant in tablet manufacture.', 84],
          ['Moisture does not wet it, so it suits skin that exudes much fluid: it will not form crusty patches.', 84],
          ['Caution: inhaled zinc stearate dust can cause pulmonary inflammation, so routine use as a dusting powder for infants and children is strongly discouraged.', 84]
        ]]
      ]
    },
    {
      id: 'titanium-silicone',
      title: 'Titanium dioxide and silicon polymer',
      page: [84, 85],
      groups: [
        [`Titanium dioxide (TiO${S(2)}) USP 38 / NF 33`, [
          ['Its opacity, from a high refractive index, screens out ultraviolet radiation, so it is used in sun creams and sunscreens (see <a href="@ch01/titanium-nitrogen-vanadium#titanium-group">1.7 Titanium</a>).', 84],
          ['Also a topical protective, a solar ray protective, and a white pigment in cosmetics and paints.', 84]
        ]],
        ['Silicon polymer', [
          ['Main use: prophylaxis against chemical irritants, as a water repellent and contact-irritant protective in skin ointments and creams.', 84],
          ['Simethicone is also a gastric protective and antiflatulent (see <a href="@ch05/combination-antacids#combination-products">5.4 Simethicone</a>).', 84],
          ['Caution: silicone oils stick well to the skin and exclude air, so do not apply them over broken or abraded skin or wounds that need draining. Avoid contact with the eyes.', 85]
        ]]
      ]
    }
  ],
  summary: [
    'Talc (French chalk, soapstone): softest mineral; dusting powder; filtration aid; granulomas on broken skin.',
    'Zinc oxide (zinc white): astringent and protective. Calamine = ZnO with a little ferric oxide (pink); lotion dries; phenolated form (1% phenol) soothes itch.',
    'Zinc stearate: not wetted by moisture; tablet lubricant; inhaled dust inflames lungs, so not for routine baby powder.',
    'Titanium dioxide screens UV. Silicon polymer repels water; not on broken skin, draining wounds or eyes.'
  ],
  rapid: [
    ['Talc in lump form', 'soapstone or steatite', 82],
    ['Why talc is a good filtration aid', 'very low adsorptive property', 82],
    ['Antimicrobial that may medicate talc powders', 'boric acid', 83],
    ['Minerals in which zinc oxide occurs', 'calamine, willemite, smithsonite, franklinite, zincite', 83],
    ['Phenolated calamine lotion strength', '1% liquefied phenol', 84],
    ['Calamine lotion actions', 'protective, good drying effect, mild astringent', 84],
    ['Zinc stearate non-medical use', 'tablet lubricant', 84],
    ['Titanium dioxide property behind UV screening', 'opacity from a high refractive index', 84]
  ],
  questions: [
    ['ch06-pp-talc-softest', 'r', 82, 'Which protective is the softest mineral and becomes soapstone or steatite in lump form?', ['Talc', 'The book describes talc this way (p. 82).'], ['Zinc oxide', 'Zinc oxide is zinc white (p. 83).'], ['Calamine', 'Calamine is zinc oxide with ferric oxide (p. 83).'], ['Titanium dioxide', 'Titanium dioxide screens UV (p. 84).']],
    ['ch06-pp-talc-wound', 'r', 83, 'Which problem can occur when talc gets into surgical wounds?', ['Sterile abscesses or granulomas', 'Talc on broken skin can produce these (p. 83).'], ['Argyria', 'Argyria comes from silver (p. 90).'], ['Pulmonary inflammation', 'That comes from inhaled zinc stearate dust (p. 84).'], ['A brown stain', 'Permanganate leaves a brown stain (p. 87).']],
    ['ch06-pp-talc-filter', 'u', 82, 'Why is talc a useful filtration aid?', ['Its very low adsorptive property means it will not remove important constituents', 'This is the book’s reason (p. 82).'], ['It is highly adsorbent', 'Talc has a very low adsorptive property (p. 82).'], ['It is water repellent', 'Water repellence is silicon polymer’s use (p. 84).'], ['It screens out ultraviolet light', 'That is titanium dioxide (p. 84).']],
    ['ch06-pp-calamine-pink', 'r', 83, 'What gives calamine its pink color?', ['A small proportion of ferric oxide', 'The amount and method set the shade (p. 83).'], ['Liquefied phenol', 'Phenol gives phenolated calamine its anesthetic and antipruritic action (p. 84).'], ['Titanium dioxide', 'Titanium dioxide is a white pigment (p. 84).'], ['Zinc stearate', 'Zinc stearate is a separate protective (p. 84).']],
    ['ch06-pp-phenolated', 'r', 84, 'What does the 1% liquefied phenol in phenolated calamine lotion provide?', ['Local anesthetic and antipruritic actions', 'This is the book’s reason (p. 84).'], ['A drying effect', 'Plain calamine lotion has a good drying effect (p. 84).'], ['UV screening', 'Titanium dioxide screens UV (p. 84).'], ['Water repellence', 'Silicon polymer is water repellent (p. 84).']],
    ['ch06-pp-stearate-infant', 'r', 84, 'What is advised about zinc stearate as a routine dusting powder for infants?', ['Strongly discourage it, because inhaled dust can cause pulmonary inflammation', 'This is the book’s caution (p. 84).'], ['Use it, because it forms protective crusts', 'Zinc stearate does not form crusty patches (p. 84).'], ['Avoid it, because it causes granulomas', 'Granulomas come from talc on broken skin (p. 83).'], ['Avoid it, because it stains the skin brown', 'Permanganate leaves a brown stain (p. 87).']],
    ['ch06-pp-tio2', 'u', 84, 'Why is titanium dioxide used in sunscreens?', ['Its opacity, from a high refractive index, screens out ultraviolet radiation', 'This is the book’s reason (p. 84).'], ['It is water repellent', 'Silicon polymer is the water repellent (p. 84).'], ['It is mildly antimicrobial', 'Zinc stearate has mild antimicrobial properties (p. 84).'], ['It is colored pink', 'Calamine is pink from ferric oxide (p. 83).']],
    ['ch06-pp-silicone', 'r', 85, 'What caution applies to silicone oils?', ['Do not apply them over broken skin or draining wounds, and avoid the eyes', 'They stick to skin and exclude air (p. 85).'], ['Do not inhale the dust', 'That is the zinc stearate caution (p. 84).'], ['They may cause sterile abscesses', 'That is the talc caution (p. 83).'], ['They form explosive mixtures with charcoal', 'That is potassium permanganate (p. 87).']],
    ['ch06-ap-stearate', 'ap', 84, 'An adult’s heavily exuding skin needs a protective dusting powder that will not form crusty patches. The best choice is:', ['Zinc stearate', 'It is not wetted by moisture, so it forms no crusts on exuding skin (p. 84).'], ['Talc', 'On broken skin talc can cause sterile abscesses or granulomas (p. 83).'], ['Titanium dioxide', 'It screens out UV in sunscreens (p. 84).'], ['Silicon polymer', 'It is not used on broken skin or draining wounds (p. 85).']]
  ]
};
