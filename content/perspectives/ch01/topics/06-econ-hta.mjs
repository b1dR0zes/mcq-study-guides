/* 1.6 Pharmacoeconomics and HTA. Source: Unit 1C pages 23 (value for money; four criteria plus economic evaluation; health economics), 24 (pharmacoeconomics definition), 25 (analysis), 26 (HTA definition), 27 (four kinds of health technology), 28 (bridge between evidence and policy), 29 (RA 11223). */
import { PICON as ICON } from '../../../../lib/figures-persp.mjs';

export default {
  slug: 'econ-hta',
  number: '1.6',
  title: 'Pharmacoeconomics and HTA',
  pages: [23, 29],
  intro: { html: 'Choosing a medicine weighs <b>efficacy, safety, purity and stability</b>, plus <b>economic evaluation</b> (value for money). <b>Pharmacoeconomics</b> balances costs and benefits; <b>HTA</b> evaluates health technologies and is called “the bridge between evidence and policy making”.', page: [23, 28] },
  quick: [
    {
      type: 'figureGrid',
      id: 'tech',
      title: 'What counts as health technology',
      page: 27,
      cols: 4,
      items: [
        { svg: ICON.capsule, label: '1. Products', value: 'Medicines (including biologics), medical devices, equipment, supplies' },
        { svg: ICON.hospital, label: '2. Procedures', value: 'Medical and surgical procedures' },
        { svg: ICON.megaphone, label: '3. Programmes', value: 'Public health programmes and support systems' },
        { svg: ICON.office, label: '4. Systems', value: 'Organisational and managerial systems' }
      ],
      caption: 'Simplified icons. Used in prevention, screening, diagnosis, treatment and rehabilitation.'
    },
    {
      type: 'table',
      id: 'terms',
      title: 'Health economics terms',
      page: [23, 28],
      columns: [{ label: 'Term' }, { label: 'Meaning on the slides', recall: true }],
      rows: [
        ['Health economics', 'Decisions on the most efficient use of limited resources for health care'],
        ['Pharmacoeconomics', 'Branch of health economics balancing costs and benefits of an intervention; maximizes value to patients, payers and society through data-driven decisions'],
        ['Pharmacoeconomic analysis', 'Finds the most cost-effective interventions; relates cost differences to benefit differences for a hypothetical group (e.g., 1000 patients)'],
        ['HTA', 'Systematic evaluation of health technologies to (1) solve a health problem and (2) improve quality of life and outcomes; multidisciplinary (social, economic, organizational, ethical issues)'],
        ['Purpose of HTA', 'To inform technology-related policymaking: the bridge between evidence and policy making']
      ]
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'The four criteria are <b>efficacy, safety, purity and stability</b>; economic evaluation is added on top.', page: 23 },
        { html: 'The slides send you to <b>RA 11223</b>, the Universal Health Care Act, for more on HTA.', page: 29 }
      ]
    }
  ],
  full: [
    {
      id: 'econ',
      title: 'Pharmacoeconomics',
      page: [23, 25],
      groups: [['Value for money', [['Four criteria (efficacy, safety, purity, stability) plus economic evaluation; health economics and limited resources.', 23], ['Definition of pharmacoeconomics.', 24], ['Analysis finds the most cost-effective interventions (e.g., per 1000 patients).', 25]]]]
    },
    {
      id: 'hta',
      title: 'Health technology assessment',
      page: [26, 29],
      groups: [['HTA', [['Definition and two aims.', 26], ['Four kinds of health technology.', 27], ['Bridge between evidence and policy making.', 28], ['RA 11223, Universal Health Care Act.', 29]]]]
    }
  ],
  summary: [
    'Medicine selection: efficacy, safety, purity, stability, plus economic evaluation.',
    'Pharmacoeconomics: costs vs benefits to maximize value; analysis finds the most cost-effective option.',
    'HTA: evaluates technologies (products, procedures, programmes, systems); bridge between evidence and policy; see RA 11223.'
  ],
  rapid: [
    ['Four criteria for selecting a medicine', 'Efficacy, safety, purity, stability', 23],
    ['HTA is sometimes called', '“The bridge between evidence and policy making”', 28],
    ['Law the slides cite for HTA', 'RA 11223, Universal Health Care Act', 29]
  ],
  questions: [
    ['per1-eh-crit', 'r', 23, 'Which is NOT one of the four main criteria in selecting a medicine?', ['Popularity', 'The four are efficacy, safety, purity and stability (page 23).'], ['Efficacy', 'One of the four (page 23).'], ['Purity', 'One of the four (page 23).'], ['Stability', 'One of the four (page 23).']],
    ['per1-eh-bridge', 'r', 28, 'HTA is sometimes called:', ['The bridge between evidence and policy making', 'Stated on the slide (page 28).'], ['The heart of the health care system', 'The Seven Star article says that of pharmacy (Seven Star page 3).'], ['The art and science of dispensing', 'That describes pharmacy (page 4).'], ['Value for money', 'That heads the pharmacoeconomics slide (page 23).']],
    ['per1-eh-pe', 'r', 24, 'Pharmacoeconomics is a branch of:', ['Health economics', 'Stated on the slide (page 24).'], ['Pharmacognosy', 'The slide says health economics (page 24).'], ['Medicinal chemistry', 'The slide says health economics (page 24).'], ['Pharmaceutical marketing', 'The slide says health economics (page 24).']],
    ['per1-eh-tech', 'r', 27, 'Which is included in “health technology”?', ['Organisational and managerial systems', 'Listed as item 4 (page 27).'], ['Hospital parking fees', 'Not listed (page 27).'], ['Drug advertising budgets', 'Not listed (page 27).'], ['Private insurance profits', 'Not listed (page 27).']],
    ['per1-eh-11223', 'r', 29, 'Health technology assessment in the Philippines is covered by which law?', ['RA 11223, Universal Health Care Act', 'Stated on the slide (page 29).'], ['RA 11469, Bayanihan to Heal as One Act', 'That is the COVID-19 emergency law (page 14).'], ['RA 10912, CPD Act', 'That is about CPD (Unit 3 page 40).'], ['RA 9502', 'RA 9502 defines herbal or traditional drugs (Canvas Module 6).']]
  ]
};
