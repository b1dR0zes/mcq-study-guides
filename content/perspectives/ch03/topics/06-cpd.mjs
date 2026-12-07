/* 3.6 Continuing professional development. Source: Unit 3 pages 40–41 (RA 10912 title and declaration of policy); RA 10918 Secs. 3 (d), 8 (l), 20 (PIC renewal); GPP Role 3. */
import { PICON as ICON } from '../../../../lib/figures-persp.mjs';

export default {
  slug: 'cpd',
  number: '3.6',
  title: 'Continuing professional development',
  pages: [40, 41],
  intro: { html: '<b>RA 10912</b>, the Continuing Professional Development Act of 2016, mandates and strengthens CPD for <b>all regulated professions</b> and creates the CPD Council. Its policy: continuously improve professionals’ competence to <b>international standards</b>.', page: [40, 41] },
  quick: [
    {
      type: 'figureGrid',
      id: 'links',
      title: 'Where CPD appears in the course files',
      page: [40, 41],
      cols: 4,
      items: [
        { svg: ICON.law, label: 'RA 10912', value: 'CPD Act of 2016: mandates CPD for all regulated professions; creates the CPD Council' },
        { svg: ICON.book, label: 'RA 10918 Sec. 3 (d)', value: 'Objective: competence through CPD, research and related activities' },
        { svg: ICON.card, label: 'RA 10918 Sec. 20', value: 'PIC renewed every 3 years with proof of CPD' },
        { svg: ICON.star, label: 'GPP Role 3', value: 'Maintain and improve professional performance through CPD' }
      ],
      caption: 'Simplified icons.'
    },
    {
      type: 'table',
      id: 'policy',
      title: 'RA 10912 Declaration of Policy',
      page: 41,
      columns: [{ label: 'Part' }, { label: 'What it says', recall: true }],
      rows: [
        ['Policy', 'Promote and upgrade the practice of professions in the country'],
        ['Means', 'Measures that continuously improve competence in accordance with international standards of practice'],
        ['Goal', 'Professionals’ contribution to the general welfare, economic growth and development of the nation']
      ]
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'RA 10912 covers <b>all regulated professions</b>, not only pharmacists.', page: 40 },
        { html: 'The Board issues CPD guidelines <b>with the APO</b> (Sec. 8 (l)).', page: 'ra:8' }
      ]
    }
  ],
  full: [
    {
      id: 'act',
      title: 'RA 10912',
      page: [40, 41],
      groups: [
        ['Title', [['An Act mandating and strengthening the CPD program for all regulated professions, creating the CPD Council, and appropriating funds.', 40]]],
        ['Policy', [['Promote and upgrade professions; continuously improve competence to international standards; contribute to welfare, growth and development.', 41]]],
        ['Links', [['RA 10918: objective (d); Board power (l) on CPD guidelines with the APO; PIC renewal with CPD proof.', 'ra:3-20'], ['GPP Role 3: plan and implement CPD strategies; CPD as lifelong.', 'gpp:16']]]
      ]
    }
  ],
  summary: [
    'RA 10912 = CPD Act of 2016: mandates CPD for all regulated professions and creates the CPD Council.',
    'Policy: continuously improve competence to international standards, for national welfare and growth.',
    'In RA 10918, CPD guidelines come from the Board with the APO; PIC renewal needs CPD proof.'
  ],
  rapid: [
    ['RA 10912', 'Continuing Professional Development Act of 2016', 40],
    ['Body created by RA 10912', 'The Continuing Professional Development Council', 40],
    ['Standard that RA 10912 measures competence against', 'International standards of practice', 41]
  ],
  questions: [
    ['per3-cpd-ra', 'r', 40, 'RA 10912 is the:', ['Continuing Professional Development Act of 2016', 'Stated on the slide (page 40).'], ['Philippine Pharmacy Act of 2016', 'That is RA 10918 (Unit 4 page 2).'], ['PRC Modernization Act of 2000', 'That is RA 8981 (Unit 4 page 2).'], ['Universal Health Care Act', 'That is RA 11223 (Unit 4 page 5).']],
    ['per3-cpd-who', 'r', 40, 'RA 10912 mandates and strengthens CPD for:', ['All regulated professions', 'Stated in the title (page 40).'], ['Pharmacists only', 'It covers all regulated professions (page 40).'], ['Physicians and nurses only', 'It covers all regulated professions (page 40).'], ['Government employees only', 'It covers all regulated professions (page 40).']],
    ['per3-cpd-council', 'r', 40, 'Which body does RA 10912 create?', ['The Continuing Professional Development Council', 'Stated in the title (page 40).'], ['The Professional Regulatory Board of Pharmacy', 'The Board was created by RA 10918 (RA 10918 Sec. 6).'], ['The Board of Pharmacy Specialties', 'BPS is not created by RA 10912 (page 35).'], ['The Food and Drug Administration', 'Not created by RA 10912 (page 40).']],
    ['per3-cpd-policy', 'r', 41, 'Under RA 10912, the State shall continuously improve the competence of professionals in accordance with:', ['International standards of practice', 'Stated in the declaration of policy (page 41).'], ['Local barangay ordinances', 'The policy says international standards (page 41).'], ['Each employer’s rules', 'The policy says international standards (page 41).'], ['The professional’s own preferences', 'The policy says international standards (page 41).']]
  ]
};
