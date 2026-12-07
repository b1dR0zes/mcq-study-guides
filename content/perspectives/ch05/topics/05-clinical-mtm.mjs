/* 5.5 Clinical pharmacy and MTM. Source: Unit 5 Part 2 pages 13 (pharmaceutical care vs clinical pharmacy), 14–16 (clinical pharmacy), 17–18 (MTM services), 19 (MTM framework figure). */
import { PICON as ICON } from '../../../../lib/figures-persp.mjs';

export default {
  slug: 'clinical-mtm',
  number: '5.5',
  title: 'Clinical pharmacy and MTM',
  pages: 'partb:13-19',
  intro: { html: '<b>Clinical pharmacists</b> work mainly in hospitals and acute care and give <b>patient-oriented</b> rather than product-oriented services. <b>Medication Therapy Management</b> (MTM) is a broad range of professional activities within the pharmacist’s scope of practice.', page: 'partb:14-17' },
  quick: [
    {
      type: 'figureGrid',
      id: 'clin',
      title: 'In clinical pharmacy, pharmacists…',
      page: 'partb:15',
      cols: 5,
      items: [
        { svg: ICON.team, label: 'Interact', value: 'with the health care team' },
        { svg: ICON.chat, label: 'Interview', value: 'and assess patients' },
        { svg: ICON.doc, label: 'Recommend', value: 'specific therapies' },
        { svg: ICON.chart, label: 'Monitor', value: 'patient responses to drug therapy' },
        { svg: ICON.book, label: 'Inform', value: 'provide medicines information' }
      ],
      caption: 'Simplified icons.'
    },
    {
      type: 'diagram',
      id: 'mtm-rings',
      art: 'mtm',
      title: 'MTM framework for all pharmacy practice',
      page: 'partb:19',
      caption: 'Simplified redrawing of the slide figure: relationship of MTM to disease management, patient counseling and pharmaceutical care.',
      labels: {
        r1: '<b>Identity</b> (who?): pharmacist',
        r2: '<b>Philosophy</b> (why?): pharmaceutical care, interprofessional collaboration',
        r3: '<b>Strategy</b> (how?): MTM',
        r4: '<b>Behaviors</b> (what?): counseling, medication therapy review, motivational interviewing, disease management, documentation, follow-up',
        r5: '<b>Contexts</b> (where, when?): community, institutional, consulting practice, “anywhere the patient is”'
      },
      order: ['r1', 'r2', 'r3', 'r4', 'r5'],
      orderFrom: 'inner'
    },
    {
      type: 'table',
      id: 'mtm',
      title: 'MTM services (include, not limited to)',
      page: 'partb:18',
      columns: [{ label: '#' }, { label: 'Service', recall: true }],
      rows: [
        ['1', 'Assess the patient’s health status'],
        ['2', 'Formulate a medication treatment plan'],
        ['3', 'Select, initiate, modify or administer medication therapy'],
        ['4', 'Monitor and evaluate response, including safety and effectiveness'],
        ['5', 'Comprehensive medication review to identify, resolve and prevent medication-related problems'],
        ['6', 'Document care and communicate with other primary care providers'],
        ['7', 'Verbal education and training on appropriate medication use'],
        ['8', 'Information, support and resources to enhance adherence'],
        ['9', 'Coordinate MTM within the broader health care management services']
      ]
    },
    {
      type: 'table',
      id: 'requires',
      title: 'Clinical pharmacy requires',
      page: 'partb:16',
      columns: [{ label: 'Set' }, { label: 'Requirements', recall: true }],
      rows: [
        ['Knowledge', 'Expert knowledge of therapeutics; good understanding of disease processes; knowledge of pharmaceutical products'],
        ['Skills', 'Strong communication with medical terminology, drug monitoring, medicines information and therapeutic planning; ability to assess and interpret physical and laboratory findings']
      ]
    },
    {
      type: 'hook',
      items: ['MTM rings from the core out: <b>W</b>ho, <b>W</b>hy, <b>H</b>ow, <b>W</b>hat, <b>W</b>here: Identity, Philosophy, Strategy, Behaviors, Contexts.']
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'In the framework, <b>MTM is the strategy</b>; pharmaceutical care is the philosophy.', page: 'partb:19' },
        { html: 'Pharmaceutical care is the philosophy clinical pharmacy should be based on; it encompasses clinical and social pharmacy.', page: 'partb:13' }
      ]
    }
  ],
  full: [
    {
      id: 'clinical',
      title: 'Clinical pharmacy',
      page: 'partb:13-16',
      groups: [
        ['Relation', [['Pharmaceutical care: the philosophy on which clinical pharmacy should be based; the morality of the pharmacist–patient relationship; encompasses clinical and social pharmacy.', 'partb:13']]],
        ['Setting', [['Mainly hospitals and acute care; patient-oriented rather than product-oriented services.', 'partb:14']]],
        ['Practice', [['Interact with the team, interview and assess, recommend therapy, monitor response, provide medicines information.', 'partb:15'], ['Requirements: knowledge set and skills set as in the table.', 'partb:16']]]
      ]
    },
    {
      id: 'mtm-notes',
      title: 'Medication Therapy Management',
      page: 'partb:17-19',
      groups: [
        ['Scope', [['A broad range of professional activities within the scope of practice of the licensed pharmacist or other qualified provider.', 'partb:17']]],
        ['Services', [['Nine services, according to each patient’s needs.', 'partb:18']]],
        ['Framework', [['Identity, philosophy, strategy, behaviors, contexts.', 'partb:19']]]
      ]
    }
  ],
  summary: [
    'Clinical pharmacy: mainly hospitals and acute care; patient-oriented. Interact, interview and assess, recommend, monitor, inform.',
    'MTM services: assess, plan, select/modify therapy, monitor, comprehensive review, document, educate, adherence support, coordinate.',
    'MTM framework: identity (pharmacist), philosophy (pharmaceutical care), strategy (MTM), behaviors, contexts.'
  ],
  rapid: [
    ['Where clinical pharmacists mainly work', 'Hospitals and acute care settings', 'partb:14'],
    ['Strategy (how?) in the MTM framework', 'MTM', 'partb:19'],
    ['Philosophy (why?) in the MTM framework', 'Pharmaceutical care, interprofessional collaboration', 'partb:19'],
    ['Three knowledge requirements of clinical pharmacy', 'Therapeutics, disease processes, pharmaceutical products', 'partb:16']
  ],
  questions: [
    ['per5-cm-where', 'r', 'partb:14', 'Clinical pharmacists work primarily in:', ['Hospitals and acute care settings, giving patient-oriented services', 'Stated on the slide (Unit 5 Part 2 page 14).'], ['Manufacturing plants, giving product-oriented services', 'They are patient-oriented, not product-oriented (Unit 5 Part 2 page 14).'], ['Regulatory agencies only', 'The slide says hospitals and acute care (Unit 5 Part 2 page 14).'], ['Wholesale distributors', 'The slide says hospitals and acute care (Unit 5 Part 2 page 14).']],
    ['per5-cm-strat', 'r', 'partb:19', 'In the MTM framework figure, the strategy (how?) is:', ['MTM', 'Shown on the figure (Unit 5 Part 2 page 19).'], ['Pharmaceutical care', 'That is the philosophy (why?) (Unit 5 Part 2 page 19).'], ['The pharmacist', 'That is the identity (who?) (Unit 5 Part 2 page 19).'], ['Community practice', 'That is a context (where?) (Unit 5 Part 2 page 19).']],
    ['per5-cm-svc', 'r', 'partb:18', 'Which is listed as an MTM service?', ['Performing a comprehensive medication review to identify, resolve and prevent medication-related problems', 'Listed on the slide (Unit 5 Part 2 page 18).'], ['Performing surgical procedures', 'Not listed (Unit 5 Part 2 page 18).'], ['Approving drug registrations', 'Not listed (Unit 5 Part 2 page 18).'], ['Setting hospital budgets', 'Not listed (Unit 5 Part 2 page 18).']],
    ['per5-cm-req', 'r', 'partb:16', 'Clinical pharmacy requires expert knowledge of therapeutics, an understanding of disease processes and:', ['Knowledge of pharmaceutical products', 'Stated on the slide (Unit 5 Part 2 page 16).'], ['Knowledge of accounting', 'Not listed (Unit 5 Part 2 page 16).'], ['Surgical skills', 'Not listed (Unit 5 Part 2 page 16).'], ['Knowledge of marketing', 'Not listed (Unit 5 Part 2 page 16).']],
    ['per5-cm-phil', 'r', 'partb:13', 'The slides describe pharmaceutical care as:', ['The philosophy on which clinical pharmacy should be based, encompassing clinical and social pharmacy', 'Stated on the slide (Unit 5 Part 2 page 13).'], ['A branch of pharmacoeconomics', 'Not how the slide describes it (Unit 5 Part 2 page 13).'], ['A type of hospital formulary', 'Not how the slide describes it (Unit 5 Part 2 page 13).'], ['A manufacturing standard', 'Not how the slide describes it (Unit 5 Part 2 page 13).']]
  ]
};
