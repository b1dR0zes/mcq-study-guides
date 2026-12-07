/* 6.2 Groups of dosage forms. Source: Activity 3 template, page 1 (six groups and the forms under each; definitions left blank for students). */
import { PICON as ICON } from '../../../../lib/figures-persp.mjs';

export default {
  slug: 'dosage-groups',
  number: '6.2',
  title: 'Groups of dosage forms',
  pages: [1, 1],
  intro: { html: 'The Activity 3 template sorts dosage forms and delivery systems into <b>six groups</b>. Students define each form and give commercial examples, using <b>Ansel’s</b> book as the main reference. The template itself gives no definitions.', page: 1 },
  quick: [
    {
      type: 'figureGrid',
      id: 'groups',
      title: 'The six groups',
      page: 1,
      cols: 3,
      items: [
        { svg: ICON.tablet, label: 'Solid, oral', value: 'Powders and granules; capsules; tablets; solid oral modified-release forms' },
        { svg: ICON.supp, label: 'Solid, non-oral', value: 'Suppositories; inserts; sticks' },
        { svg: ICON.patch, label: 'Semisolid and transdermal', value: 'Ointments; creams; gels; transdermal drug delivery systems' },
        { svg: ICON.bottle, label: 'Liquid', value: 'Solutions; dispersed systems' },
        { svg: ICON.vial, label: 'Sterile', value: 'Parenterals; biologics; special solutions and suspensions' },
        { svg: ICON.atom, label: 'Novel and advanced', value: 'Radiopharmaceuticals; products of biotechnology; novel dosage forms and delivery technologies' }
      ],
      caption: 'Simplified icons.'
    },
    {
      type: 'table',
      id: 'sort',
      title: 'Which group?',
      page: 1,
      columns: [{ label: 'Dosage form' }, { label: 'Group on the template', recall: true }],
      rows: [
        ['Powders and granules', 'Solid, oral'],
        ['Sticks', 'Solid, non-oral'],
        ['Inserts', 'Solid, non-oral'],
        ['Gels', 'Semisolid and transdermal'],
        ['Transdermal drug delivery system', 'Semisolid and transdermal'],
        ['Dispersed systems', 'Liquid'],
        ['Biologics', 'Sterile'],
        ['Parenterals', 'Sterile'],
        ['Radiopharmaceuticals', 'Novel and advanced'],
        ['Products of biotechnology', 'Novel and advanced']
      ]
    },
    {
      type: 'hook',
      items: ['Six groups in template order: “<b>S</b>olid <b>S</b>tuff <b>S</b>oftens, <b>L</b>iquids <b>S</b>tay <b>N</b>ew” = Solid oral, Solid non-oral, Semisolid, Liquid, Sterile, Novel.']
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Suppositories are a <b>solid non-oral</b> form, not a semisolid.', page: 1 },
        { html: 'Biologics sit under <b>sterile</b> dosage forms; products of biotechnology sit under <b>novel and advanced</b>.', page: 1 },
        { html: 'Transdermal systems are grouped with <b>semisolids</b>.', page: 1 }
      ]
    }
  ],
  full: [
    {
      id: 'template',
      title: 'Activity 3 template',
      page: 1,
      groups: [
        ['Task', [['Define each dosage form and list commercially available examples; main reference Ansel’s Pharmaceutical Dosage Forms and Drug Delivery Systems.', 1]]],
        ['Groups', [['Solid oral; solid non-oral; semisolid and transdermal; liquid; sterile; novel and advanced dosage forms, delivery systems and devices.', 1]]]
      ]
    }
  ],
  summary: [
    'Six groups: solid oral, solid non-oral, semisolid and transdermal, liquid, sterile, novel and advanced.',
    'Solid non-oral = suppositories, inserts, sticks. Sterile = parenterals, biologics, special solutions and suspensions.',
    'Novel = radiopharmaceuticals, biotechnology products, novel delivery technologies.'
  ],
  rapid: [
    ['Forms under solid non-oral', 'Suppositories, inserts, sticks', 1],
    ['Forms under sterile dosage forms', 'Parenterals, biologics, special solutions and suspensions', 1],
    ['Group that includes radiopharmaceuticals', 'Novel and advanced dosage forms, delivery systems and devices', 1],
    ['Main reference for Activity 3', 'Ansel’s Pharmaceutical Dosage Forms and Drug Delivery Systems', 1]
  ],
  questions: [
    ['per6-dg-supp', 'r', 1, 'On the Activity 3 template, suppositories are grouped under:', ['Solid dosage forms (non-oral)', 'Listed there (page 1).'], ['Semisolid dosage forms', 'Semisolids are ointments, creams and gels (page 1).'], ['Sterile dosage forms', 'Sterile forms are parenterals, biologics and special solutions (page 1).'], ['Liquid dosage forms', 'Liquids are solutions and dispersed systems (page 1).']],
    ['per6-dg-tdds', 'r', 1, 'Transdermal drug delivery systems are grouped with:', ['Semisolid dosage forms', 'Listed under semisolid dosage forms and transdermal systems (page 1).'], ['Solid oral dosage forms', 'Not where the template puts them (page 1).'], ['Sterile dosage forms', 'Not where the template puts them (page 1).'], ['Liquid dosage forms', 'Not where the template puts them (page 1).']],
    ['per6-dg-bio', 'r', 1, 'Biologics are listed under which group?', ['Sterile dosage forms and delivery systems', 'Listed there (page 1).'], ['Novel and advanced dosage forms', 'Novel lists products of biotechnology, not biologics (page 1).'], ['Liquid dosage forms', 'Not where the template puts them (page 1).'], ['Solid dosage forms (non-oral)', 'Not where the template puts them (page 1).']],
    ['per6-dg-radio', 'r', 1, 'Radiopharmaceuticals are listed under:', ['Novel and advanced dosage forms, delivery systems and devices', 'Listed there (page 1).'], ['Sterile dosage forms', 'Not where the template puts them (page 1).'], ['Liquid dosage forms', 'Not where the template puts them (page 1).'], ['Solid oral dosage forms', 'Not where the template puts them (page 1).']],
    ['per6-dg-stick', 'r', 1, 'Which is a solid non-oral dosage form on the template?', ['Sticks', 'Listed with suppositories and inserts (page 1).'], ['Granules', 'Granules are solid oral (page 1).'], ['Gels', 'Gels are semisolid (page 1).'], ['Parenterals', 'Parenterals are sterile (page 1).']],
    ['per6-dg-liq', 'r', 1, 'The liquid dosage forms on the template are:', ['Solutions and dispersed systems', 'Listed there (page 1).'], ['Ointments and creams', 'Those are semisolids (page 1).'], ['Parenterals and biologics', 'Those are sterile forms (page 1).'], ['Capsules and tablets', 'Those are solid oral forms (page 1).']],
    ['per6-dg-ref', 'r', 1, 'The main reference named for Activity 3 is:', ['Ansel’s Pharmaceutical Dosage Forms and Drug Delivery Systems', 'Named on the template (page 1).'], ['The Philippine Pharmacopeia', 'The template names Ansel (page 1).'], ['RA 10918', 'The template names Ansel (page 1).'], ['The GPP guidelines', 'The template names Ansel (page 1).']],
    ['per6-dg-count', 'r', 1, 'How many groups of dosage forms does the Activity 3 template list?', ['Six', 'Solid oral, solid non-oral, semisolid and transdermal, liquid, sterile, novel (page 1).'], ['Four', 'The template lists six (page 1).'], ['Seven', 'The template lists six (page 1).'], ['Nine', 'Nine is the count of extra reasons for dosage forms (Canvas Module 6).']]
  ]
};
