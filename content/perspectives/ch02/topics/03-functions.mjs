/* 2.3 Exclusive and non-exclusive functions. Source: RA 10918 Sec. 4 (scope (a)–(i) and the proviso that (a), (b), (c), (d) and (i) are exclusive to licensed pharmacists); Unit 1C pages 10–11 restate (a)–(i). */
import { PICON as ICON } from '../../../../lib/figures-persp.mjs';

export default {
  slug: 'functions',
  number: '2.3',
  title: 'Exclusive and non-exclusive functions (RA 10918)',
  pages: 'ra:4',
  intro: { html: 'Section 4 of RA 10918 lists nine activities, (a) to (i), that count as practicing pharmacy, “with or without a fee”. Only <b>(a), (b), (c), (d) and (i)</b> are <b>exclusive</b> to licensed pharmacists; (e) to (h) are not.', page: 'ra:4' },
  quick: [
    {
      type: 'figureGrid',
      id: 'excl',
      title: 'Exclusive to licensed pharmacists',
      page: 'ra:4',
      cols: 5,
      items: [
        { svg: ICON.store, label: '(a) Exclusive', value: 'Prepare, compound, manufacture, store, distribute, sell or dispense products or raw materials' },
        { svg: ICON.chat, label: '(b) Exclusive', value: 'Clinical pharmacy, drug information, regulatory, marketing, medication management services' },
        { svg: ICON.school, label: '(c) Exclusive', value: 'Teach professional pharmacy courses in a school or college of pharmacy' },
        { svg: ICON.rx, label: '(d) Exclusive', value: 'Dispense where supervision of dispensing is required' },
        { svg: ICON.bulb, label: '(i) Exclusive', value: 'Other services where pharmaceutical knowledge is required' }
      ],
      caption: 'Simplified icons.'
    },
    {
      type: 'figureGrid',
      id: 'nonexcl',
      title: 'In the scope, but not exclusive',
      page: 'ra:4',
      cols: 4,
      items: [
        { svg: ICON.flask, label: '(e) Not exclusive', value: 'Chemical, biological, microbiological analyses and assay' },
        { svg: ICON.syringe, label: '(f) Not exclusive', value: 'Physico-chemical analyses for medical devices' },
        { svg: ICON.vial, label: '(g) Not exclusive', value: 'Administer FDA-approved adult vaccines, with AEFI training' },
        { svg: ICON.microscope, label: '(h) Not exclusive', value: 'Scientific research on pharmaceutical products and health care' }
      ],
      caption: 'Simplified icons.'
    },
    {
      type: 'hook',
      items: ['Exclusive = the first four letters plus the last: “<b>ABCD … I</b>”. The middle block <b>E-F-G-H</b> is shared.']
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Practicing pharmacy is “with or without a fee, salary, percentage or other rewards”.', page: 'onec:10' },
        { html: 'Vaccination (g) needs training on safe administration of adult vaccines and AEFI management, with a certificate from a <b>PRC-accredited</b> institution.', page: 'onec:11' },
        { html: 'Units doing the exclusive functions (a), (b), (c), (d) and (i), government or private, must be <b>headed and managed by a licensed pharmacist</b> (Sec. 31).', page: 'ra:31' }
      ]
    }
  ],
  full: [
    {
      id: 'scope-notes',
      title: 'Scope of practice (Sec. 4)',
      page: 'ra:4',
      groups: [
        ['(a)–(d)', [['Prepare to dispense products or raw materials; render pharmacist services; teach pharmacy courses; dispense under required supervision.', 'onec:10']]],
        ['(e)–(i)', [['Analyses and assay; device analyses; adult vaccines (FDA-approved, AEFI training, PRC-accredited certificate; vaccine administration part of the curriculum); research; other services needing pharmaceutical knowledge.', 'onec:11']]],
        ['Exclusivity', [['(a), (b), (c), (d) and (i) are exclusive to licensed pharmacists.', 'ra:4']]]
      ]
    }
  ],
  summary: [
    'Sec. 4 scope has nine items, (a) to (i), with or without a fee.',
    'Exclusive: (a) prepare to dispense, (b) services, (c) teaching, (d) supervised dispensing, (i) other services.',
    'Not exclusive: (e) analyses, (f) device analyses, (g) adult vaccines, (h) research.'
  ],
  rapid: [
    ['Scope activities exclusive to licensed pharmacists', 'Preparing to dispensing products; clinical, drug information, regulatory, marketing and medication management services; teaching pharmacy courses; supervised dispensing; other services needing pharmaceutical knowledge', 'ra:4'],
    ['Scope activities NOT exclusive to licensed pharmacists', 'Assays of products, supplements and cosmetics; physico-chemical analysis of medical devices; giving adult vaccines; scientific research', 'ra:4'],
    ['Who accredits the institution issuing the vaccine training certificate', 'The Professional Regulation Commission (PRC)', 'onec:11']
  ],
  questions: [
    ['per2-fn-teach', 'r', 'ra:4', 'Teaching professional pharmacy courses in a school or college of pharmacy is:', ['Exclusive to licensed pharmacists', 'Stated in the Act (RA 10918 Sec. 4).'], ['In the scope but not exclusive to licensed pharmacists', 'Teaching pharmacy courses is exclusive (RA 10918 Sec. 4).'], ['Outside the scope of pharmacy practice', 'Teaching is part of the scope (Unit 1C page 10).'], ['Allowed only for physicians', 'Teaching pharmacy courses is exclusive to licensed pharmacists (RA 10918 Sec. 4).']],
    ['per2-fn-vacc', 'r', 'ra:4', 'Administering FDA-approved adult vaccines is:', ['In the scope but not exclusive to licensed pharmacists', 'Stated in the Act (RA 10918 Sec. 4).'], ['Exclusive to licensed pharmacists', 'Adult vaccination is not exclusive (RA 10918 Sec. 4).'], ['Outside the scope of pharmacy practice', 'Adult vaccination is part of the scope (Unit 1C page 11).'], ['Allowed without any training', 'Training on adult vaccines and AEFI is required (Unit 1C page 11).']],
    ['per2-fn-res', 'r', 'ra:4', 'Which activity in the scope of pharmacy practice is NOT exclusive to licensed pharmacists?', ['Conducting scientific research on pharmaceutical products and health care', 'It is in the scope but not exclusive (RA 10918 Sec. 4).'], ['Preparing, compounding or dispensing pharmaceutical products', 'It is exclusive to licensed pharmacists (RA 10918 Sec. 4).'], ['Dispensing where supervision of dispensing is required', 'It is exclusive to licensed pharmacists (RA 10918 Sec. 4).'], ['Teaching professional pharmacy courses', 'It is exclusive to licensed pharmacists (RA 10918 Sec. 4).']],
    ['per2-fn-set', 'r', 'ra:4', 'Which activity is exclusive to licensed pharmacists?', ['Rendering drug information and clinical pharmacy services', 'It is exclusive to licensed pharmacists (RA 10918 Sec. 4).'], ['Assaying cosmetics and food supplements', 'It is in the scope but not exclusive (RA 10918 Sec. 4).'], ['Physico-chemical analysis of medical devices', 'It is in the scope but not exclusive (RA 10918 Sec. 4).'], ['Administering FDA-approved adult vaccines', 'It is in the scope but not exclusive (RA 10918 Sec. 4).']],
    ['per2-fn-fee', 'r', 'onec:10', 'Under RA 10918, a person is deemed to be practicing pharmacy when doing a scope activity:', ['With or without a fee, salary, percentage or other rewards', 'Stated on the slide (Unit 1C page 10).'], ['Only when paid a salary', 'The Act says with or without a fee (Unit 1C page 10).'], ['Only in a licensed drugstore', 'The Act says with or without a fee, in any setting (Unit 1C page 10).'], ['Only with a prescription', 'The Act says with or without a fee (Unit 1C page 10).']],
    ['per2-fn-aefi', 'r', 'onec:11', 'To administer adult vaccines, pharmacists must hold a training certificate issued by an institution accredited by the:', ['Professional Regulation Commission (PRC)', 'Stated in item (g) (Unit 1C page 11).'], ['Department of Education', 'Item (g) says PRC (Unit 1C page 11).'], ['World Health Organization', 'Item (g) says PRC (Unit 1C page 11).'], ['Commission on Higher Education', 'Item (g) says PRC (Unit 1C page 11).']],
    ['per2-fn-assay', 'r', 'onec:11', 'Chemical, biological or microbiological assay of pharmaceutical products, food supplements and cosmetics is:', ['In the scope but not exclusive to licensed pharmacists', 'Listed in the scope (Unit 1C page 11); not exclusive (RA 10918 Sec. 4).'], ['Exclusive to licensed pharmacists', 'Assays are not exclusive (RA 10918 Sec. 4).'], ['Outside the scope of pharmacy practice', 'Assays are part of the scope (Unit 1C page 11).'], ['Allowed only for physicians', 'Assays are in the pharmacy scope and not exclusive (RA 10918 Sec. 4).']],
    ['per2-fn-dev', 'r', 'onec:11', 'Which of these may be done by a person who is NOT a licensed pharmacist?', ['Physico-chemical analysis of medical devices used to administer pharmaceutical products', 'It is in the scope but not exclusive (RA 10918 Sec. 4).'], ['Dispensing pharmaceutical products where supervision is required', 'It is exclusive to licensed pharmacists (RA 10918 Sec. 4).'], ['Teaching professional pharmacy courses', 'It is exclusive to licensed pharmacists (RA 10918 Sec. 4).'], ['Rendering medication management services', 'It is exclusive to licensed pharmacists (RA 10918 Sec. 4).']]
  ]
};
