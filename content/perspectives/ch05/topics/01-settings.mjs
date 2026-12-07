/* 5.1 Pharmacy practice settings. Source: Unit 5 Part 1 pages 3 (eight settings), 4 (RA 10918 provisions), 5 (expanded roles); Canvas Module 5 welcome page. */
import { PICON as ICON } from '../../../../lib/figures-persp.mjs';

export default {
  slug: 'settings',
  number: '5.1',
  title: 'Pharmacy practice settings',
  pages: [3, 5],
  intro: { html: 'The Unit 5 slides name <b>eight</b> pharmacy practice settings, two RA 10918 duties that apply in all of them, and five <b>expanded roles</b> of pharmacists.', page: [3, 5] },
  quick: [
    {
      type: 'figureGrid',
      id: 'eight',
      title: 'Eight practice settings',
      page: 3,
      cols: 4,
      items: [
        { svg: ICON.store, label: '1 Community pharmacy', value: '' },
        { svg: ICON.hospital, label: '2 Hospital pharmacy', value: '' },
        { svg: ICON.office, label: '3 Institutional pharmacy', value: '' },
        { svg: ICON.factory, label: '4 Manufacturing/industrial', value: 'including product regulation' },
        { svg: ICON.megaphone, label: '5 Pharmaceutical marketing', value: '' },
        { svg: ICON.school, label: '6 Academe', value: '' },
        { svg: ICON.govt, label: '7 Government agencies', value: 'Regulatory and public health policy: PRC, DOH, FDA, LGU, government hospitals' },
        { svg: ICON.microscope, label: '8 Research', value: 'Drug discovery and development; preclinical and clinical research' }
      ],
      caption: 'Simplified icons.'
    },
    {
      type: 'figureGrid',
      id: 'expanded',
      title: 'Expanded roles of pharmacists',
      page: 5,
      cols: 5,
      items: [
        { svg: ICON.heart, label: 'Pharmaceutical care', value: '5.4' },
        { svg: ICON.hospital, label: 'Clinical pharmacy', value: '5.5' },
        { svg: ICON.chat, label: 'Medication therapy management', value: '5.5' },
        { svg: ICON.coin, label: 'Pharmacoeconomics', value: '5.6' },
        { svg: ICON.chart, label: 'Health technology assessment', value: '5.6' }
      ],
      caption: 'Simplified icons. Numbers show where each is covered.'
    },
    {
      type: 'table',
      id: 'ra-duties',
      title: 'RA 10918 provisions on practice',
      page: 4,
      columns: [{ label: 'Provision' }, { label: 'What it says', recall: true }],
      rows: [
        ['Duty of the pharmacist', 'Ensure all pharmaceutical products conform to standards of safety, quality and efficacy'],
        ['Who heads units', 'Units with functions exclusive to pharmacists (Sec. 4 (a), (b), (c), (d), (i)) are headed and managed by a licensed pharmacist'],
        ['Joint responsibility', 'Owners, managers or pharmacists in charge are jointly responsible for nonconformance']
      ]
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Product regulation is listed under <b>manufacturing/industrial</b> pharmacy; regulatory and public health policy under <b>government agencies</b>.', page: 3 },
        { html: 'Owners and managers share responsibility with the pharmacist in charge for nonconformance.', page: 4 }
      ]
    }
  ],
  full: [
    {
      id: 'list',
      title: 'Settings and provisions',
      page: [3, 5],
      groups: [
        ['Settings', [['Community; hospital; institutional; manufacturing/industrial including product regulation; pharmaceutical marketing; academe; government agencies (PRC, DOH, FDA, LGU, government hospitals); research (drug discovery and development, preclinical and clinical research).', 3]]],
        ['RA 10918', [['Pharmacists of establishments and outlets ensure products conform to safety, quality and efficacy standards; exclusive-function units are headed by licensed pharmacists; owners, managers and pharmacists in charge are jointly responsible.', 4]]],
        ['Expanded roles', [['Pharmaceutical care, clinical pharmacy, pharmacoeconomics, HTA, MTM.', 5]]],
        ['Canvas', [['The welcome page repeats the eight settings and expanded roles and links videos on community, hospital, industry, clinical and future pharmacists.', 'mod:5']]]
      ]
    }
  ],
  summary: [
    'Eight settings: community, hospital, institutional, manufacturing/industrial (with product regulation), marketing, academe, government agencies, research.',
    'Expanded roles: pharmaceutical care, clinical pharmacy, MTM, pharmacoeconomics, HTA.'
  ],
  rapid: [
    ['Eight pharmacy practice settings', 'Community, hospital, institutional, manufacturing/industrial, pharmaceutical marketing, academe, government agencies, research', 3],
    ['Government agencies named under the government setting', 'PRC, DOH, FDA, LGU, government hospitals', 3],
    ['Five expanded roles of pharmacists', 'Pharmaceutical care, clinical pharmacy, pharmacoeconomics, HTA, MTM', 5]
  ],
  questions: [
    ['per5-set-not', 'r', 3, 'Which is NOT one of the eight pharmacy practice settings on the Unit 5 slides?', ['Medical laboratory diagnostics', 'Not on the list (page 3).'], ['Pharmaceutical marketing', 'Setting 5 (page 3).'], ['Academe', 'Setting 6 (page 3).'], ['Institutional pharmacy', 'Setting 3 (page 3).']],
    ['per5-set-reg', 'r', 3, 'On the Unit 5 list, product regulation is included under:', ['Manufacturing/industrial pharmacy', 'Setting 4 includes product regulation (page 3).'], ['Community pharmacy', 'Product regulation is under manufacturing/industrial (page 3).'], ['Academe', 'Product regulation is under manufacturing/industrial (page 3).'], ['Pharmaceutical marketing', 'Product regulation is under manufacturing/industrial (page 3).']],
    ['per5-set-gov', 'r', 3, 'Which agencies are named under the government setting (regulatory and public health policy)?', ['PRC, DOH, FDA, LGU and government hospitals', 'Listed on the slide (page 3).'], ['WHO, FIP and PPhA', 'Not named for this setting (page 3).'], ['CHED, DepEd and TESDA', 'Not named for this setting (page 3).'], ['PhilHealth only', 'Not named for this setting (page 3).']],
    ['per5-set-joint', 'r', 4, 'Under the RA 10918 provisions on the Unit 5 slides, who is held jointly responsible for nonconformance with product standards?', ['Owners, managers or pharmacists in charge of the establishment', 'Stated on the slide (page 4).'], ['Only the FDA inspector', 'The slide names owners, managers and pharmacists in charge (page 4).'], ['Only the prescribing physician', 'The slide names owners, managers and pharmacists in charge (page 4).'], ['The patient', 'The slide names owners, managers and pharmacists in charge (page 4).']],
    ['per5-set-exp', 'r', 5, 'Which is listed among the expanded roles of pharmacists?', ['Health technology assessment', 'Listed with pharmaceutical care, clinical pharmacy, pharmacoeconomics and MTM (page 5).'], ['Surgical assistance', 'Not listed (page 5).'], ['Medical diagnosis', 'Not listed (page 5).'], ['Hospital administration', 'Not listed (page 5).']]
  ]
};
