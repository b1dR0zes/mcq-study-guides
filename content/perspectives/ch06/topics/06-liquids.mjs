/* 6.6 Liquid dosage forms. Source: Activity 3 study guide (group activity, condensed from Ansel), page 3 (group four) and page 5 (rapid recall). */
import { PICON as ICON } from '../../../../lib/figures-persp.mjs';

export default {
  slug: 'liquids',
  number: '6.6',
  title: 'Liquid dosage forms',
  pages: 'guide:3',
  intro: { html: 'Liquids are split by whether the drug is <b>dissolved</b> (solution) or merely <b>spread out</b> (dispersed system).', page: 'guide:3' },
  quick: [
    {
      type: 'table',
      id: 'forms',
      title: 'Definitions and examples',
      page: 'guide:3',
      columns: [{ label: 'Dosage form' }, { label: 'Definition', recall: true }, { label: 'Commercial examples' }],
      rows: [
        ['Solutions', 'Liquids with one or more substances <b>dissolved</b> in a solvent or mixture of miscible solvents; clear, <b>one phase</b>', 'Tempra / Calpol syrup (paracetamol), Ascof Lagundi syrup, Betadine solution, Listerine, tincture of iodine'],
        ['Dispersed systems', 'One substance (<b>dispersed phase</b>) distributed throughout another (<b>dispersion medium</b>) without dissolving', 'Augmentin suspension, Phillips’ Milk of Magnesia, Kremil-S suspension, Calamine lotion, Scott’s Emulsion']
      ]
    },
    {
      type: 'table',
      id: 'types',
      title: 'Types of each',
      page: 'guide:3',
      columns: [{ label: 'Type' }, { label: 'What it is', recall: true }],
      rows: [
        ['Syrup (solution)', 'Concentrated sugar solution (sucrose ≈ 85%)'],
        ['Elixir (solution)', 'Clear, sweet hydroalcoholic solution'],
        ['Tincture (solution)', 'Alcoholic extract of a plant or chemical'],
        ['Spirit (solution)', 'Alcoholic solution of a volatile substance'],
        ['Aromatic water (solution)', 'Listed as a solution type'],
        ['Suspension (dispersed)', 'Insoluble solids in a liquid (shake well)'],
        ['Emulsion (dispersed)', 'Two immiscible liquids + emulsifier (o/w or w/o)'],
        ['Magma / milk (dispersed)', 'Thick suspension'],
        ['Lotion (dispersed)', 'Listed as a dispersed system']
      ]
    },
    {
      type: 'numbers',
      id: 'sizes',
      items: [
        { n: '< 1 nm', label: 'molecular dispersion', page: 'guide:3' },
        { n: '1 nm–0.5 µm', label: 'colloidal dispersion', page: 'guide:3' },
        { n: '> 0.5 µm', label: 'coarse dispersion', page: 'guide:3' },
        { n: '≈ 85%', label: 'sucrose in syrup', page: 'guide:3' }
      ]
    },
    {
      type: 'figureGrid',
      id: 'icons',
      title: 'Clear or cloudy',
      page: 'guide:3',
      cols: 2,
      items: [
        { svg: ICON.bottle, label: 'Solution', value: 'Clear: drug dissolved, one phase' },
        { svg: ICON.drop, label: 'Dispersed system', value: 'Cloudy: drug spread out; “Shake well”' }
      ],
      caption: 'Simplified icons.'
    },
    {
      type: 'hook',
      items: ['“<b>Clear = dissolved, Cloudy = dispersed</b>”. A solution is see-through; suspensions and emulsions need “Shake well”.']
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: '<b>Syrup</b> = sugar. <b>Elixir</b> = sugar + alcohol. <b>Tincture</b> = alcohol extract.', page: 'guide:3' }
      ]
    }
  ],
  full: [
    {
      id: 'notes',
      title: 'Group four notes',
      page: 'guide:3',
      groups: [
        ['Solutions', [['Substances dissolved in a solvent or miscible solvents; clear, one phase. Syrup (sucrose ≈ 85%), elixir (sweet hydroalcoholic), tincture (alcoholic extract), spirit (alcoholic solution of a volatile substance), aromatic water.', 'guide:3']]],
        ['Dispersed systems', [['Dispersed phase distributed through a dispersion medium without dissolving. Suspension, emulsion (o/w or w/o, with emulsifier), magma/milk, lotion.', 'guide:3']]],
        ['Particle size', [['Molecular < 1 nm; colloidal 1 nm–0.5 µm; coarse > 0.5 µm.', 'guide:3']]]
      ]
    }
  ],
  summary: [
    'Solution = drug dissolved, clear, one phase. Dispersed system = dispersed phase in a dispersion medium, not dissolved.',
    'Syrup ≈ 85% sucrose; elixir = sweet hydroalcoholic; tincture = alcoholic extract; spirit = alcoholic solution of a volatile substance.',
    'Suspension = insoluble solids; emulsion = two immiscible liquids + emulsifier; magma = thick suspension.'
  ],
  rapid: [
    ['Drug dissolved, one clear phase', 'Solutions', 'guide:5'],
    ['Dispersed phase in a dispersion medium', 'Dispersed systems', 'guide:5'],
    ['Sucrose in syrup', '≈ 85%', 'guide:5'],
    ['Milk of Magnesia', 'Magma (dispersed system)', 'guide:5'],
    ['Scott’s Emulsion', 'Emulsion (dispersed system)', 'guide:5'],
    ['Colloidal particle size', '1 nm to 0.5 µm', 'guide:3']
  ],
  questions: [
    ['per6-lq-sol', 'r', 'guide:3', 'Liquids with one or more substances dissolved in a solvent or mixture of miscible solvents, forming one clear phase, are:', ['Solutions', 'Defined in group four (Activity 3 guide p. 3).'], ['Suspensions', 'Suspensions hold insoluble solids (Activity 3 guide p. 3).'], ['Emulsions', 'Emulsions are two immiscible liquids (Activity 3 guide p. 3).'], ['Magmas', 'Magmas are thick suspensions (Activity 3 guide p. 3).']],
    ['per6-lq-syrup', 'r', 'guide:3', 'Syrup contains about how much sucrose?', ['85%', 'Stated in group four (Activity 3 guide p. 3).'], ['50%', 'The guide gives ≈ 85% (Activity 3 guide p. 3).'], ['25%', 'The guide gives ≈ 85% (Activity 3 guide p. 3).'], ['100%', 'The guide gives ≈ 85% (Activity 3 guide p. 3).']],
    ['per6-lq-elixir', 'r', 'guide:3', 'A clear, sweet hydroalcoholic solution is a(n):', ['Elixir', 'Stated in group four (Activity 3 guide p. 3).'], ['Syrup', 'Syrup is a concentrated sugar solution (Activity 3 guide p. 3).'], ['Tincture', 'A tincture is an alcoholic extract (Activity 3 guide p. 3).'], ['Spirit', 'A spirit is an alcoholic solution of a volatile substance (Activity 3 guide p. 3).']],
    ['per6-lq-tinct', 'r', 'guide:3', 'An alcoholic extract of a plant or chemical is a:', ['Tincture', 'Stated in group four (Activity 3 guide p. 3).'], ['Spirit', 'A spirit dissolves a volatile substance (Activity 3 guide p. 3).'], ['Elixir', 'An elixir is sweet and hydroalcoholic (Activity 3 guide p. 3).'], ['Lotion', 'A lotion is a dispersed system (Activity 3 guide p. 3).']],
    ['per6-lq-spirit', 'r', 'guide:3', 'An alcoholic solution of a volatile substance is a:', ['Spirit', 'Stated in group four (Activity 3 guide p. 3).'], ['Tincture', 'A tincture is an alcoholic extract of a plant or chemical (Activity 3 guide p. 3).'], ['Syrup', 'Syrup is a sugar solution (Activity 3 guide p. 3).'], ['Emulsion', 'An emulsion is a dispersed system (Activity 3 guide p. 3).']],
    ['per6-lq-disp', 'r', 'guide:3', 'One substance distributed throughout another without dissolving describes a:', ['Dispersed system', 'Defined in group four (Activity 3 guide p. 3).'], ['Solution', 'In a solution the substance dissolves (Activity 3 guide p. 3).'], ['Tincture', 'A tincture is a solution type (Activity 3 guide p. 3).'], ['Elixir', 'An elixir is a solution type (Activity 3 guide p. 3).']],
    ['per6-lq-emul', 'r', 'guide:3', 'Two immiscible liquids held together by an emulsifier form a(n):', ['Emulsion', 'Stated in group four (Activity 3 guide p. 3).'], ['Suspension', 'A suspension holds insoluble solids (Activity 3 guide p. 3).'], ['Elixir', 'An elixir is a hydroalcoholic solution (Activity 3 guide p. 3).'], ['Spirit', 'A spirit is an alcoholic solution (Activity 3 guide p. 3).']],
    ['per6-lq-colloid', 'r', 'guide:3', 'Colloidal dispersions have particles of what size?', ['1 nm to 0.5 µm', 'Stated in the watch-out box (Activity 3 guide p. 3).'], ['Less than 1 nm', 'That is molecular (Activity 3 guide p. 3).'], ['More than 0.5 µm', 'That is coarse (Activity 3 guide p. 3).'], ['4–12 mesh', 'That is granule size (Activity 3 guide p. 2).']],
    ['per6-lq-mom', 'r', 'guide:5', 'Milk of Magnesia is classified as a:', ['Magma (dispersed system)', 'Listed in the product recall (Activity 3 guide p. 5).'], ['Solution', 'It is a thick suspension, not dissolved (Activity 3 guide p. 3).'], ['Elixir', 'Elixirs are clear solutions (Activity 3 guide p. 3).'], ['Emulsion', 'Scott’s Emulsion is the emulsion example (Activity 3 guide p. 5).']]
  ]
};
