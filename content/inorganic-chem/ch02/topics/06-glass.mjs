/* 2.6 Glass. Source: pp. 36–38. */
const S = (n) => `<sub>${n}</sub>`;
export default {
  slug: 'glass',
  number: '2.6',
  title: 'Glass',
  pages: [36, 38],
  intro: { html: 'Glass is the container of choice for most small volume infusions. It is mostly silicon dioxide with other oxides. The book covers what colors it, the four USP glass types, how glass can harm a product, and special-purpose glasses.', page: 36 },
  quick: [
    {
      type: 'table',
      id: 'glass-types',
      title: 'The four glass types',
      page: 37,
      columns: [{ label: 'Type' }, { label: 'Make-up', recall: true }, { label: 'Suitable for', recall: true }],
      rows: [
        ['Type I, borosilicate', 'Mainly SiO<sub>2</sub> and boric oxide; chemically resistant; low thermal expansion', 'All products'],
        ['Type II, treated soda-lime', 'High Na<sub>2</sub>O and CaO, surface treated with SO<sub>2</sub> or other dealkalizers', 'Buffered solutions, pH below 7, or not reactive with glass'],
        ['Type III, soda-lime', 'High Na<sub>2</sub>O and CaO; less resistant', 'Mainly anhydrous liquids or dry substances'],
        ['NP, soda-lime', 'Soda-lime', 'Not for parenteral containers']
      ]
    },
    {
      type: 'table',
      id: 'glass-colors',
      title: 'What gives glass its color',
      page: 36,
      columns: [{ label: 'Substance added' }, { label: 'Color', recall: true }],
      rows: [
        ['Cadmium sulfide', 'Yellow'],
        ['Gold chloride', 'Red'],
        ['Cobalt oxide', 'Blue-violet'],
        ['Manganese dioxide', 'Purple'],
        ['Nickel oxide', 'Violet'],
        ['Sulfur', 'Yellow-amber'],
        ['Chromic oxide', 'Emerald green'],
        ['Uranium oxide', 'Fluorescent yellow, green'],
        ['Iron oxide', 'Greens and browns'],
        ['Selenium oxide', 'Reds'],
        ['Carbon oxides', 'Amber-brown'],
        ['Antimony oxides', 'White'],
        ['Copper compounds', 'Blue, green, red'],
        ['Tin compounds', 'White'],
        ['Lead compounds', 'Yellow']
      ]
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'The two USP tests are the <b>powdered glass test</b> and the <b>water attack test</b>; the water attack test is used for Type II.', page: 36 },
        { html: 'Type II has a <b>lower</b> concentration of migratory oxides than Type III.', page: 37 },
        { html: 'Of the oxides, boric oxide can enter the silicon oxide tetrahedron structure; most others cannot.', page: 36 }
      ]
    }
  ],
  full: [
    {
      id: 'glass-basics',
      title: 'Composition and testing',
      page: 36,
      groups: [
        ['Composition', [
          'Container material of choice for most small volume infusions.',
          'Mainly silicon dioxide, with varying amounts of oxides of sodium, potassium, calcium, magnesium, aluminum, boron and iron.',
          'Glass is formed by the silicon oxide tetrahedron. Boric oxide can enter this structure; most other oxides do not.'
        ]],
        ['Coloring agents', [
          'Cadmium sulfide: yellow. Gold chloride: red. Cobalt oxide: blue-violet.',
          'Manganese dioxide: purple. Nickel oxide: violet. Sulfur: yellow-amber.',
          'Chromic oxide: emerald green. Uranium oxide: fluorescent yellow, green. Iron oxide: greens and browns.',
          'Selenium oxide: reds. Carbon oxides: amber-brown. Antimony oxides: white.',
          'Copper compounds: blue, green, red. Tin compounds: white. Lead compounds: yellow.'
        ]],
        ['Testing and risks', [
          'Glass type is set by two USP tests: the powdered glass test and the water attack test. The water attack test is used for Type II glass.',
          'Choosing the right glass is a critical part of each parenteral formulation’s specifications.',
          'Glass can cause leachables and extractables, adsorption of formulation components (especially proteins), and cracks or scratches.',
          'Leachability: ions from the glass migrate out and interact with the product, lowering its stability.',
          'Delamination (glass particulate formation): the solution chemically attacks the glass matrix, weakening it until flakes come off the surface.'
        ]]
      ]
    },
    {
      id: 'glass-types-notes',
      title: 'The glass types',
      page: 37,
      groups: [
        ['Type I, borosilicate', [
          'Mainly silicon dioxide and boric oxide, with low levels of non-network-forming oxides.',
          'Chemically resistant (low leachability) with a low thermal coefficient of expansion.',
          'Suitable for all products; sulfur dioxide treatment is sometimes added to raise its resistance further.'
        ]],
        ['Type II, soda-lime-treated', [
          'Relatively high sodium oxide and calcium oxide make it chemically less resistant.',
          'Melts at a lower temperature, so it is easier to mold, and has a higher thermal coefficient of expansion than Type I.',
          'Has a lower concentration of migratory oxides than Type III.',
          'Treated under controlled temperature and humidity with sulfur dioxide or other dealkalizers to neutralize the inner surface.',
          'May suit solutions that are buffered, have a pH below 7, or do not react with glass.'
        ]],
        ['Type III, soda-lime', [
          'Relatively high sodium oxide and calcium oxide make it chemically less resistant.',
          'Melts at a lower temperature, is easier to mold, and has a higher thermal coefficient of expansion than Type I.',
          'Suitable mainly for anhydrous liquids or dry substances.'
        ]],
        ['NP', ['A soda-lime glass not suitable for containers for parenterals.']]
      ]
    },
    {
      id: 'special-glass',
      title: 'Special glasses',
      page: 38,
      groups: [['Added reagents and the property they give', [
        `Large amounts of PbO with SiO${S(2)} and Na${S(2)}CO${S(3)}: brilliance, clarity and suitability for optical structures (crystal or flint glass).`,
        `SiO${S(2)}, B${S(2)}O${S(3)} and small amounts of Al${S(2)}O${S(3)}: small coefficient of thermal expansion (borosilicate glass).`,
        `One part SiO${S(2)} to four parts PbO: stops (absorbs) large amounts of X-rays and gamma rays (lead glass).`,
        `Large concentrations of As${S(2)}O${S(3)}: transparency to infrared radiation.`
      ]]]
    }
  ],
  summary: [
    'Glass: mainly SiO<sub>2</sub>; container of choice for small volume infusions. Boric oxide joins the silicon oxide tetrahedron.',
    'USP tests: powdered glass and water attack (Type II). Risks: leachables, protein adsorption, delamination.',
    'Type I borosilicate: all products. Type II treated soda-lime: buffered or pH below 7. Type III: anhydrous or dry. NP: never parenteral.',
    'Colors: cobalt blue-violet, chromic oxide emerald green, gold chloride red. Lead glass (1 SiO<sub>2</sub> : 4 PbO) stops X-rays; As<sub>2</sub>O<sub>3</sub> gives infrared transparency.'
  ],
  rapid: [
    ['Main component of glass', 'silicon dioxide', 36],
    ['Oxide that enters the silicon oxide tetrahedron', 'boric oxide', 36],
    ['Two USP glass tests', 'powdered glass test, water attack test', 36],
    ['Water attack test is used for', 'Type II glass', 36],
    ['Leachability', 'glass ions migrate into the product', 36],
    ['Glass suitable for all products', 'Type I, borosilicate', 37],
    ['Type II suits', 'buffered solutions, pH below 7, or non-reactive', 37],
    ['Type III suits', 'anhydrous liquids or dry substances', 37],
    ['NP glass', 'soda-lime; not for parenterals', 37],
    ['Cobalt oxide color', 'blue-violet', 36],
    ['Chromic oxide color', 'emerald green', 36],
    ['Glass that absorbs X-rays and gamma rays', 'lead glass: 1 part SiO<sub>2</sub>, 4 parts PbO', 38],
    ['Crystal or flint glass', 'large PbO with SiO<sub>2</sub> and Na<sub>2</sub>CO<sub>3</sub>', 38]
  ],
  questions: [
    ['ch02-gl-type1', 'r', 37, 'Which glass type is suitable for all products?', ['Type I, borosilicate', 'It is chemically resistant with low leachability (p. 37).'], ['Type II, soda-lime-treated', 'Type II suits buffered solutions, pH below 7, or non-reactive products (p. 37).'], ['Type III, soda-lime', 'Type III suits mainly anhydrous liquids or dry substances (p. 37).'], ['NP', 'NP is not for parenteral containers (p. 37).']],
    ['ch02-gl-type3', 'r', 37, 'Which glass type is suitable mainly for dry substances and anhydrous liquids?', ['Type III', 'This is Type III’s main use (p. 37).'], ['NP', 'NP is soda-lime glass not suitable for parenteral containers (p. 37).'], ['Lead glass', 'Lead glass absorbs X-rays and gamma rays (p. 38).'], ['Flint glass', 'Flint glass is for brilliance and optical use (p. 38).']],
    ['ch02-gl-water-attack', 'r', 36, 'Which USP test is used for Type II glass?', ['The water attack test', 'The book says the water attack test is used for Type II (p. 36).'], ['The powdered glass test', 'It is the other USP test; the book ties the water attack test to Type II (p. 36).'], ['The xanthoproteic test', 'The xanthoproteic test is nitric acid staining skin proteins (p. 27).'], ['The leachability test', 'The book names only the powdered glass and water attack tests (p. 36).']],
    ['ch02-gl-cobalt', 'r', 36, 'Which substance colors glass blue-violet?', ['Cobalt oxide', 'The table pairs cobalt oxide with blue-violet (p. 36).'], ['Chromic oxide', 'Chromic oxide gives emerald green (p. 36).'], ['Manganese dioxide', 'Manganese dioxide gives purple (p. 36).'], ['Gold chloride', 'Gold chloride gives red (p. 36).']],
    ['ch02-gl-delam', 'r', 36, 'What is delamination of glass?', ['The solution attacks the glass matrix until flakes come off the surface', 'This is the book’s description (p. 36).'], ['Ions from the glass migrate into the product', 'That is leachability (p. 36).'], ['Proteins stick to the glass wall', 'That is adsorption of formulation components (p. 36).'], ['Glass softens at low temperature', 'That relates to high thermal expansion of soft glass (p. 29).']],
    ['ch02-gl-lead', 'r', 38, 'Which composition gives a glass that absorbs large amounts of X-rays and gamma rays?', ['One part SiO<sub>2</sub> and four parts PbO (lead glass)', 'This is the book’s lead glass (p. 38).'], ['Large concentrations of As<sub>2</sub>O<sub>3</sub>', 'This gives transparency to infrared radiation (p. 38).'], ['SiO<sub>2</sub>, B<sub>2</sub>O<sub>3</sub> and a little Al<sub>2</sub>O<sub>3</sub>', 'This gives borosilicate glass with low thermal expansion (p. 38).'], ['Large PbO with SiO<sub>2</sub> and Na<sub>2</sub>CO<sub>3</sub>', 'This gives crystal or flint glass (p. 38).']],
    ['ch02-ap-type2', 'ap', 37, 'A buffered parenteral solution with a pH below 7 may be packaged in Type I glass or in:', ['Type II glass', 'Type II suits buffered solutions with pH below 7 (p. 37).'], ['Type III glass', 'Type III is mainly for anhydrous liquids or dry substances (p. 37).'], ['NP glass', 'NP glass is not for parenteral containers (p. 37).'], ['No other type', 'Type II is also suitable for these solutions (p. 37).']]
  ]
};
