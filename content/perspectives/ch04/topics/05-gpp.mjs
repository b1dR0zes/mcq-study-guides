/* 4.5 Good Pharmacy Practice. Source: Joint FIP/WHO Guidelines on GPP (2011) PDF pages 5 (background), 8 (philosophy), 9–10 (definition, requirements), 12–17 (roles and functions); Canvas Module 4 GPP page; PhilPSP slides pages 2–3. */
import { PICON as ICON } from '../../../../lib/figures-persp.mjs';

export default {
  slug: 'gpp',
  number: '4.5',
  title: 'Good Pharmacy Practice (FIP/WHO)',
  pages: 'gpp:5-17',
  intro: { html: 'WHO and FIP define <b>GPP</b> as the practice of pharmacy that responds to the needs of the people who use the pharmacists’ services to provide <b>optimal, evidence-based care</b>. The joint guidelines set out a mission with six components, four requirements and <b>four roles</b> for pharmacists.', page: 'gpp:9' },
  quick: [
    {
      type: 'figureGrid',
      id: 'mission',
      title: 'Mission of pharmacy practice: six components',
      page: 'gpp:8',
      cols: 6,
      items: [
        { svg: ICON.store, label: '1', value: 'Readily available to patients, with or without an appointment' },
        { svg: ICON.target, label: '2', value: 'Identifying and managing or triaging health-related problems' },
        { svg: ICON.megaphone, label: '3', value: 'Health promotion' },
        { svg: ICON.tablet, label: '4', value: 'Assuring effectiveness of medicines' },
        { svg: ICON.shield, label: '5', value: 'Preventing harm from medicines' },
        { svg: ICON.coin, label: '6', value: 'Responsible use of limited health-care resources' }
      ],
      caption: 'Simplified icons. Mission: contribute to health improvement and help patients make the best use of their medicines.'
    },
    {
      type: 'figureGrid',
      id: 'roles',
      title: 'Four roles of pharmacists',
      page: 'gpp:12-17',
      big: true,
      cols: 4,
      items: [
        { svg: ICON.bottle, label: 'Role 1', value: 'Prepare, obtain, store, secure, distribute, administer, dispense and dispose of medical products' },
        { svg: ICON.heart, label: 'Role 2', value: 'Provide effective medication therapy management' },
        { svg: ICON.book, label: 'Role 3', value: 'Maintain and improve professional performance' },
        { svg: ICON.hospital, label: 'Role 4', value: 'Contribute to improve effectiveness of the health-care system and public health' }
      ],
      caption: 'Simplified icons.'
    },
    {
      type: 'table',
      id: 'functions',
      title: 'Functions within each role',
      page: 'gpp:12-17',
      columns: [{ label: 'Role' }, { label: 'Functions', recall: true }],
      rows: [
        ['1', 'A prepare extemporaneous preparations; B obtain, store and secure; C distribute; D administer medicines, vaccines and other injectables; E dispense; F dispose'],
        ['2', 'A assess patient health status and needs; B manage medication therapy; C monitor progress and outcomes; D provide information about medicines and health issues'],
        ['3', 'A plan and implement continuing professional development strategies'],
        ['4', 'A disseminate evaluated information on medicines and self-care; B preventive care; C comply with national professional obligations; D advocate national policies that improve health']
      ]
    },
    {
      type: 'flow',
      id: 'history',
      title: 'How the GPP guidelines came about',
      page: 'gpp:5',
      steps: [
        { title: '1986', text: 'WHO Revised Drug Strategy adopted by the World Health Assembly.' },
        { title: '1988 and 1993', text: 'WHO meetings on the role of the pharmacist in Delhi and Tokyo.' },
        { title: '1992', text: 'FIP standards: “Good pharmacy practice in community and hospital pharmacy settings”.' },
        { title: 'May 1994', text: 'World Health Assembly Resolution WHA47.12 on the role of the pharmacist.' },
        { title: '1999', text: 'FIP/WHO joint GPP document published (WHO Technical Report Series No. 885).' },
        { title: '2011', text: 'Updated joint FIP/WHO guidelines (45th WHO Expert Committee report).' }
      ]
    },
    {
      type: 'table',
      id: 'requirements',
      title: 'GPP requires that…',
      page: 'gpp:9',
      columns: [{ label: '#' }, { label: 'Requirement', recall: true }],
      rows: [
        ['1', 'A pharmacist’s first concern in all settings is the welfare of patients'],
        ['2', 'The core of pharmacy activity is to help patients make the best use of medicines'],
        ['3', 'An integral part of the pharmacist’s contribution is promoting rational and economic prescribing and dispensing'],
        ['4', 'Each element of pharmacy service is relevant to the patient, clearly defined and effectively communicated']
      ]
    },
    {
      type: 'hook',
      items: ['Four roles in order: <b>Product</b> (handle it), <b>Patient</b> (manage therapy), <b>Pharmacist</b> (keep learning), <b>Public</b> (health system): “4 P’s”.']
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'CPD is Role <b>3</b> (professional performance), not Role 2.', page: 'gpp:16' },
        { html: 'The Canvas page calls GPP “the very essence of the profession”, a covenant not only to “do no harm” but to help good outcomes.', page: 'mod:4' }
      ]
    }
  ],
  full: [
    {
      id: 'background',
      title: 'Background',
      page: 'gpp:5',
      groups: [['History', [['1986 WHO Revised Drug Strategy; meetings in Delhi (1988) and Tokyo (1993); WHA47.12 in May 1994. FIP standards in 1992; joint FIP/WHO GPP published 1999. Later meetings in Vancouver (1997) and The Hague (1998). Bangkok declaration on GPP in community pharmacy, 2007.', 'gpp:5']]]]
    },
    {
      id: 'philosophy',
      title: 'Philosophy, definition, requirements',
      page: 'gpp:8-10',
      groups: [
        ['Mission', [['Contribute to health improvement and help patients with health problems make the best use of their medicines; six components.', 'gpp:8']]],
        ['Definition', [['GPP responds to the needs of people who use pharmacists’ services to provide optimal, evidence-based care; it needs a national framework of quality standards and guidelines.', 'gpp:9']]],
        ['Requirements', [['Four requirements as in the table. Multidisciplinary collaboration is the key factor for improving patient safety.', 'gpp:9']]],
        ['National frameworks', [['A legal framework (who may practice, scope, supply chain integrity), a workforce framework (CPD, personnel) and an economic framework.', 'gpp:10']]]
      ]
    },
    {
      id: 'roles-notes',
      title: 'Roles and functions',
      page: 'gpp:12-17',
      groups: [
        ['Role 1', [['Functions A–F: prepare, obtain/store/secure, distribute, administer, dispense, dispose.', 'gpp:12-14']]],
        ['Role 2', [['Functions A–D: assess, manage, monitor, inform. MTM is a distinct service that optimizes therapeutic outcomes for individual patients.', 'gpp:14-16']]],
        ['Roles 3 and 4', [['Role 3: CPD as lifelong. Role 4: information on self-care, preventive care, national obligations, advocacy.', 'gpp:16-17']]]
      ]
    },
    {
      id: 'canvas',
      title: 'Canvas and PhilPSP slides',
      page: 'mod:4',
      groups: [['Same definition', [['The Canvas GPP page and the PhilPSP slides repeat the definition, the six mission components and the four requirements.', 'psp:2-3'], ['GPP is “at the very heart of the profession”.', 'mod:4']]]]
    }
  ],
  summary: [
    'GPP: practice that responds to people’s needs with optimal, evidence-based care. Needs a national framework of standards.',
    'Mission: health improvement and best use of medicines; six components (availability, triage, health promotion, effectiveness, preventing harm, responsible use of resources).',
    'Four roles: 1 handle products, 2 medication therapy management, 3 professional performance (CPD), 4 health system and public health.',
    'History: 1986 Revised Drug Strategy; 1992 FIP standards; WHA47.12 (1994); joint GPP 1999; update 2011.'
  ],
  rapid: [
    ['Definition of GPP', 'Practice of pharmacy that responds to the needs of the people who use pharmacists’ services to provide optimal, evidence-based care', 'gpp:9'],
    ['GPP Role 2', 'Provide effective medication therapy management', 'gpp:14'],
    ['GPP Role 3', 'Maintain and improve professional performance', 'gpp:16'],
    ['WHA resolution on the role of the pharmacist (May 1994)', 'WHA47.12', 'gpp:5'],
    ['Year the joint FIP/WHO GPP document was first published', '1999', 'gpp:5'],
    ['Pharmacist’s first concern in all settings, per GPP', 'The welfare of patients', 'gpp:9']
  ],
  questions: [
    ['per4-gpp-def', 'r', 'gpp:9', 'WHO and FIP define Good Pharmacy Practice as practice that responds to the needs of people who use pharmacists’ services to provide:', ['Optimal, evidence-based care', 'Stated in the guidelines (GPP page 9).'], ['The cheapest medicines available', 'The definition says optimal, evidence-based care (GPP page 9).'], ['Profitable pharmacy services', 'The definition says optimal, evidence-based care (GPP page 9).'], ['Medicines without prescriptions', 'The definition says optimal, evidence-based care (GPP page 9).']],
    ['per4-gpp-role2', 'r', 'gpp:14', 'In the GPP guidelines, “provide effective medication therapy management” is:', ['Role 2', 'Stated in the guidelines (GPP page 14).'], ['Role 1', 'Role 1 is preparing, storing, dispensing and disposing of products (GPP page 12).'], ['Role 3', 'Role 3 is maintaining professional performance (GPP page 16).'], ['Role 4', 'Role 4 is improving the health-care system and public health (GPP page 16).']],
    ['per4-gpp-role3', 'r', 'gpp:16', 'Planning and implementing continuing professional development strategies falls under GPP:', ['Role 3: maintain and improve professional performance', 'Function A of Role 3 (GPP page 16).'], ['Role 1: prepare and dispense medical products', 'Role 1 is about products (GPP page 12).'], ['Role 2: medication therapy management', 'Role 2 is assess, manage, monitor, inform (GPP page 14).'], ['Role 4: health-care system and public health', 'Role 4 is information, prevention, obligations, advocacy (GPP page 16).']],
    ['per4-gpp-mission', 'r', 'gpp:8', 'Which is one of the six components of the mission of pharmacy practice?', ['Preventing harm from medicines', 'Component 5 (GPP page 8).'], ['Maximizing pharmacy sales', 'Not a component (GPP page 8).'], ['Diagnosing diseases', 'Not a component; triaging health problems is (GPP page 8).'], ['Manufacturing new drugs', 'Not a component (GPP page 8).']],
    ['per4-gpp-first', 'r', 'gpp:9', 'GPP requires that a pharmacist’s first concern in all settings is:', ['The welfare of patients', 'First requirement (GPP page 9).'], ['The profit of the pharmacy', 'The first concern is the welfare of patients (GPP page 9).'], ['Following the physician’s orders', 'The first concern is the welfare of patients (GPP page 9).'], ['Keeping complete records', 'The first concern is the welfare of patients (GPP page 9).']],
    ['per4-gpp-wha', 'r', 'gpp:5', 'The World Health Assembly resolution on the role of the pharmacist, adopted in May 1994, is:', ['WHA47.12', 'Stated in the background (GPP page 5).'], ['WHA39.27', 'The guidelines name WHA47.12 (GPP page 5).'], ['WHA52.19', 'The guidelines name WHA47.12 (GPP page 5).'], ['WHA60.16', 'The guidelines name WHA47.12 (GPP page 5).']]
  ]
};
