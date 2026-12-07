/* 1.3 Coinage metals. Source: pp. 5–6. */
const S = (n) => `<sub>${n}</sub>`;
export default {
  slug: 'coinage-metals',
  number: '1.3',
  title: 'Coinage metals',
  pages: [5, 6],
  intro: { html: 'Copper, silver and gold were once used for ornaments and coins, which gives the group its name. Mendeleev placed their properties closer to nickel, palladium and platinum than to the alkali metals.', page: 5 },
  quick: [
    {
      type: 'elements',
      id: 'coinage-tiles',
      title: 'Group IB / Group 11: the coinage metals',
      page: 5,
      items: [
        [29, 'Cu', 'Copper', 'Trace element; helps the body use iron'],
        [47, 'Ag', 'Silver', 'Silver nitrate: local germicide'],
        [79, 'Au', 'Gold', 'Rheumatoid arthritis, lupus']
      ]
    },
    {
      type: 'table',
      id: 'ia-vs-ib',
      title: 'Alkali metals vs coinage metals',
      page: 5,
      columns: [{ label: 'Property' }, { label: 'Alkali metals (IA)', recall: true }, { label: 'Coinage metals (IB)', recall: true }],
      rows: [
        ['Occurrence', 'Not free in nature', 'Free in nature; easily recovered from compounds by reduction'],
        ['Chemical activity', 'Very active; rises as atomic weight rises', 'Not very active, easily displaced by other metals; falls as atomic weight rises'],
        ['Oxides and hydroxides', 'Strongly basic', `Weakly basic, except Ag${S(2)}O`],
        ['Valence', 'Univalent', 'Univalent for Ag; multivalent for Cu and Au'],
        ['Ions', 'Simple cations only; no complex cations with ammonia', 'In complex anions and in complex cations with ammonia'],
        ['Oxidation in air', 'Rapid', 'Copper slowly; rapidly when finely divided or heated with oxygen']
      ]
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Reactivity runs <b>opposite</b> ways: it rises with atomic weight in IA but falls with atomic weight in IB.', page: 5 },
        { html: 'Silver compounds are light-sensitive. Keep them in light-resistant containers, or they break down to free silver.', page: 6 },
        { html: 'Gold toxicity is treated with dimercaprol, which chelates the heavy metal.', page: 6 }
      ]
    }
  ],
  full: [
    {
      id: 'coinage-group',
      title: 'Group IB / Group 11: coinage metals',
      page: 5,
      groups: [
        ['The group', [
          'Members: copper (Cu, 29), silver (Ag, 47), gold (Au, 79).',
          'Named from olden times, when they were used in ornaments and coinage.',
          'By Mendeleev, their properties differ from Group IA and are closer to nickel, palladium and platinum of Group VIIIB.'
        ]],
        ['Compared with Group IA (Table 1)', [
          'Occurrence: alkali metals are not free in nature; coinage metals are free in nature and easily recovered from compounds by reduction.',
          'Activity: alkali metals are very active, more so as atomic weight increases; coinage metals are not very active, are easily displaced by other metals, and get less active as atomic weight increases.',
          'Oxides and hydroxides: strongly basic for alkali metals; weakly basic for coinage metals, except Ag<sub>2</sub>O.',
          'Valence: alkali metals are univalent; silver is univalent, copper and gold are multivalent.',
          'Ions: alkali metals form simple cations, not complex anions, and no complex cations with ammonia; coinage metals form complex anions and complex cations with ammonia.',
          'Oxidation: alkali metals oxidize rapidly in air; copper oxidizes slowly, but rapidly when finely divided or heated with oxygen.'
        ]]
      ]
    },
    {
      id: 'copper',
      title: 'Copper',
      page: [5, 6],
      groups: [
        ['Body and food', [
          ['Essential trace element: small amounts improve the body’s use of iron.', 5],
          ['Found in the respiratory pigment hemocyanin, and as a cofactor in enzymes such as cytochrome oxidase. Widely distributed in food.', 5]
        ]],
        ['Compounds and uses', [
          [`Official: copper gluconate, copper chloride dihydrate, and cupric sulfate pentahydrate (CuSO${S(4)}·5H${S(2)}O), sold as blue vitriol or blue stone.`, 5],
          ['The <sup>64</sup>Cu isotope is used in mineral metabolism studies.', 5],
          ['Copper(II) sulfate is the basis of Fehling’s and Benedict’s solutions, the classic tests for aldehydes and ketones. Barfoed’s solution also contains it.', '5–6'],
          ['Copper compounds are used in fungicides, insecticides and algicides.', 6]
        ]]
      ]
    },
    {
      id: 'silver',
      title: 'Silver',
      page: 6,
      groups: [
        ['Facts', [
          'Name from Latin <i>argentum</i> and <i>luna</i> (“moon”).',
          'Silver compounds precipitate proteins and chloride in tissues.',
          `Silver nitrate USP 38 / NF 33 (AgNO${S(3)}), lunar caustic: local germicide and the most important silver compound.`,
          'Toughened silver nitrate sticks are styptics that stop bleeding in small cuts and wounds.',
          'Silver sulfadiazine: topical germicide on burn wounds to prevent infection.',
          'Light-sensitive: keep in light-resistant containers to prevent breakdown to free silver.'
        ]]
      ]
    },
    {
      id: 'gold',
      title: 'Gold',
      page: 6,
      groups: [
        ['Facts', [
          'Name from Latin <i>aurum</i>. Considered the king of all metals.',
          'The most ductile and malleable metal.',
          'Gold compounds treat the autoimmune diseases lupus erythematosus and rheumatoid arthritis.',
          'Official: aurothioglucose USP 38 / NF 33 and gold sodium thiomalate USP 38 / NF 33, both given intramuscularly for rheumatoid arthritis.',
          'Auranofin is a tablet with some success in oral treatment of rheumatoid arthritis.',
          '<sup>198</sup>Au treats certain malignancies.',
          'In toxicity, dimercaprol is the treatment of choice because it chelates the heavy metal.'
        ]]
      ]
    }
  ],
  summary: [
    'Coinage metals: free in nature, not very active (less so as atomic weight rises), weakly basic oxides except Ag<sub>2</sub>O, form complexes with ammonia.',
    'Cu: trace element aiding iron use; hemocyanin, cytochrome oxidase; CuSO<sub>4</sub> (blue vitriol) in Fehling’s, Benedict’s, Barfoed’s.',
    'Ag: silver nitrate (lunar caustic) germicide; toughened sticks are styptics; silver sulfadiazine for burns; light-sensitive.',
    'Au: aurothioglucose and gold sodium thiomalate (IM), auranofin (oral) for rheumatoid arthritis; dimercaprol for toxicity.'
  ],
  rapid: [
    ['Coinage metals that are multivalent', 'copper and gold', 5],
    ['Coinage metal oxide that is not weakly basic', 'Ag<sub>2</sub>O', 5],
    ['Copper in a respiratory pigment', 'hemocyanin', 5],
    ['Blue vitriol, blue stone', 'cupric sulfate pentahydrate', 5],
    ['Copper isotope for mineral metabolism studies', '<sup>64</sup>Cu', 5],
    ['Copper(II) sulfate test solutions', 'Fehling’s, Benedict’s, Barfoed’s', '5–6'],
    ['Lunar caustic', 'silver nitrate; local germicide', 6],
    ['Styptic in small cuts', 'toughened silver nitrate sticks', 6],
    ['Silver compound for burn wounds', 'silver sulfadiazine', 6],
    ['Oral gold for rheumatoid arthritis', 'auranofin', 6],
    ['Treatment of gold toxicity', 'dimercaprol (chelates the metal)', 6],
    ['Gold isotope for malignancies', '<sup>198</sup>Au', 6]
  ],
  questions: [
    ['ch01-cm-activity', 'u', 5, 'How does chemical activity change with atomic weight in the coinage metals, compared with the alkali metals?', ['It decreases in coinage metals but increases in alkali metals', 'Table 1 gives opposite trends for the two groups (p. 5).'], ['It increases in both groups', 'Only alkali metal activity increases with atomic weight (p. 5).'], ['It decreases in both groups', 'Alkali metal activity increases with atomic weight (p. 5).'], ['It does not change in coinage metals', 'Table 1 says it decreases (p. 5).']],
    ['ch01-cm-vitriol', 'r', 5, 'Which compound is sold as blue vitriol or blue stone?', ['Cupric sulfate pentahydrate', 'This is the book’s synonym for CuSO<sub>4</sub>·5H<sub>2</sub>O (p. 5).'], ['Silver nitrate', 'Silver nitrate is lunar caustic (p. 6).'], ['Copper gluconate', 'Copper gluconate is official, but blue vitriol is the sulfate (p. 5).'], ['Cobaltous chloride', 'Cobaltous chloride is a moisture indicator (p. 22).']],
    ['ch01-cm-styptic', 'r', 6, 'Which silver product is used as a styptic?', ['Toughened silver nitrate sticks', 'They are used as styptics for small cuts and wounds (p. 6).'], ['Silver sulfadiazine', 'Silver sulfadiazine prevents infection in burn wounds (p. 6).'], ['Aurothioglucose', 'Aurothioglucose is a gold compound for rheumatoid arthritis (p. 6).'], ['Cupric sulfate', 'Cupric sulfate is the basis of Fehling’s and Benedict’s solutions (p. 5).']],
    ['ch01-cm-gold-route', 'u', 6, 'How are aurothioglucose and gold sodium thiomalate given for rheumatoid arthritis?', ['Intramuscularly', 'Both are administered intramuscularly (p. 6).'], ['As oral tablets', 'Auranofin is the oral tablet form (p. 6).'], ['Topically', 'The book gives no topical gold use (p. 6).'], ['By inhalation', 'The book gives no inhaled gold use (p. 6).']],
    ['ch01-an-ib', 'an', 5, 'Which statement correctly contrasts the alkali metals (IA) with the coinage metals (IB)?', ['IA metals become more active as atomic weight rises; IB metals become less active', 'Reactivity runs opposite ways in the two groups (p. 5).'], ['Both groups occur free in nature', 'Alkali metals are not free in nature (p. 5).'], ['Both groups form complex cations with ammonia', 'Only the coinage metals do (p. 5).'], ['IA oxides are weakly basic; IB oxides are strongly basic', 'It is the reverse: IA strongly basic, IB weakly basic except Ag₂O (p. 5).']]
  ]
};
