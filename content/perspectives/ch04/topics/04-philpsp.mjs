/* 4.4 PhilPSP. Source: PhilPSP slides pages 1–8; PhilPSP 2.0 (PRBP Res. No. 88 s.2025) pages 1–5; Canvas Module 4 PhilPSP page. */
import { PICON as ICON } from '../../../../lib/figures-persp.mjs';

export default {
  slug: 'philpsp',
  number: '4.4',
  title: 'Philippine Practice Standards for Pharmacists',
  pages: 'psp:1-8',
  intro: { html: 'The <b>PhilPSP</b> is the national framework of quality standards for pharmacy practice, formulated by the APO (PPhA) and approved by the Board. The first edition came out in <b>2015</b>; <b>PhilPSP 2.0</b> was adopted in <b>2025</b>.', page: 'pspb:4' },
  quick: [
    {
      type: 'figureGrid',
      id: 'cc-slides',
      title: 'Six core competency standards (PhilPSP slides)',
      page: 'psp:4',
      cols: 6,
      items: [
        { svg: ICON.law, label: '1', value: 'Practices in a professional, legal and ethical manner' },
        { svg: ICON.heart, label: '2', value: 'Places client’s/patient’s welfare at the center of practice' },
        { svg: ICON.star, label: '3', value: 'Demonstrates leadership and management skills' },
        { svg: ICON.chat, label: '4', value: 'Demonstrates cultural competence and effective communication' },
        { svg: ICON.team, label: '5', value: 'Engages in interprofessional collaboration' },
        { svg: ICON.book, label: '6', value: 'Commits oneself to continuing professional development' }
      ],
      caption: 'Simplified icons.'
    },
    {
      type: 'table',
      id: 'areas',
      title: 'Five practice areas: two versions',
      page: 'pspb:4',
      columns: [{ label: '#' }, { label: 'PhilPSP slides (2015)', recall: true }, { label: 'PhilPSP 2.0 (2025)', recall: true }],
      rows: [
        ['1', 'Academic pharmacy', 'Academic Pharmacy (AP)'],
        ['2', 'Regulatory pharmacy', 'Industrial Pharmacy (IP)'],
        ['3', 'Manufacturing pharmacy', 'Community and Institutional Pharmacy (CIP)'],
        ['4', 'Community, hospital and institutional pharmacy', 'Hospital Pharmacy (HP)'],
        ['5', 'Public health pharmacy', 'Public Health Pharmacy (PHP)']
      ]
    },
    {
      type: 'table',
      id: 'cc2',
      title: 'PhilPSP 2.0 Common Competency (CC) standards',
      page: 'pspb:4-5',
      columns: [{ label: 'Standard' }, { label: 'Statement', recall: true }],
      rows: [
        ['CC 1', 'Places the client’s and the patient’s welfare at the center of practice'],
        ['CC 2', 'Practices in an ethical, legal and professional manner'],
        ['CC 3', 'Displays leadership, management and entrepreneurial skills']
      ]
    },
    {
      type: 'table',
      id: 'functions',
      title: 'Functions by practice area (PhilPSP slides)',
      page: 'psp:5-8',
      columns: [{ label: 'Area' }, { label: 'Functions', recall: true }],
      rows: [
        ['Academic', 'Prepares students; contributes research; shares expertise with the community; enriches teaching with training and practice experience'],
        ['Regulatory', 'Represents the organization to regulatory authorities; coordinates regulatory-related marketing; helps develop regulatory guidelines; ensures quality regulatory documentation; ensures health vigilance compliance'],
        ['Manufacturing', 'Quality management system; product life cycle management; adequate premises and equipment; health vigilance programs'],
        ['Community, hospital, institutional', 'Provides quality medicines; compounds for quality, safety and efficacy; counsels on safe, judicious use; patient safety and health promotion; business sustainability'],
        ['Public health', 'Identifies population needs and interventions; supports health-protecting activities; helps develop policy; adds to the evidence base through research; clinical governance and quality improvement']
      ]
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'The Canvas page lists the five 2015 areas (regulatory and manufacturing). PhilPSP 2.0 lists <b>Industrial</b>, <b>Community &amp; Institutional</b> and <b>Hospital</b> as separate areas, and no regulatory area.', page: 'pspb:4' },
        { html: 'Common Competency standards apply to <b>all</b> practicing Filipino pharmacists, whatever the practice area.', page: 'pspb:4' }
      ]
    }
  ],
  full: [
    {
      id: 'slides',
      title: 'PhilPSP slides',
      page: 'psp:1-8',
      groups: [
        ['Philosophy', [['From the Joint FIP/WHO GPP guidelines (2011): the mission is to contribute to health improvement and help patients make the best use of their medicine; six components (see 4.5).', 'psp:1-2']]],
        ['GPP', [['Definition and four requirements of GPP (see 4.5).', 'psp:3']]],
        ['Competencies and areas', [['Six core competency standards; five practice areas.', 'psp:4']]],
        ['Area functions', [['Academic and regulatory.', 'psp:5-6'], ['Manufacturing; community, hospital and institutional.', 'psp:7'], ['Public health.', 'psp:8']]]
      ]
    },
    {
      id: 'v2',
      title: 'PhilPSP 2.0 (2025)',
      page: 'pspb:1-5',
      groups: [
        ['Adoption', [['PRBP Resolution No. 88, series of 2025, adopts PhilPSP 2.0 as the official national framework, for compliance of all registered and licensed pharmacists. Done 17 October 2025.', 'pspb:1-2'], ['Submitted by the PPhA, the incumbent accredited integrated professional organization (AIPO).', 'pspb:1']]],
        ['Development', [['PhilPSP 1.0 came out in 2015. A Technical Working Group drafted 2.0; online consultation October 2024, face-to-face consultation November 2024, expert review December 2024 to March 2025; approved by the PPhA Board August 2025.', 'pspb:3-4']]],
        ['Structure', [['Common Competency standards for all pharmacists, plus standards for five areas: AP, IP, CIP, HP, PHP.', 'pspb:4'], ['CC 1: welfare at the center; CC 2: ethical, legal, professional; CC 3: leadership, management, entrepreneurial skills.', 'pspb:4-5']]]
      ]
    },
    {
      id: 'canvas',
      title: 'Canvas page',
      page: 'mod:4',
      groups: [['PhilPSP page', [['Developed by the PPhA with a TWG, a validation team and other stakeholders; covers academic, regulatory, manufacturing, community/hospital/institutional and public health pharmacy (2015).', 'mod:4']]]]
    }
  ],
  summary: [
    'PhilPSP: national quality framework, formulated by the APO (PPhA), approved by the Board. 1.0 in 2015; 2.0 adopted by PRBP Res. No. 88 s.2025.',
    'Slides: six core competencies; five areas: academic, regulatory, manufacturing, community/hospital/institutional, public health.',
    'PhilPSP 2.0 areas: AP, IP, CIP, HP, PHP. CC 1 welfare, CC 2 ethical-legal-professional, CC 3 leadership-management-entrepreneurial.'
  ],
  rapid: [
    ['Who formulates the PhilPSP?', 'The APO (PPhA), approved by the Board', 'pspb:4'],
    ['Five practice areas in PhilPSP 2.0', 'Academic, Industrial, Community & Institutional, Hospital, Public Health', 'pspb:4'],
    ['Resolution adopting PhilPSP 2.0', 'PRBP Resolution No. 88, series of 2025', 'pspb:1'],
    ['CC 3 in PhilPSP 2.0', 'Displays leadership, management and entrepreneurial skills', 'pspb:5'],
    ['Core competency 6 on the PhilPSP slides', 'Commits oneself to continuing professional development', 'psp:4']
  ],
  questions: [
    ['per4-psp-areas2', 'r', 'pspb:4', 'PhilPSP 2.0 sets standards for five practice areas. Which list matches it?', ['Academic, Industrial, Community & Institutional, Hospital, Public Health', 'Stated in the preface (PhilPSP 2.0 page 4).'], ['Academic, Regulatory, Manufacturing, Community/Hospital/Institutional, Public Health', 'That is the 2015 list on the slides (PhilPSP slides page 4).'], ['Community, Hospital, Clinical, Industrial, Academic', 'Not the 2.0 list (PhilPSP 2.0 page 4).'], ['Retail, Wholesale, Hospital, Government, Research', 'Not the 2.0 list (PhilPSP 2.0 page 4).']],
    ['per4-psp-areas1', 'r', 'psp:4', 'On the PhilPSP slides, which is one of the five practice areas?', ['Regulatory pharmacy', 'Area 2 on the slide (PhilPSP slides page 4).'], ['Clinical research pharmacy', 'Not one of the five (PhilPSP slides page 4).'], ['Veterinary pharmacy', 'Not one of the five (PhilPSP slides page 4).'], ['Nuclear pharmacy', 'Not one of the five (PhilPSP slides page 4).']],
    ['per4-psp-cc1', 'r', 'pspb:4', 'In PhilPSP 2.0, Common Competency Standard No. 1 is:', ['Places the client’s and the patient’s welfare at the center of practice', 'Stated as CC 1 (PhilPSP 2.0 page 4).'], ['Practices in an ethical, legal and professional manner', 'That is CC 2 (PhilPSP 2.0 page 5).'], ['Displays leadership, management and entrepreneurial skills', 'That is CC 3 (PhilPSP 2.0 page 5).'], ['Commits oneself to continuing professional development', 'That is competency 6 on the older slides (PhilPSP slides page 4).']],
    ['per4-psp-who', 'r', 'pspb:4', 'The PhilPSP is formulated by ____ and approved by ____.', ['The APO (PPhA); the Professional Regulatory Board of Pharmacy', 'Stated in the preface (PhilPSP 2.0 page 4).'], ['The FDA; the DOH', 'The preface names the APO and the Board (PhilPSP 2.0 page 4).'], ['CHED; the PRC', 'The preface names the APO and the Board (PhilPSP 2.0 page 4).'], ['FIP; WHO', 'FIP/WHO wrote the GPP guidelines, not the PhilPSP (PhilPSP 2.0 page 4).']],
    ['per4-psp-mfg', 'r', 'psp:7', 'Participating in a quality management system and product life cycle management are functions in which PhilPSP area?', ['Manufacturing pharmacy', 'Stated on the slide (PhilPSP slides page 7).'], ['Academic pharmacy', 'Academic functions are teaching, research, sharing expertise (PhilPSP slides page 5).'], ['Public health pharmacy', 'Public health functions concern population needs and policy (PhilPSP slides page 8).'], ['Regulatory pharmacy', 'Regulatory functions concern regulatory authorities and documentation (PhilPSP slides page 5).']],
    ['per4-psp-res', 'r', 'pspb:1', 'PhilPSP 2.0 was adopted through:', ['PRBP Resolution No. 88, series of 2025', 'Stated on the resolution (PhilPSP 2.0 page 1).'], ['PRBP Resolution No. 23, series of 2021', 'That resolution promulgated the Code of Ethics (Code of Ethics p. 1).'], ['CMO No. 25, series of 2021', 'That is the CHED curriculum order (Unit 3 page 13).'], ['RA 10912', 'RA 10912 is the CPD Act (Unit 4 page 2).']]
  ]
};
