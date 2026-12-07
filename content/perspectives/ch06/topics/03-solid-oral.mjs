/* 6.3 Solid dosage forms (oral). Source: Activity 3 study guide (group activity, condensed from Ansel), page 2 (group one) and page 5 (rapid recall). */
import { PICON as ICON } from '../../../../lib/figures-persp.mjs';

export default {
  slug: 'solid-oral',
  number: '6.3',
  title: 'Solid dosage forms (oral)',
  pages: 'guide:2',
  intro: { html: 'Dry forms taken by mouth: the <b>most common</b> and <b>most stable</b> group. Powders and granules, capsules, tablets and modified-release solid oral forms.', page: 'guide:2' },
  quick: [
    {
      type: 'table',
      id: 'forms',
      title: 'Definitions and examples',
      page: 'guide:2',
      columns: [{ label: 'Dosage form' }, { label: 'Definition', recall: true }, { label: 'Commercial examples' }],
      rows: [
        ['Powders', 'Intimate mixtures of dry, finely divided drugs and/or chemicals for internal or external use', 'Oresol / Hydrite (ORS), Smecta, Metamucil, Gold Bond (dusting)'],
        ['Granules', 'Agglomerates of smaller powder particles, irregular in shape, usually <b>4–12 mesh</b>. Effervescent granules release CO₂ in water', 'Fluimucil granules (acetylcysteine), Eno fruit salt (effervescent)'],
        ['Capsules', 'Solid forms with the drug enclosed in a hard or soft soluble shell, usually of <b>gelatin</b>. Hard = 2 pieces (body + cap), sizes 000 (largest) to 5; soft = 1 piece, holds liquids', 'Hard: Amoxil (amoxicillin), Imodium. Soft: Myra-E, Advil Liqui-Gels'],
        ['Tablets', 'Solid forms containing drug with or without diluents, made by <b>compression or molding</b>. Types: compressed, film-, sugar- or enteric-coated, chewable, effervescent, buccal, sublingual, lozenge/troche, ODT', 'Biogesic (paracetamol), Berocca (effervescent), Strepsils (lozenge), Nitrostat (sublingual)'],
        ['Modified-release solid oral forms', 'Forms whose <b>time course and/or location</b> of drug release is designed for goals a conventional form cannot meet. Extended (SR, CR, ER, XL, XR, LA, Retard); delayed (enteric-coated)', 'Adalat GITS / Procardia XL (nifedipine), Glucophage XR, Voltaren SR, Ecotrin (enteric-coated aspirin)']
      ]
    },
    {
      type: 'figureGrid',
      id: 'icons',
      title: 'The four entries',
      page: 'guide:2',
      cols: 4,
      items: [
        { svg: ICON.powder, label: 'Powders and granules', value: 'Dry mixture; granules 4–12 mesh' },
        { svg: ICON.capsule, label: 'Capsules', value: 'Gelatin shell, hard or soft' },
        { svg: ICON.tablet, label: 'Tablets', value: 'Compression or molding' },
        { svg: ICON.chart, label: 'Modified-release', value: 'Extended or delayed' }
      ],
      caption: 'Simplified icons.'
    },
    {
      type: 'hook',
      items: ['Capsule sizes: “<b>triple zero is the hero</b>”. 000 = biggest, 5 = smallest: the bigger the number, the smaller the capsule.']
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: '<b>Delayed-release ≠ extended-release.</b> Enteric-coated tablets delay release until the intestine; they do not stretch it out over time.', page: 'guide:2' }
      ]
    }
  ],
  full: [
    {
      id: 'notes',
      title: 'Group one notes',
      page: 'guide:2',
      groups: [
        ['Powders and granules', [['Powders: intimate mixtures of dry, finely divided drugs and/or chemicals, internal or external. Granules: irregular agglomerates of powder, usually 4–12 mesh; effervescent granules release CO₂ in water.', 'guide:2']]],
        ['Capsules', [['Drug in a hard or soft soluble shell, usually gelatin. Hard: two pieces (body + cap), sizes 000 to 5. Soft: one piece, holds liquids.', 'guide:2']]],
        ['Tablets', [['Drug with or without diluents, by compression or molding. Compressed, film-, sugar- and enteric-coated, chewable, effervescent, buccal, sublingual, lozenge/troche, ODT.', 'guide:2']]],
        ['Modified release', [['Release time course and/or location designed on purpose. Extended: SR, CR, ER, XL, XR, LA, Retard. Delayed: enteric-coated.', 'guide:2']]]
      ]
    }
  ],
  summary: [
    'Powders = dry, finely divided mixtures; granules = powder agglomerates, 4–12 mesh.',
    'Capsules = drug in a gelatin shell; hard (2 pieces, 000 to 5) or soft (1 piece, liquids).',
    'Tablets = compression or molding. Modified release = extended (SR, XR…) or delayed (enteric-coated).'
  ],
  rapid: [
    ['Intimate mixture of dry, finely divided drugs', 'Powders', 'guide:5'],
    ['Agglomerates of powder, 4–12 mesh', 'Granules', 'guide:5'],
    ['Drug enclosed in a gelatin shell', 'Capsules', 'guide:5'],
    ['Made by compression or molding', 'Tablets', 'guide:5'],
    ['Release time or location designed on purpose', 'Modified-release forms', 'guide:5'],
    ['Largest capsule size', '000', 'guide:5'],
    ['Oresol / Hydrite', 'Powder', 'guide:5'],
    ['Eno fruit salt', 'Effervescent granules', 'guide:5'],
    ['Myra-E', 'Soft gelatin capsule', 'guide:5'],
    ['Strepsils', 'Lozenge (tablet)', 'guide:5'],
    ['Glucophage XR', 'Extended-release tablet', 'guide:5']
  ],
  questions: [
    ['per6-so-powder', 'r', 'guide:2', 'Intimate mixtures of dry, finely divided drugs and/or chemicals for internal or external use are:', ['Powders', 'Defined in group one (Activity 3 guide p. 2).'], ['Granules', 'Granules are agglomerates of powder particles (Activity 3 guide p. 2).'], ['Tablets', 'Tablets are made by compression or molding (Activity 3 guide p. 2).'], ['Gels', 'Gels are semisolids (Activity 3 guide p. 3).']],
    ['per6-so-gran', 'r', 'guide:2', 'Granules are usually of what particle size?', ['4–12 mesh', 'Stated in group one (Activity 3 guide p. 2).'], ['000 to 5', 'Those are capsule sizes (Activity 3 guide p. 2).'], ['Below 1 nm', 'That is molecular dispersion size (Activity 3 guide p. 3).'], ['1 nm to 0.5 µm', 'That is colloidal size (Activity 3 guide p. 3).']],
    ['per6-so-capsize', 'r', 'guide:2', 'Which hard capsule size is the largest?', ['000', 'Sizes run from 000 (largest) to 5 (Activity 3 guide p. 2).'], ['5', '5 is the smallest (Activity 3 guide p. 2).'], ['0', '000 is larger than 0 (Activity 3 guide p. 2).'], ['1', '000 is the largest (Activity 3 guide p. 2).']],
    ['per6-so-soft', 'r', 'guide:2', 'A one-piece capsule shell that can hold liquids describes a:', ['Soft capsule', 'Stated in group one (Activity 3 guide p. 2).'], ['Hard capsule', 'Hard capsules have two pieces, body and cap (Activity 3 guide p. 2).'], ['Lozenge', 'A lozenge is a tablet type (Activity 3 guide p. 2).'], ['Granule', 'Granules are powder agglomerates (Activity 3 guide p. 2).']],
    ['per6-so-tab', 'r', 'guide:2', 'Solid dosage forms containing drug with or without diluents, made by compression or molding, are:', ['Tablets', 'Defined in group one (Activity 3 guide p. 2).'], ['Capsules', 'Capsules enclose the drug in a shell (Activity 3 guide p. 2).'], ['Suppositories', 'Suppositories are inserted into body orifices (Activity 3 guide p. 2).'], ['Sticks', 'Sticks are rod-shaped topical forms (Activity 3 guide p. 2).']],
    ['per6-so-enteric', 'r', 'guide:2', 'An enteric-coated tablet such as Ecotrin is an example of:', ['Delayed release', 'Enteric coating delays release until the intestine (Activity 3 guide p. 2).'], ['Extended release', 'Enteric coating does not stretch release over time (Activity 3 guide p. 2).'], ['An effervescent tablet', 'Berocca is the effervescent example (Activity 3 guide p. 2).'], ['A sublingual tablet', 'Nitrostat is the sublingual example (Activity 3 guide p. 2).']],
    ['per6-so-mr', 'r', 'guide:2', 'Forms whose time course and/or location of drug release is designed for goals a conventional form cannot meet are:', ['Modified-release solid oral forms', 'Defined in group one (Activity 3 guide p. 2).'], ['Effervescent granules', 'Effervescent granules release CO₂ in water (Activity 3 guide p. 2).'], ['Soft capsules', 'Soft capsules are one-piece shells (Activity 3 guide p. 2).'], ['Powders', 'Powders are dry, finely divided mixtures (Activity 3 guide p. 2).']],
    ['per6-so-strep', 'r', 'guide:5', 'Strepsils is an example of which dosage form?', ['Lozenge (tablet)', 'Listed in the product recall (Activity 3 guide p. 5).'], ['Soft gelatin capsule', 'Myra-E is the soft capsule example (Activity 3 guide p. 5).'], ['Effervescent granules', 'Eno fruit salt is the example (Activity 3 guide p. 5).'], ['Powder', 'Oresol / Hydrite is the powder example (Activity 3 guide p. 5).']]
  ]
};
