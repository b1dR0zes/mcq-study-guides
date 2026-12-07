/* 6.4 Solid dosage forms (non-oral). Source: Activity 3 study guide (group activity, condensed from Ansel), page 2 (group two) and page 5 (rapid recall). */
import { PICON as ICON } from '../../../../lib/figures-persp.mjs';

export default {
  slug: 'solid-non-oral',
  number: '6.4',
  title: 'Solid dosage forms (non-oral)',
  pages: 'guide:2',
  intro: { html: 'Solids placed into a <b>body cavity</b> or onto the <b>skin</b>, not swallowed: suppositories, inserts and sticks.', page: 'guide:2' },
  quick: [
    {
      type: 'table',
      id: 'forms',
      title: 'Definitions and examples',
      page: 'guide:2',
      columns: [{ label: 'Dosage form' }, { label: 'Definition', recall: true }, { label: 'Commercial examples' }],
      rows: [
        ['Suppositories', 'Solid forms inserted into body orifices (rectum, vagina, urethra) where they <b>melt, soften or dissolve</b> for local or systemic effect. Bases: cocoa butter (theobroma oil), PEG, glycerinated gelatin', 'Dulcolax (bisacodyl), Voltaren suppository, Proctosedyl'],
        ['Inserts', 'Solid forms placed into a natural body cavity (vagina, eye, uterus) that release drug there, often a compressed tablet or device. Vaginal tablets/inserts, ocular inserts, vaginal rings, IUDs', 'Canesten vaginal tablet (clotrimazole), Cervidil, NuvaRing, Lacrisert, Mirena'],
        ['Sticks', '<b>Rod- or pencil-shaped</b> solid forms for topical application to the skin or lips', 'ChapStick, Blistex lip balm, styptic pencil (alum), silver nitrate applicators']
      ]
    },
    {
      type: 'figureGrid',
      id: 'supp-types',
      title: 'Suppository types',
      page: 'guide:2',
      cols: 3,
      items: [
        { svg: ICON.supp, label: 'Rectal', value: 'Adult ≈ 2 g, bullet-shaped' },
        { svg: ICON.supp, label: 'Vaginal', value: '≈ 5 g, globular or oviform' },
        { svg: ICON.stick, label: 'Urethral', value: 'Pencil-shaped' }
      ],
      caption: 'Simplified icons.'
    },
    {
      type: 'hook',
      items: ['Suppository shapes: “<b>Bullet, Egg, Pencil</b>” = rectal, vaginal (oviform), urethral.']
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'A <b>suppository</b> melts or dissolves in the cavity. An <b>insert</b> is a tablet or device that stays and releases drug.', page: 'guide:2' },
        { html: 'Cocoa butter <b>melts</b> at body temperature; PEG <b>dissolves</b> in body fluids.', page: 'guide:2' }
      ]
    }
  ],
  full: [
    {
      id: 'notes',
      title: 'Group two notes',
      page: 'guide:2',
      groups: [
        ['Suppositories', [['Inserted into rectum, vagina or urethra; melt, soften or dissolve; local or systemic effect. Bases: cocoa butter (theobroma oil), PEG, glycerinated gelatin. Rectal adult ≈ 2 g, bullet; vaginal ≈ 5 g, globular/oviform; urethral, pencil-shaped.', 'guide:2']]],
        ['Inserts', [['Placed into a natural cavity (vagina, eye, uterus) and release drug there; often a compressed tablet or device: vaginal tablets, ocular inserts, vaginal rings, IUDs.', 'guide:2']]],
        ['Sticks', [['Rod- or pencil-shaped, for the skin or lips: lip balms, styptic pencil (alum), silver nitrate applicators.', 'guide:2']]]
      ]
    }
  ],
  summary: [
    'Suppositories melt, soften or dissolve in rectum, vagina or urethra. Bases: cocoa butter, PEG, glycerinated gelatin.',
    'Rectal ≈ 2 g bullet; vaginal ≈ 5 g oviform; urethral pencil-shaped.',
    'Inserts = tablet or device that stays in the cavity. Sticks = rod-shaped, topical.'
  ],
  rapid: [
    ['Melts or dissolves in rectum, vagina, urethra', 'Suppositories', 'guide:5'],
    ['Tablet or device placed in a body cavity', 'Inserts', 'guide:5'],
    ['Rod-shaped, for topical use', 'Sticks', 'guide:5'],
    ['Weight of a rectal / vaginal suppository', '≈ 2 g / ≈ 5 g', 'guide:5'],
    ['Dulcolax suppository', 'Rectal suppository', 'guide:5'],
    ['Canesten vaginal tablet', 'Vaginal insert', 'guide:5'],
    ['ChapStick', 'Stick', 'guide:5']
  ],
  questions: [
    ['per6-sn-supp', 'r', 'guide:2', 'Solid forms inserted into the rectum, vagina or urethra, where they melt, soften or dissolve, are:', ['Suppositories', 'Defined in group two (Activity 3 guide p. 2).'], ['Inserts', 'Inserts stay and release drug; they do not melt (Activity 3 guide p. 2).'], ['Sticks', 'Sticks are for the skin or lips (Activity 3 guide p. 2).'], ['Ointments', 'Ointments are greasy semisolids (Activity 3 guide p. 3).']],
    ['per6-sn-rectal', 'r', 'guide:2', 'An adult rectal suppository weighs about:', ['2 g', 'Rectal adult ≈ 2 g (Activity 3 guide p. 2).'], ['5 g', '≈ 5 g is the vaginal suppository (Activity 3 guide p. 2).'], ['10 g', 'The guide gives ≈ 2 g (Activity 3 guide p. 2).'], ['0.5 g', 'The guide gives ≈ 2 g (Activity 3 guide p. 2).']],
    ['per6-sn-shape', 'r', 'guide:2', 'A vaginal suppository is usually:', ['Globular or oviform', 'Stated in group two (Activity 3 guide p. 2).'], ['Bullet-shaped', 'Bullet is rectal (Activity 3 guide p. 2).'], ['Pencil-shaped', 'Pencil is urethral (Activity 3 guide p. 2).'], ['Disc-shaped', 'The guide gives globular or oviform (Activity 3 guide p. 2).']],
    ['per6-sn-base', 'r', 'guide:2', 'Which suppository base melts at body temperature?', ['Cocoa butter (theobroma oil)', 'Stated in the watch-out box (Activity 3 guide p. 2).'], ['PEG', 'PEG dissolves in body fluids (Activity 3 guide p. 2).'], ['Carbomer', 'Carbomer is a gelling agent (Activity 3 guide p. 3).'], ['Petrolatum', 'Petrolatum is a hydrocarbon ointment base (Activity 3 guide p. 3).']],
    ['per6-sn-insert', 'r', 'guide:2', 'NuvaRing and Mirena are examples of:', ['Inserts', 'Listed under inserts (Activity 3 guide p. 2).'], ['Suppositories', 'Dulcolax and Proctosedyl are suppositories (Activity 3 guide p. 2).'], ['Sticks', 'ChapStick and Blistex are sticks (Activity 3 guide p. 2).'], ['Transdermal systems', 'Nicotinell and Duragesic are TDDS (Activity 3 guide p. 3).']],
    ['per6-sn-stick', 'r', 'guide:2', 'A styptic pencil (alum) is which dosage form?', ['Stick', 'Listed under sticks (Activity 3 guide p. 2).'], ['Insert', 'Inserts go into a body cavity (Activity 3 guide p. 2).'], ['Suppository', 'Suppositories go into body orifices (Activity 3 guide p. 2).'], ['Gel', 'Gels are jelly-like semisolids (Activity 3 guide p. 3).']]
  ]
};
