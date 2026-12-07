/* 1.3 Root cap, regions and root hairs. Source: Roots slides 17–24. */
export default {
  slug: 'root-tip',
  number: '1.3',
  title: 'Root cap, root regions and root hairs',
  pages: [17, 24],
  intro: { html: 'The root tip has a protective <b>root cap</b>. Behind it lie three regions: <b>cell division</b>, <b>elongation</b> and <b>maturation</b>, where root hairs form.', page: [17, 23] },
  quick: [
    {
      type: 'diagram',
      id: 'root-tip-zones',
      art: 'roottip',
      title: 'The root tip, from the cap back',
      page: [17, 23],
      caption: 'Simplified lengthwise view; the tip points right. Gold dots: statoliths in the columella.',
      labels: {
        mat: '<b>Region of maturation</b>: cells specialize',
        elong: '<b>Region of elongation</b>: cells lengthen',
        div: '<b>Cell division</b>: mitosis',
        hairs: '<b>Root hairs</b> form in the maturation region',
        colum: '<b>Columella</b>: statoliths sense gravity',
        cap: '<b>Root cap</b>'
      }
    },
    {
      type: 'table',
      id: 'regions-table',
      title: 'The three regions',
      page: [21, 23],
      columns: [{ label: 'Region' }, { label: 'What happens', recall: true }, { label: 'Cell characteristics', recall: true }],
      rows: [
        ['Cell division (meristematic zone)', 'Just behind the root cap; the apical meristem makes new cells by mitosis', 'Small; dense cytoplasm (high metabolic activity); thin walls for rapid mitosis'],
        ['Elongation', 'Newly formed cells begin to elongate; vacuoles form', 'Increased size, vacuolation, active cytoplasmic process'],
        ['Maturation (zone of differentiation)', 'Cells specialize into different tissues', 'Differentiation, root hair formation, vascularization']
      ]
    },
    {
      type: 'chips',
      id: 'cap-jobs',
      title: 'Root cap: jobs and mucilage benefits',
      groups: [
        { label: 'Root cap functions (slide 18)', filled: true, chips: [{ html: 'Physical protection' }, { html: 'Gravitropism', note: 'columella and statoliths' }, { html: 'Mucilage secretion', note: 'made by the Golgi apparatus' }] },
        { label: 'Benefits of mucilage (slide 19)', chips: [{ html: 'Lubrication' }, { html: 'Soil interaction' }, { html: 'Nutrient and water absorption' }, { html: 'Protection against pathogens' }, { html: 'Rhizosphere interactions' }] }
      ]
    },
    {
      type: 'hook',
      items: ['Tip to base: <b>C</b>ap, <b>D</b>ivide, <b>E</b>longate, <b>M</b>ature: “<b>C</b>an <b>D</b>ogs <b>E</b>at <b>M</b>angoes?”']
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'The <b>columella</b> is the cap’s outermost layer; its <b>statoliths</b> sense gravity.', page: 17 },
        { html: 'Root hairs come from specialized epidermal cells called <b>trichoblasts</b>, and they form in the <b>maturation</b> region.', page: [23, 24] },
        { html: 'Worn cap cells are replaced <b>from within</b>.', page: 17 }
      ]
    }
  ],
  full: [
    {
      id: 'cap-structure',
      title: 'Root cap structure',
      page: 17,
      groups: [
        ['Structure', [
          'The outermost layer, known as the columella, consists of specialized cells, statoliths, that sense gravity and help direct the root’s growth.',
          'As root cap cells age and wear away from contact with soil particles, new cells replace them from within.',
          'The slide’s figure labels, from the base: root hair, region of maturation, region of elongation, region of meristematic activity, root cap.'
        ]]
      ]
    },
    {
      id: 'cap-function',
      title: 'Root cap functions and mucilage',
      page: [18, 19],
      groups: [
        ['Functions', [
          ['Physical protection: the root pushes through abrasive, damaging soil; the cap absorbs this damage and protects the delicate meristem.', 18],
          ['Gravitropism (sensing gravity), through the columella and statoliths.', 18],
          ['Mucilage secretion: a gel-like complex carbohydrate produced by the Golgi apparatus.', 18]
        ]],
        ['Benefits of mucilage', [['Lubrication, soil interaction, nutrient and water absorption, protection against pathogens and rhizosphere interactions.', 19]]]
      ]
    },
    {
      id: 'regions',
      title: 'Regions of the root',
      page: [21, 23],
      groups: [
        ['Region of cell division (meristematic zone)', [
          ['Just behind the root cap, where the apical meristem generates new cells.', 21],
          ['The apical meristem is made of small, densely packed cells constantly dividing by mitosis.', 21],
          ['Cell characteristics: small (printed “small vs nucleus”), dense cytoplasm from high metabolic activity, thin walls that allow rapid mitosis.', 21]
        ]],
        ['Region of elongation', [
          ['Newly formed cells begin to elongate (cell growth and extension).', 22],
          ['Function: cell elongation and vacuole formation.', 22],
          ['Cell characteristics: increased size, vacuolation, active cytoplasmic process.', 22]
        ]],
        ['Region of maturation', [
          ['The zone of differentiation, where cells specialize into different tissues.', 23],
          ['Cell characteristics: differentiation, root hair formation, vascularization.', 23]
        ]]
      ]
    },
    {
      id: 'root-hairs',
      title: 'Root hairs',
      page: 24,
      groups: [
        ['What they are', ['Tiny, hair-like extensions of root epidermal cells with a crucial role in absorbing water and nutrients.', 'They are extensions of specialized epidermal cells called trichoblasts.']],
        ['Role in absorption', ['Increased surface area, osmosis and capillary action, active transport, and ion exchange.']]
      ]
    }
  ],
  summary: [
    'Root cap: columella (outermost) holds statoliths that sense gravity; worn cells are replaced from within.',
    'Cap functions: protection of the meristem, gravitropism, mucilage (Golgi-made gel) for lubrication, soil contact, absorption, pathogen defense, rhizosphere.',
    'Regions: cell division (behind the cap, mitosis), elongation (cells lengthen, vacuoles form), maturation (differentiation, root hairs, vascularization).',
    'Root hairs: extensions of trichoblasts; absorb by surface area, osmosis and capillary action, active transport, ion exchange.'
  ],
  rapid: [
    ['Outermost layer of the root cap', 'columella', 17],
    ['Cap cells that sense gravity', 'statoliths', 17],
    ['Organelle that makes mucilage', 'Golgi apparatus', 18],
    ['Region just behind the root cap', 'region of cell division (meristematic zone)', 21],
    ['Region where vacuoles form', 'region of elongation', 22],
    ['Other name of the region of maturation', 'zone of differentiation', 23],
    ['Epidermal cells that form root hairs', 'trichoblasts', 24]
  ],
  questions: [
    ['bot1-tip-columella', 'r', 17, 'What is the outermost layer of the root cap called?', ['Columella', 'The slide names it the columella (slide 17).'], ['Pericycle', 'The pericycle is in the stele (slide 39).'], ['Endodermis', 'The endodermis is the innermost cortex layer (slide 36).'], ['Protoderm', 'Protoderm is a primary meristem (slide 28).']],
    ['bot1-tip-statoliths', 'r', 17, 'Which cells sense gravity and help direct root growth?', ['Statoliths', 'Statoliths in the columella sense gravity (slide 17).'], ['Trichoblasts', 'Trichoblasts form root hairs (slide 24).'], ['Amyloplasts', 'Amyloplasts are the cortex’s energy reserve (slide 34).'], ['Companion cells', 'Companion cells belong to phloem (Stems slide 50).']],
    ['bot1-tip-replace', 'u', 17, 'What happens to root cap cells that wear away?', ['New cells replace them from within', 'This is on the cap structure slide (slide 17).'], ['The cap stops growing', 'Cap cells are replaced from within (slide 17).'], ['Root hairs take their place', 'Cap cells are replaced from within (slide 17).'], ['They turn into xylem', 'Cap cells are replaced from within (slide 17).']],
    ['bot1-tip-mucilage', 'r', 18, 'What is mucilage?', ['A gel-like complex carbohydrate made by the Golgi apparatus', 'This is the slide’s description (slide 18).'], ['A waxy band of suberin', 'That is the Casparian strip (slide 38).'], ['A starch store in amyloplasts', 'Amyloplasts are the cortex energy reserve (slide 34).'], ['A gravity-sensing cell', 'Statoliths sense gravity (slide 17).']],
    ['bot1-tip-mucilage-benefit', 'r', 19, 'Which is a benefit of root mucilage?', ['Protection against pathogens', 'It is one of five listed benefits (slide 19).'], ['Photosynthesis', 'Not a listed benefit (slide 19).'], ['Lateral root formation', 'The pericycle forms lateral roots (slide 39).'], ['Secondary growth', 'Not a listed benefit (slide 19).']],
    ['bot1-tip-division', 'r', 21, 'Which region lies just behind the root cap?', ['Region of cell division', 'New cells form there by the apical meristem (slide 21).'], ['Region of elongation', 'Elongation follows cell division (slide 22).'], ['Region of maturation', 'Maturation is farthest from the cap (slide 23).'], ['Root hair zone', 'Root hairs form in maturation (slide 23).']],
    ['bot1-tip-thinwall', 'u', 21, 'Why do cells in the region of cell division have thin walls?', ['To allow rapid mitosis', 'This is the slide’s reason (slide 21).'], ['To store starch', 'The slide links thin walls to mitosis (slide 21).'], ['To block the apoplast', 'That is the Casparian strip (slide 38).'], ['To sense gravity', 'Statoliths sense gravity (slide 17).']],
    ['bot1-tip-elong', 'r', 22, 'Which region is marked by cell elongation and vacuole formation?', ['Region of elongation', 'This is its listed function (slide 22).'], ['Region of cell division', 'Cell division is marked by mitosis (slide 21).'], ['Region of maturation', 'Maturation is marked by differentiation (slide 23).'], ['Root cap', 'The cap protects and senses gravity (slide 18).']],
    ['bot1-tip-maturation', 'r', 23, 'Which region forms root hairs?', ['Region of maturation', 'Root hair formation is a maturation trait (slide 23).'], ['Region of elongation', 'Elongation is marked by vacuolation (slide 22).'], ['Region of cell division', 'Cell division is marked by mitosis (slide 21).'], ['Columella', 'The columella senses gravity (slide 17).']],
    ['bot1-tip-trichoblast', 'r', 24, 'Root hairs are extensions of which cells?', ['Trichoblasts', 'Root hairs extend from trichoblasts (slide 24).'], ['Statoliths', 'Statoliths sense gravity (slide 17).'], ['Pericycle cells', 'The pericycle forms lateral roots (slide 39).'], ['Parenchyma of the cortex', 'Root hairs come from epidermal trichoblasts (slide 24).']],
    ['bot1-h-columella', 'u', 17, 'Why does a root keep growing downward even when the pot is turned on its side?', ['Statoliths in the columella of the root cap sense gravity and direct growth', 'Gravitropism through the columella and statoliths (slides 17–18).'], ['Root hairs pull the root toward water', 'Root hairs absorb water and nutrients (slide 24).'], ['Mucilage pushes the root down', 'Mucilage lubricates the soil contact (slides 18–19).'], ['Cells of the maturation region divide fastest at the bottom', 'Division happens in the meristematic zone behind the cap (slide 21).']],
    ['bot1-h-region', 'ap', 23, 'A section of root tip shows cells specializing into tissues, with root hairs forming. It was taken from the:', ['Region of maturation', 'Differentiation, root hair formation, vascularization (slide 23).'], ['Region of cell division', 'That region has small, dense, dividing cells (slide 21).'], ['Region of elongation', 'That region shows enlargement and vacuoles (slide 22).'], ['Root cap', 'The cap protects the meristem and senses gravity (slides 17–18).']],
    ['bot1-h-zones', 'an', 21, 'Sample A has small cells with dense cytoplasm and thin walls; sample B has larger cells with vacuoles forming. Which conclusion is correct?', ['A is from the region of cell division; B is from the region of elongation', 'Division: small, dense, thin-walled; elongation: increased size, vacuolation (slides 21–22).'], ['A is from the region of elongation; B is from the region of cell division', 'The traits are reversed (slides 21–22).'], ['A is from the root cap; B is from the region of maturation', 'Maturation shows differentiation and root hairs (slide 23).'], ['Both are from the region of maturation', 'Maturation is marked by differentiation (slide 23).']],
    ['bot1-h-order', 'sy', 17, 'Which sequence lists the root tip from its very end back toward the base?', ['Root cap, region of cell division, region of elongation, region of maturation with root hairs', 'The figure labels, read from the tip (slides 17, 21–23).'], ['Region of maturation, region of elongation, region of cell division, root cap', 'That order runs from the base to the tip (slide 17).'], ['Root cap, region of elongation, region of cell division, region of maturation', 'Division lies just behind the cap (slide 21).'], ['Region of cell division, root cap, region of maturation, region of elongation', 'The cap is at the very tip (slide 17).']]
  ]
};
