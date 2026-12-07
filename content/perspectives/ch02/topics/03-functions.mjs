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
    ['Scope items exclusive to licensed pharmacists', '(a), (b), (c), (d) and (i)', 'ra:4'],
    ['Scope items NOT exclusive', '(e) analyses, (f) device analyses, (g) adult vaccines, (h) research', 'ra:4'],
    ['Who accredits the institution issuing the vaccine training certificate', 'The Professional Regulation Commission (PRC)', 'onec:11']
  ],
  questions: [
    ['per2-fn-teach', 'r', 'ra:4', 'Teaching professional pharmacy courses in a school or college of pharmacy is:', ['Exclusive to licensed pharmacists (item c)', 'Item (c) is exclusive (RA 10918 Sec. 4).'], ['Not exclusive (item c)', 'Item (c) is among the exclusive items (RA 10918 Sec. 4).'], ['Outside the scope of practice', 'It is item (c) of the scope (Unit 1C page 10).'], ['Allowed only for physicians', 'It is item (c), exclusive to pharmacists (RA 10918 Sec. 4).']],
    ['per2-fn-vacc', 'r', 'ra:4', 'Administering FDA-approved adult vaccines (item g) is:', ['In the scope but not exclusive to licensed pharmacists', 'Only (a), (b), (c), (d) and (i) are exclusive (RA 10918 Sec. 4).'], ['Exclusive to licensed pharmacists', 'Item (g) is not among the exclusive items (RA 10918 Sec. 4).'], ['Outside the scope of practice', 'It is item (g) of the scope (Unit 1C page 11).'], ['Allowed without any training', 'Training on adult vaccines and AEFI is required (Unit 1C page 11).']],
    ['per2-fn-res', 'r', 'ra:4', 'Which scope item is NOT exclusive to licensed pharmacists?', ['(h) Scientific research on pharmaceutical products and health care', 'Item (h) is not exclusive (RA 10918 Sec. 4).'], ['(a) Prepare, compound or dispense pharmaceutical products', 'Item (a) is exclusive (RA 10918 Sec. 4).'], ['(d) Dispense where supervision is required', 'Item (d) is exclusive (RA 10918 Sec. 4).'], ['(i) Other services needing pharmaceutical knowledge', 'Item (i) is exclusive (RA 10918 Sec. 4).']],
    ['per2-fn-set', 'r', 'ra:4', 'The scope items exclusive to licensed pharmacists are:', ['(a), (b), (c), (d) and (i)', 'Stated in Section 4 (RA 10918 Sec. 4).'], ['(a) to (i), all of them', '(e) to (h) are not exclusive (RA 10918 Sec. 4).'], ['(e), (f), (g) and (h)', 'Those four are the non-exclusive items (RA 10918 Sec. 4).'], ['(a) and (d) only', '(b), (c) and (i) are exclusive too (RA 10918 Sec. 4).']],
    ['per2-fn-fee', 'r', 'onec:10', 'Under RA 10918, a person is deemed to be practicing pharmacy when doing a scope activity:', ['With or without a fee, salary, percentage or other rewards', 'Stated on the slide (Unit 1C page 10).'], ['Only when paid a salary', 'The Act says with or without a fee (Unit 1C page 10).'], ['Only in a licensed drugstore', 'The Act says with or without a fee, in any setting (Unit 1C page 10).'], ['Only with a prescription', 'The Act says with or without a fee (Unit 1C page 10).']],
    ['per2-fn-aefi', 'r', 'onec:11', 'To administer adult vaccines, pharmacists must hold a training certificate issued by an institution accredited by the:', ['Professional Regulation Commission (PRC)', 'Stated in item (g) (Unit 1C page 11).'], ['Department of Education', 'Item (g) says PRC (Unit 1C page 11).'], ['World Health Organization', 'Item (g) says PRC (Unit 1C page 11).'], ['Commission on Higher Education', 'Item (g) says PRC (Unit 1C page 11).']],
    ['per2-fn-assay', 'r', 'onec:11', 'Chemical, biological or microbiological analyses and assay of products, food supplements and cosmetics is scope item:', ['(e), not exclusive', 'Item (e) on the slide (Unit 1C page 11); not exclusive (RA 10918 Sec. 4).'], ['(a), exclusive', 'Item (a) is preparing to dispensing (Unit 1C page 10).'], ['(b), exclusive', 'Item (b) is rendering services (Unit 1C page 10).'], ['(i), exclusive', 'Item (i) is other services (Unit 1C page 11).']],
    ['per2-fn-dev', 'r', 'onec:11', 'Physico-chemical analyses for medical devices used in aid of administering pharmaceutical products is scope item:', ['(f)', 'Stated on the slide (Unit 1C page 11).'], ['(c)', 'Item (c) is teaching (Unit 1C page 10).'], ['(g)', 'Item (g) is adult vaccines (Unit 1C page 11).'], ['(h)', 'Item (h) is research (Unit 1C page 11).']]
  ]
};
