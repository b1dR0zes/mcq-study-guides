/* 5.6 Pharmacoeconomics and HTA. Source: Unit 5 Part 2 pages 20–22 (pharmacoeconomics), 23 (RA 11223), 24–27 (HTA per WHO and RA 11223). */
import { PICON as ICON } from '../../../../lib/figures-persp.mjs';

export default {
  slug: 'econ-hta',
  number: '5.6',
  title: 'Pharmacoeconomics and HTA',
  pages: 'partb:20-27',
  intro: { html: 'Pharmacoeconomics is about <b>value for money</b>: health economics decides the most efficient use of limited resources. <b>Health technology assessment</b> (HTA) evaluates health technologies to <b>inform policy</b>; it is called “the bridge between evidence and policy making”.', page: 'partb:21-27' },
  quick: [
    {
      type: 'figureGrid',
      id: 'criteria',
      title: 'Selecting and using a medicine: criteria',
      page: 'partb:21',
      cols: 5,
      items: [
        { svg: ICON.target, label: 'Efficacy', value: '' },
        { svg: ICON.shield, label: 'Safety', value: '' },
        { svg: ICON.drop, label: 'Purity', value: '' },
        { svg: ICON.vial, label: 'Stability', value: '' },
        { svg: ICON.coin, label: 'Economic evaluation', value: '' }
      ],
      caption: 'Simplified icons. The slide names four main criteria, then adds economic evaluation.'
    },
    {
      type: 'figureGrid',
      id: 'tech',
      title: 'What counts as health technology',
      page: 'partb:26',
      cols: 5,
      items: [
        { svg: ICON.capsule, label: 'Medicinal products', value: 'Medicines, including biologics' },
        { svg: ICON.syringe, label: 'Devices', value: 'Medical devices, equipment, supplies' },
        { svg: ICON.hospital, label: 'Procedures', value: 'Medical and surgical procedures' },
        { svg: ICON.people, label: 'Public health', value: 'Programmes and support systems' },
        { svg: ICON.office, label: 'Organisation', value: 'Organisational and managerial systems' }
      ],
      caption: 'Simplified icons. Used in prevention, screening, diagnosis, treatment and rehabilitation.'
    },
    {
      type: 'table',
      id: 'defs',
      title: 'Definitions',
      page: 'partb:21-27',
      columns: [{ label: 'Term' }, { label: 'On the slides', recall: true }],
      rows: [
        ['Health economics', 'Making decisions on the most efficient use of limited resources for health care'],
        ['Pharmacoeconomic analysis', 'Identifies the most cost-effective interventions; can compare cost and benefit differences of two treatments for a hypothetical group (e.g. 1000 patients)'],
        ['HTA (WHO)', 'Systematic evaluation of properties, effects and/or impacts of health technology; multidisciplinary; social, economic, organizational and ethical issues; main purpose: inform policy decisions'],
        ['Health technology (WHO)', 'Application of organized knowledge and skills as medicines, devices, vaccines, procedures and systems to solve a health problem and improve quality of life'],
        ['HTA (RA 11223)', 'Evaluation of health-related technologies to solve a health problem and improve quality of lives and health outcomes']
      ]
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'The HTA reference law on these slides is <b>RA 11223</b>, the Universal Health Care Act.', page: 'partb:23-25' },
        { html: 'Hypothetical group size in the example: <b>1000 patients</b>.', page: 'partb:22' }
      ]
    }
  ],
  full: [
    {
      id: 'econ',
      title: 'Pharmacoeconomics',
      page: 'partb:20-22',
      groups: [
        ['Value for money', [['Title slide.', 'partb:20'], ['Four main criteria: efficacy, safety, purity, stability; plus economic evaluation. Health economics: efficient use of limited resources.', 'partb:21']]],
        ['Analysis', [['Finds the most cost-effective interventions; compares cost and benefit differences for a hypothetical group such as 1000 patients, using reported rates of beneficial and adverse events.', 'partb:22']]]
      ]
    },
    {
      id: 'hta',
      title: 'Health technology assessment',
      page: 'partb:23-27',
      groups: [
        ['Law', [['RA 11223, Universal Health Care Act.', 'partb:23']]],
        ['Definitions', [['WHO definition of HTA and of health technology.', 'partb:24'], ['RA 11223 definition (multidisciplinary; social, economic, organizational, ethical issues).', 'partb:25']]],
        ['Scope and purpose', [['Five kinds of health technology.', 'partb:26'], ['Main purpose: inform technology-related policymaking; “the bridge between evidence and policy making”.', 'partb:27']]]
      ]
    }
  ],
  summary: [
    'Medicine selection: efficacy, safety, purity, stability, plus economic evaluation. Health economics = efficient use of limited resources.',
    'Pharmacoeconomic analysis finds the most cost-effective intervention (e.g. per 1000 hypothetical patients).',
    'HTA: systematic, multidisciplinary evaluation of health technology to inform policy; “bridge between evidence and policy making”; RA 11223.'
  ],
  rapid: [
    ['Four main criteria for selecting and using a medicine', 'Efficacy, safety, purity, stability (plus economic evaluation)', 'partb:21'],
    ['Main purpose of HTA', 'To inform technology-related policymaking in health care', 'partb:27'],
    ['HTA nickname', '“The bridge between evidence and policy making”', 'partb:27'],
    ['Law cited for HTA', 'RA 11223, Universal Health Care Act', 'partb:23']
  ],
  questions: [
    ['per5-eh-crit', 'r', 'partb:21', 'The four main criteria in selecting and using a medicine, before economic evaluation, are:', ['Efficacy, safety, purity and stability', 'Stated on the slide (Unit 5 Part 2 page 21).'], ['Price, brand, color and taste', 'Not the criteria on the slide (Unit 5 Part 2 page 21).'], ['Availability, cost, packaging and advertising', 'Not the criteria on the slide (Unit 5 Part 2 page 21).'], ['Solubility, potency, absorbability and toxicity', 'Those are lead compound features (Unit 5 Part 3 page 17).']],
    ['per5-eh-purpose', 'r', 'partb:27', 'The main purpose of HTA is to:', ['Inform technology-related policymaking in health care', 'Stated on the slide (Unit 5 Part 2 page 27).'], ['Set the retail prices of medicines', 'The slide says inform policymaking (Unit 5 Part 2 page 27).'], ['License pharmacists', 'The slide says inform policymaking (Unit 5 Part 2 page 27).'], ['Replace clinical trials', 'The slide says inform policymaking (Unit 5 Part 2 page 27).']],
    ['per5-eh-bridge', 'r', 'partb:27', 'HTA is sometimes called:', ['The bridge between evidence and policy making', 'Stated on the slide (Unit 5 Part 2 page 27).'], ['The heart of the profession', 'The Canvas GPP page says that of GPP (Canvas Module 4).'], ['The patient’s bill of rights', 'Not HTA (Unit 5 Part 2 page 27).'], ['Value for money', 'That heads the pharmacoeconomics slide (Unit 5 Part 2 page 21).']],
    ['per5-eh-tech', 'r', 'partb:26', 'Which is listed as a kind of health technology?', ['Organisational and managerial systems', 'Listed on the slide (Unit 5 Part 2 page 26).'], ['Hospital parking lots', 'Not listed (Unit 5 Part 2 page 26).'], ['Pharmacy hymns', 'Not listed (Unit 5 Part 2 page 26).'], ['Insurance premiums', 'Not listed (Unit 5 Part 2 page 26).']],
    ['per5-eh-econ', 'r', 'partb:22', 'Pharmacoeconomic analysis is used to:', ['Identify the most cost-effective interventions', 'Stated on the slide (Unit 5 Part 2 page 22).'], ['Approve new drug applications', 'Not on the slide (Unit 5 Part 2 page 22).'], ['Write prescriptions', 'Not on the slide (Unit 5 Part 2 page 22).'], ['Design drug labels', 'Not on the slide (Unit 5 Part 2 page 22).']]
  ]
};
