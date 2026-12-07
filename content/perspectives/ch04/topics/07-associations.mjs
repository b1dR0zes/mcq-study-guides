/* 4.7 Professional pharmacy associations. Source: Canvas Module 4 pages "Professional Pharmacy Associations" (citing Pharmacy Times, July 2019) and "Welcome to Module 4" (organization list); RA 10918 Sec. 41 (APO); CMO 25 s.2021 page 14 (PACOP). Other acronym expansions are outside the course files and are labelled so. */
import { PICON as ICON } from '../../../../lib/figures-persp.mjs';

export default {
  slug: 'associations',
  number: '4.7',
  title: 'Professional pharmacy associations',
  pages: 'mod:4',
  intro: { html: 'Professional pharmacy organizations <b>educate, support and unify</b> members, influence and monitor pharmacy legislation, promote research and standardization, and strive to improve patient care. The <b>PPhA</b> is the PRC-accredited professional organization of pharmacists.', page: 'mod:4' },
  quick: [
    {
      type: 'figureGrid',
      id: 'benefits',
      title: 'Professional benefits of membership',
      page: 'mod:4',
      cols: 6,
      items: [
        { svg: ICON.coin, label: 'Grants', value: 'Research grants and scholarships' },
        { svg: ICON.cert, label: 'Conferences', value: 'Fee discounts and priority registration' },
        { svg: ICON.star, label: 'Leadership', value: 'Courses, boards and committees' },
        { svg: ICON.people, label: 'Networking', value: 'Advancement, ideas, job offers' },
        { svg: ICON.doc, label: 'Standards', value: 'Help develop best practices (committees, surveys)' },
        { svg: ICON.megaphone, label: 'News', value: 'Early notice of events, legislation and trends' }
      ],
      caption: 'Simplified icons. Source: Pharmacy Times (July 2019), as quoted on the Canvas page.'
    },
    {
      type: 'table',
      id: 'orgs',
      title: 'Organizations to know (Module 4 list)',
      page: 'mod:4',
      columns: [{ label: 'Acronym' }, { label: 'Stands for', recall: true }, { label: 'Where the name comes from' }],
      rows: [
        ['PPhA', 'Philippine Pharmacists Association, Inc.: the PRC-accredited professional organization of pharmacists; the APO that submitted PhilPSP 2.0', 'Course files (Canvas Module 4)'],
        ['FIP', 'International Pharmaceutical Federation: Statement of Professional Standards (Aug 2014); joint GPP guidelines with WHO', 'Course files (Canvas Module 4)'],
        ['PACOP', 'Philippine Association of Colleges of Pharmacy: the accredited body that gives consultancy visits to pharmacy schools below the national licensure passing average', 'Course files (CMO 25 s.2021 page 14)'],
        ['FAPA', 'Federation of Asian Pharmaceutical Associations', 'Outside the course files'],
        ['AASP', 'Asian Association of Schools of Pharmacy', 'Outside the course files'],
        ['DOHLP', 'Department of Health League of Pharmacists', 'Outside the course files; found only in student notes, not confirmed'],
        ['FJCPPhA', 'Federation of Junior Chapters of the Philippine Pharmacists Association (pharmacy students)', 'Outside the course files'],
        ['YPG', 'Young Pharmacists Group (PPhA affiliate)', 'Outside the course files'],
        ['CPAP', 'Community Pharmacists Association of the Philippines', 'Outside the course files'],
        ['IPAP', 'Industrial Pharmacists Association of the Philippines', 'Outside the course files'],
        ['COSHWELL', 'Cosmetics, Health and Wellness Pharmacists Association, Inc.', 'Outside the course files']
      ]
    },
    {
      type: 'booknote',
      html: 'The Module 4 page lists these organizations to know but expands only PPhA and FIP; PACOP is expanded in CMO 25 s.2021. The other names come from the organizations’ own pages and public sources, not the course files, so they have no quiz questions.',
      page: 'cmo:14'
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Personal benefits listed: building a resume, friendships, communication and presentation skills, feeding a passion, job satisfaction and motivation, serving on a board.', page: 'mod:4' },
        { html: 'RA 10918 allows only one integrated APO; membership in it does not bar joining other pharmacist associations.', page: 'ra:41' },
        { html: 'A Philippine Pharmacy Hymn praises God and celebrates the history of pharmacy in the Philippines (lyrics on the Canvas page).', page: 'mod:4' }
      ]
    }
  ],
  full: [
    {
      id: 'roles',
      title: 'What associations do',
      page: 'mod:4',
      groups: [
        ['Purpose', [['Educate, support and unify members; influence and monitor legislation; promote research and standardization; improve patient care.', 'mod:4']]],
        ['Benefits', [['Professional: grants and scholarships, conference discounts, leadership, networking, best practices, early notice. Personal: resume, friendships, communication skills, passion, job satisfaction, board service.', 'mod:4']]],
        ['PPhA', [['PRC-accredited professional organization; several chapter and affiliate organizations under it, plus international and regional pharmacy organizations.', 'mod:4']]],
        ['Study list', [['Know FIP, PPhA (history timeline and hymn), FAPA, AASP, PACOP, DOHLP, FJCPPHA, YPG, CPAP, IPAP, COSHWELL; and what PIC and APO mean.', 'mod:4']]]
      ]
    }
  ],
  summary: [
    'Associations educate, support and unify members; influence legislation; promote research and standards; improve patient care.',
    'PPhA is the PRC-accredited professional organization of pharmacists (the APO).'
  ],
  rapid: [
    ['PRC-accredited professional organization of pharmacists', 'Philippine Pharmacists Association (PPhA), Inc.', 'mod:4'],
    ['Two professional benefits of membership', 'Any two: grants and scholarships, conference discounts, leadership, networking, best practices, early notice', 'mod:4']
  ],
  questions: [
    ['per4-org-ppha', 'r', 'mod:4', 'The PRC-accredited professional organization of pharmacists in the Philippines is:', ['Philippine Pharmacists Association (PPhA), Inc.', 'Stated on the associations page (Canvas Module 4).'], ['International Pharmaceutical Federation (FIP)', 'FIP is international (Canvas Module 4).'], ['Professional Regulatory Board of Pharmacy', 'The Board regulates; it is not the association (RA 10918 Sec. 6).'], ['Commission on Higher Education', 'CHED is a government agency (Canvas Module 4).']],
    ['per4-org-benefit', 'r', 'mod:4', 'Which is listed as a professional benefit of membership in a pharmacy organization?', ['Access to research grants and scholarships', 'Listed on the associations page (Canvas Module 4).'], ['Exemption from the licensure exam', 'Not listed; the exam is required (RA 10918 Sec. 13).'], ['Automatic renewal of the PIC without CPD', 'Not listed; PIC renewal needs CPD proof (RA 10918 Sec. 20).'], ['Free medicines for life', 'Not listed (Canvas Module 4).']]
  ]
};
