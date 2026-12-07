/* 3.2 Drivers of reform and the new BS Pharmacy program. Source: Unit 3 pages 8 (drivers), 9 (CMO 46), 10 (K-12 figure), 11 (proposed PSG inputs), 12 (changing role figure), 13 (PSG, CMO 25 s.2021), 14 (program outcomes), 15–16 (needs-based model and its bases). */
import { PICON as ICON } from '../../../../lib/figures-persp.mjs';

export default {
  slug: 'reform',
  number: '3.2',
  title: 'Drivers of reform and the new BS Pharmacy program',
  pages: [8, 16],
  intro: { html: 'Four drivers pushed reform: national education policy (<b>CMO 46 s.2012</b>, PQF), global and ASEAN harmonization (<b>CMO 55</b>), <b>RA 10918</b> and <b>FIPed</b>. The result is the BS Pharmacy <b>PSG</b> effective <b>2018</b> (<b>CMO 25 s.2021</b>): at least four years and a <b>1200-hour</b> internship in the 4th year.', page: [8, 13] },
  quick: [
    {
      type: 'table',
      id: 'drivers',
      title: 'The drivers of reform',
      page: 8,
      columns: [{ label: 'Driver' }, { label: 'Items', recall: true }],
      rows: [
        ['1 National policy on education reforms', 'CMO 46 series 2012; PQF'],
        ['2 Global and ASEAN harmonization', 'CMO 55'],
        ['3 Law', 'RA 10918'],
        ['4 FIP', 'FIPed']
      ]
    },
    {
      type: 'table',
      id: 'role',
      title: 'The changing role of the pharmacist',
      page: 12,
      columns: [{ label: 'Pharmacy 1960s' }, { label: 'Clinical pharmacy today', recall: true }],
      rows: [
        ['Drug product', 'Therapeutics'],
        ['Pharmacy', 'Bedside'],
        ['Solo', 'Team'],
        ['Dispenser', 'Caregiver'],
        ['Knowledge', 'Information'],
        ['As ordered', 'As best prescribed']
      ]
    },
    {
      type: 'figureGrid',
      id: 'psg',
      title: 'New BS Pharmacy program (PSG, CMO 25 s.2021, effective 2018)',
      page: 13,
      cols: 4,
      items: [
        { svg: ICON.grad, label: 'Length', value: 'At least 4 years (8 semesters)' },
        { svg: ICON.book, label: 'General education', value: '36 units, relevant to pharmacy' },
        { svg: ICON.flask, label: 'Foundation courses', value: 'Pharmaceutical chemistry, pharmaceutics, life sciences' },
        { svg: ICON.hospital, label: 'Internship', value: '1200 hours in the 4th year' }
      ],
      caption: 'Simplified icons.'
    },
    {
      type: 'figureGrid',
      id: 'outcomes',
      title: 'Program outcomes',
      page: 14,
      cols: 5,
      items: [
        { svg: ICON.law, label: 'Practice', value: 'In a professional and ethical manner' },
        { svg: ICON.heart, label: 'Care', value: 'Provide pharmaceutical care' },
        { svg: ICON.microscope, label: 'Research', value: 'Conduct relevant research and disseminate findings' },
        { svg: ICON.coin, label: 'Manage', value: 'Apply managerial and entrepreneurial skills' },
        { svg: ICON.chat, label: 'Communicate', value: 'Communicate and facilitate learning effectively' }
      ],
      caption: 'Simplified icons.'
    },
    {
      type: 'table',
      id: 'bases',
      title: 'The program is based on',
      page: [15, 16],
      columns: [{ label: '#' }, { label: 'Basis', recall: true }],
      rows: [
        ['Model', 'Needs-based professional education model, patterned after FIP (2012 FIP Global Pharmacy Workforce Report)'],
        ['1', 'Needs of professional practice and Filipino society'],
        ['2', 'Scope of practice in Section 4, Article 1 of RA 10918'],
        ['3', 'Philippine Qualifications Framework (PQF)'],
        ['4', 'Philippine Practice Standards for Pharmacists (PhilPSP)'],
        ['5', 'Other international professional competency standards']
      ]
    },
    {
      type: 'hook',
      items: ['CMO numbers: <b>46</b> (2012) quality assurance → <b>55</b> harmonization → <b>104</b> (2017) internationalization → <b>25</b> (2021) the BS Pharmacy PSG.']
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'CMO 25 is series <b>2021</b>, but the program is <b>effective 2018</b>.', page: 13 },
        { html: 'CMO 46 (2012) is <b>OBE-QA</b> and <b>typology-based QA</b>.', page: 9 }
      ]
    }
  ],
  full: [
    {
      id: 'drivers-notes',
      title: 'Drivers and inputs',
      page: [8, 11],
      groups: [
        ['Drivers', [['National education policy (CMO 46 s.2012, PQF); global and ASEAN harmonization (CMO 55); RA 10918; FIPed.', 8]]],
        ['CMO 46', [['Policy standard on quality assurance of Philippine higher education through outcomes-based and typology-based QA.', 9]]],
        ['K-12', [['Game changer 1: K-12 reform. Kindergarten 1 year, elementary 6 years, junior high 4 years, senior high 2 years, then tertiary.', 10]]],
        ['Proposed PSG', [['A consultative process with inputs from RA 10918; CMO 104 s.2017 (policy framework and strategies on internationalization of Philippine higher education); PPhA; PACOP; FIP; PhilPSP.', 11]]]
      ]
    },
    {
      id: 'program',
      title: 'The new program',
      page: [12, 16],
      groups: [
        ['Should address', [['The changing role: from 1960s drug product, solo dispenser, “as ordered”, to today’s therapeutics, bedside, team caregiver, “as best prescribed”.', 12]]],
        ['PSG', [['Effective 2018 (CMO 25 s.2021): at least 4 years; GE 36 units; foundation courses; 1200-hour internship in the 4th year.', 13]]],
        ['Outcomes and model', [['Five program outcomes.', 14], ['Needs-based model after FIP’s 2012 Global Pharmacy Workforce Report.', 15], ['Five bases of the program.', 16]]]
      ]
    }
  ],
  summary: [
    'Drivers: CMO 46 s.2012 and PQF; ASEAN harmonization (CMO 55); RA 10918; FIPed.',
    'PSG (CMO 25 s.2021), effective 2018: ≥4 years (8 semesters), GE 36 units, 1200-hour internship in 4th year.',
    'Outcomes: professional and ethical practice, pharmaceutical care, research, management and entrepreneurship, communication.',
    'Role shift: drug product → therapeutics; solo → team; dispenser → caregiver; as ordered → as best prescribed.'
  ],
  rapid: [
    ['CMO that sets the BS Pharmacy PSG', 'CMO 25 series 2021 (effective 2018)', 13],
    ['Internship hours in the BS Pharmacy program', '1200 hours in the 4th year', 13],
    ['General education units', '36 units', 13],
    ['CMO on OBE and typology-based QA', 'CMO 46 series 2012', 9],
    ['Report the needs-based model follows', '2012 FIP Global Pharmacy Workforce Report', 15],
    ['1960s “as ordered” became today’s…', '“As best prescribed”', 12]
  ],
  questions: [
    ['per3-rf-cmo25', 'r', 13, 'The Policies, Standards and Guidelines for the new BS Pharmacy program are in:', ['CMO 25 series 2021', 'Stated on the slide (page 13).'], ['CMO 46 series 2012', 'CMO 46 is on quality assurance (page 9).'], ['CMO 104 series 2017', 'CMO 104 is on internationalization (page 11).'], ['CMO 55', 'CMO 55 is under ASEAN harmonization (page 8).']],
    ['per3-rf-intern', 'r', 13, 'The new BS Pharmacy program requires an internship of:', ['1200 hours in the 4th year', 'Stated on the slide (page 13).'], ['2000 hours in the 5th year', 'The program is 4 years with 1200 hours (page 13).'], ['256 hours in the 3rd year', '256 hours is the low end in Asia (page 7).'], ['600 hours in the summer', 'The slide says 1200 hours in the 4th year (page 13).']],
    ['per3-rf-ge', 'r', 13, 'How many units of general education courses are in the new BS Pharmacy program?', ['36 units', 'Stated on the slide (page 13).'], ['24 units', 'The slide says 36 (page 13).'], ['48 units', 'The slide says 36 (page 13).'], ['60 units', 'The slide says 36 (page 13).']],
    ['per3-rf-cmo46', 'r', 9, 'CMO 46 (2012) is a policy standard on quality assurance through:', ['Outcomes-based and typology-based QA', 'Stated on the slide (page 9).'], ['Licensure-based and board-based QA', 'The slide says outcomes-based and typology-based (page 9).'], ['Internship-based QA only', 'The slide says outcomes-based and typology-based (page 9).'], ['Research-based QA only', 'The slide says outcomes-based and typology-based (page 9).']],
    ['per3-rf-drivers', 'r', 8, 'Which is listed as a driver of reform under global and ASEAN harmonization?', ['CMO 55', 'Stated on the slide (page 8).'], ['CMO 46 s.2012', 'CMO 46 is under national policy on education reforms (page 8).'], ['RA 10912', 'Not on the drivers slide (page 8).'], ['PhilHealth', 'Not on the drivers slide (page 8).']],
    ['per3-rf-role', 'r', 12, 'On “the changing role of the pharmacist”, the 1960s “dispenser” became today’s:', ['Caregiver', 'Shown on the figure (page 12).'], ['Manufacturer', 'Not on the figure (page 12).'], ['Salesperson', 'Not on the figure (page 12).'], ['Regulator', 'Not on the figure (page 12).']],
    ['per3-rf-outcome', 'r', 14, 'Which is one of the program outcomes of the BS Pharmacy program?', ['Apply managerial and entrepreneurial skills', 'Listed on the slide (page 14).'], ['Perform surgery', 'Not listed (page 14).'], ['Diagnose diseases', 'Not listed (page 14).'], ['Set drug prices', 'Not listed (page 14).']],
    ['per3-rf-model', 'r', 15, 'The BS Pharmacy program follows a needs-based professional education model patterned after:', ['FIP, published in the 2012 FIP Global Pharmacy Workforce Report', 'Stated on the slide (page 15).'], ['The WHO Revised Drug Strategy of 1986', 'Not on the slide (page 15).'], ['The 1960s US curriculum', 'Not on the slide (page 15).'], ['The K-12 reform', 'K-12 is a separate game changer (page 10).']],
    ['per3-rf-basis', 'r', 16, 'Which is one of the five bases of the BS Pharmacy program?', ['The Philippine Qualifications Framework (PQF)', 'Basis 3 (page 16).'], ['The hospital formulary', 'Not a basis (page 16).'], ['The Generics Act', 'Not a basis (page 16).'], ['The Pharmacy Hymn', 'Not a basis (page 16).']]
  ]
};
