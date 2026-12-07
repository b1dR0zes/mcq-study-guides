/* 5.3 Industry, marketing, government and academe. Source: Unit 5 Part 1 pages 14 (manufacturing areas), 15 (marketing), 16 (government service), 17 (academe); Unit 5 Part 3 pages 2–3 (research, development and manufacturing firms). */
import { PICON as ICON } from '../../../../lib/figures-persp.mjs';

export default {
  slug: 'industry-govt',
  number: '5.3',
  title: 'Industry, marketing, government and academe',
  pages: [14, 17],
  intro: { html: 'In industry, pharmacists work across formulation, production, trials, regulation, QA, sales and pharmacovigilance. <b>Pharmaceutical marketing</b> is the process by which the market for pharmaceutical care is actualized. Government pharmacists run care programs and enforce drug regulations; academe needs <b>preceptors and teachers</b>.', page: [14, 17] },
  quick: [
    {
      type: 'figureGrid',
      id: 'mfg',
      title: 'Pharmaceutical manufacturing areas',
      page: 14,
      cols: 5,
      items: [
        { svg: ICON.flask, label: 'Formulation', value: '' },
        { svg: ICON.factory, label: 'Manufacturing/production', value: '' },
        { svg: ICON.people, label: 'Clinical trials', value: '' },
        { svg: ICON.law, label: 'Regulation', value: '' },
        { svg: ICON.shield, label: 'Quality assurance', value: '' },
        { svg: ICON.truck, label: 'Wholesaling', value: '' },
        { svg: ICON.megaphone, label: 'Sales and marketing', value: '' },
        { svg: ICON.doc, label: 'Medical affairs', value: '' },
        { svg: ICON.heart, label: 'Pharmacovigilance', value: '' }
      ],
      caption: 'Simplified icons.'
    },
    {
      type: 'table',
      id: 'firms',
      title: 'Research, development and manufacturing firms',
      page: 'partc:3',
      columns: [{ label: 'Item' }, { label: 'On the slide', recall: true }],
      rows: [
        ['Areas (8)', 'Drug discovery; drug analysis and QC; product development and production; clinical studies and drug evaluation; labeling and drug literature; marketing and sales; regulatory affairs; management'],
        ['Why pharmacists fit', 'Knowledge of chemical, biological and pharmaceutical sciences, plus product formulation, dosage form design and clinical use']
      ]
    },
    {
      type: 'table',
      id: 'defs',
      title: 'Marketing, government, academe',
      page: [15, 17],
      columns: [{ label: 'Setting' }, { label: 'On the slides', recall: true }],
      rows: [
        ['Marketing', 'Starts with identifying and understanding customer needs and wants (demand), then fulfilling them (supply). Pharmaceutical marketing: the process by which the market for pharmaceutical care is actualized'],
        ['Government service', 'Professional and administrative functions in developing and implementing pharmaceutical care programs; designing and enforcing regulations on drug distribution and drug quality standards'],
        ['Academe', 'Preceptors and teachers']
      ]
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Marketing begins with <b>demand</b> (needs and wants) and then <b>supply</b> (fulfilling them).', page: 15 },
        { html: 'Pharmacovigilance and medical affairs are listed among manufacturing areas.', page: 14 }
      ]
    }
  ],
  full: [
    {
      id: 'industry',
      title: 'Industry',
      page: 14,
      groups: [
        ['Manufacturing', [['Formulation; manufacturing/production; clinical trials; regulation; quality assurance; wholesaling; sales and marketing; medical affairs; pharmacovigilance.', 14]]],
        ['Firms', [['Research, development and manufacturing firms: eight areas, from drug discovery to management.', 'partc:2-3']]]
      ]
    },
    {
      id: 'others',
      title: 'Marketing, government, academe',
      page: [15, 17],
      groups: [
        ['Marketing', [['Demand then supply; pharmaceutical marketing actualizes the market for pharmaceutical care.', 15]]],
        ['Government', [['Develop and implement pharmaceutical care delivery programs; design and enforce regulations on drug distribution and quality standards.', 16]]],
        ['Academe', [['Preceptors; teachers.', 17]]]
      ]
    }
  ],
  summary: [
    'Manufacturing areas: formulation, production, clinical trials, regulation, QA, wholesaling, sales and marketing, medical affairs, pharmacovigilance.',
    'Pharmaceutical marketing: the process by which the market for pharmaceutical care is actualized.',
    'Government: pharmaceutical care programs; regulations on drug distribution and quality. Academe: preceptors and teachers.'
  ],
  rapid: [
    ['Definition of pharmaceutical marketing', 'A process by which the market for pharmaceutical care is actualized', 15],
    ['Two roles of pharmacists in academe', 'Preceptors and teachers', 17],
    ['What government pharmacists design and enforce', 'Regulations involving drug distribution and drug quality standards', 16]
  ],
  questions: [
    ['per5-ig-mkt', 'r', 15, 'Pharmaceutical marketing is defined on the slides as:', ['A process by which the market for pharmaceutical care is actualized', 'Stated on the slide (page 15).'], ['Selling the most expensive brands', 'The slide gives the process definition (page 15).'], ['Advertising drugs directly to patients', 'The slide gives the process definition (page 15).'], ['Setting the retail price of medicines', 'The slide gives the process definition (page 15).']],
    ['per5-ig-mkt2', 'r', 15, 'According to the slide, marketing starts with:', ['Identifying and understanding the needs and wants of the customer (demand)', 'Then fulfilling them (supply) (page 15).'], ['Manufacturing the product', 'It starts with demand (page 15).'], ['Setting a price', 'It starts with demand (page 15).'], ['Hiring sales staff', 'It starts with demand (page 15).']],
    ['per5-ig-mfg', 'r', 14, 'Which is listed among pharmaceutical manufacturing areas?', ['Pharmacovigilance', 'Listed on the slide (page 14).'], ['Medication reconciliation', 'That is a hospital task (page 9).'], ['Preceptorship of interns only', 'Not on the manufacturing list (page 14).'], ['Discharge counselling', 'That is a hospital task (page 10).']],
    ['per5-ig-gov', 'r', 16, 'In government service, pharmacists design and enforce regulations involving:', ['Drug distribution and drug quality standards', 'Stated on the slide (page 16).'], ['Physician licensing', 'The slide says drug distribution and quality standards (page 16).'], ['Hospital room rates', 'The slide says drug distribution and quality standards (page 16).'], ['School curricula', 'The slide says drug distribution and quality standards (page 16).']],
    ['per5-ig-firm', 'r', 'partc:3', 'Which is one of the areas of pharmaceutical research, development and manufacturing firms?', ['Labeling and drug literature', 'Listed on the slide (Unit 5 Part 3 page 3).'], ['Patient admission', 'Not listed (Unit 5 Part 3 page 3).'], ['Licensure examination', 'Not listed (Unit 5 Part 3 page 3).'], ['Insurance claims', 'Not listed (Unit 5 Part 3 page 3).']]
  ]
};
