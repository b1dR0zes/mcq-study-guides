/* 3.5 Post-graduate training and specialties. Source: Unit 3 pages 31 (heading), 32–33 (residency, graduate programs, fellowships), 34 (RA 10918 Sec. 8 (n)), 35 (BPS: 36,000+ in eleven specialties), 36–39 (specialty descriptions). */
import { PICON as ICON } from '../../../../lib/figures-persp.mjs';

export default {
  slug: 'specialties',
  number: '3.5',
  title: 'Post-graduate training and specialties',
  pages: [31, 39],
  intro: { html: 'After licensure, pharmacists can take a <b>residency</b>, a <b>graduate program</b> or a <b>fellowship</b>. RA 10918 lets the Board <b>accredit Specialty Boards</b>. Worldwide, more than <b>36,000</b> pharmacists are BPS board certified in <b>eleven</b> specialties.', page: [32, 35] },
  quick: [
    {
      type: 'figureGrid',
      id: 'paths',
      title: 'Post-graduate paths',
      page: [32, 33],
      cols: 3,
      items: [
        { svg: ICON.hospital, label: 'Residency', value: 'Work alongside pharmacists who built patient care services; hone clinical skills; prepare to lead' },
        { svg: ICON.grad, label: 'Graduate programs', value: 'Further education and research within a specific discipline' },
        { svg: ICON.microscope, label: 'Fellowships', value: 'In academia or within a pharmaceutical company' }
      ],
      caption: 'Simplified icons.'
    },
    {
      type: 'table',
      id: 'bps',
      title: 'The eleven BPS specialties',
      page: [35, 39],
      columns: [{ label: 'Specialty' }, { label: 'Focus on the slides', recall: true }],
      rows: [
        ['Ambulatory care', 'Integrated, accessible care for ambulatory patients: community pharmacies, clinics, physician offices'],
        ['Cardiology', 'Disease prevention and treatment; evidence-based medication use for short- and long-term outcomes'],
        ['Critical care', 'Safe, effective medication use in critically ill patients, in interprofessional teams'],
        ['Geriatric', 'Pharmacodynamics and pharmacokinetics of medications in older adults'],
        ['Infectious diseases', 'Microbiology and pharmacology to build and monitor antimicrobial regimens'],
        ['Nuclear', 'Safe, effective use of radioactive drugs for diagnosis and therapy'],
        ['Nutrition support', 'Patients on parenteral (IV) or enteral (feeding tube) nutrition'],
        ['Oncology', 'Medication therapy management and direct care for people with cancer'],
        ['Pediatric', 'Safe, effective drug use in children up to 18 years of age'],
        ['Pharmacotherapy', 'Safe, appropriate, economical use of medications in interprofessional teams, e.g. hospitals'],
        ['Psychiatric', 'Pharmaceutical care for psychiatric illnesses; more than 1,000 BPS certified']
      ]
    },
    {
      type: 'hook',
      items: ['Eleven BPS specialties, A to P: <b>A</b>mbulatory, <b>C</b>ardiology, <b>C</b>ritical care, <b>G</b>eriatric, <b>I</b>nfectious, <b>N</b>uclear, <b>N</b>utrition, <b>O</b>ncology, <b>P</b>ediatric, <b>P</b>harmacotherapy, <b>P</b>sychiatric: “A-CC-G-I-NN-O-PPP”.']
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Pediatric pharmacy covers children <b>up to 18 years</b> of age.', page: 39 },
        { html: 'Compounded Sterile Preparations pharmacy is described on page 36 but is not one of the eleven listed on page 35.', page: [35, 36] },
        { html: 'Accrediting Specialty Boards is Board power <b>(n)</b> in Section 8 of RA 10918.', page: 34 }
      ]
    }
  ],
  full: [
    {
      id: 'paths-notes',
      title: 'Post-graduate training',
      page: [31, 33],
      groups: [['Paths', [['Heading: post graduate training and specialties.', 31], ['Residency, graduate program, fellowships.', 32], ['Graduate programs for further study and research; fellowships in academia or industry; residency to hone clinical skills and prepare to lead.', 33]]]]
    },
    {
      id: 'boards',
      title: 'Specialty boards',
      page: [34, 39],
      groups: [
        ['RA 10918', [['Sec. 8 (n): the Board accredits Specialty Boards of Pharmacy based on criteria it establishes.', 34]]],
        ['BPS', [['Specialization optimizes medicine outcomes; benefits: personal satisfaction, financial rewards, career advancement. More than 36,000 certified in eleven specialties.', 35]]],
        ['Descriptions', [['Ambulatory care, cardiology; compounded sterile preparations.', 36], ['Geriatric, critical care, infectious diseases.', 37], ['Nuclear, nutrition support, oncology.', 38], ['Pediatric (up to 18), pharmacotherapy, psychiatric (1,000+ certified).', 39]]]
      ]
    }
  ],
  summary: [
    'Post-graduate: residency, graduate programs, fellowships (academia or industry).',
    'RA 10918 Sec. 8 (n): Board accredits Specialty Boards.',
    'BPS: 36,000+ certified in 11 specialties: ambulatory care, cardiology, critical care, geriatric, infectious diseases, nuclear, nutrition support, oncology, pediatric (≤18), pharmacotherapy, psychiatric.'
  ],
  rapid: [
    ['Number of BPS specialties', 'Eleven', 35],
    ['BPS board-certified pharmacists worldwide', 'More than 36,000', 35],
    ['Upper age for pediatric pharmacy', 'Up to 18 years', 39],
    ['Specialty using radioactive drugs', 'Nuclear pharmacy', 38],
    ['Where pharmacy fellowships take place', 'In academia or within a pharmaceutical company', 33]
  ],
  questions: [
    ['per3-sp-count', 'r', 35, 'BPS board certifies pharmacists in how many specialties?', ['Eleven', 'Stated on the slide (page 35).'], ['Seven', 'Seven is the Seven-Star roles (Seven Star page 1).'], ['Five', 'Five is the number of internship areas (page 19).'], ['Twenty-four', 'Twenty-four is the number of laws on Unit 4 (Unit 4 page 5).']],
    ['per3-sp-num', 'r', 35, 'About how many pharmacists worldwide are BPS board certified?', ['More than 36,000', 'Stated on the slide (page 35).'], ['More than 1,000', 'That is psychiatric pharmacists alone (page 39).'], ['About 500', 'The slide says more than 36,000 (page 35).'], ['More than 1 million', 'The slide says more than 36,000 (page 35).']],
    ['per3-sp-ped', 'r', 39, 'Pediatric pharmacy ensures safe and effective drug use in children up to:', ['18 years of age', 'Stated on the slide (page 39).'], ['12 years of age', 'The slide says 18 (page 39).'], ['5 years of age', 'The slide says 18 (page 39).'], ['21 years of age', 'The slide says 18 (page 39).']],
    ['per3-sp-nuc', 'r', 38, 'Which specialty promotes public health through safe and effective use of radioactive drugs for diagnosis and therapy?', ['Nuclear pharmacy', 'Stated on the slide (page 38).'], ['Oncology pharmacy', 'Oncology is care for people with cancer (page 38).'], ['Critical care pharmacy', 'Critical care is for critically ill patients (page 37).'], ['Ambulatory care pharmacy', 'Ambulatory care is for ambulatory patients (page 36).']],
    ['per3-sp-nut', 'r', 38, 'Nutrition support pharmacy addresses patients receiving:', ['Parenteral (IV) or enteral (feeding tube) nutrition', 'Stated on the slide (page 38).'], ['Radioactive drugs', 'That is nuclear pharmacy (page 38).'], ['Antimicrobials', 'That is infectious diseases pharmacy (page 37).'], ['Psychiatric medicines', 'That is psychiatric pharmacy (page 39).']],
    ['per3-sp-geri', 'r', 37, 'Geriatric pharmacy applies pharmacodynamics and pharmacokinetics of medications in:', ['Older adults', 'Stated on the slide (page 37).'], ['Children', 'Children are pediatric pharmacy (page 39).'], ['Critically ill patients', 'That is critical care pharmacy (page 37).'], ['Cancer patients', 'That is oncology pharmacy (page 38).']],
    ['per3-sp-board', 'r', 34, 'Under RA 10918, which body accredits Specialty Boards of Pharmacy?', ['The Professional Regulatory Board of Pharmacy', 'Section 8 (n), quoted on the slide (page 34).'], ['The PPhA', 'The Act gives this power to the Board (page 34).'], ['CHED', 'The Act gives this power to the Board (page 34).'], ['BPS', 'BPS certifies worldwide; RA 10918 gives accreditation to the Board (page 34).']],
    ['per3-sp-fellow', 'r', 33, 'According to the slides, pharmacy fellowships can take place:', ['In academia or within a pharmaceutical company', 'Stated on the slide (page 33).'], ['Only in community pharmacies', 'The slide says academia or a company (page 33).'], ['Only in government hospitals', 'The slide says academia or a company (page 33).'], ['Only abroad', 'The slide says academia or a company (page 33).']],
    ['per3-sp-amb', 'r', 36, 'Ambulatory care pharmacy serves ambulatory patients in settings including:', ['Community pharmacies, clinics and physician offices', 'Stated on the slide (page 36).'], ['Intensive care units only', 'That fits critical care (page 37).'], ['Nuclear medicine labs', 'That fits nuclear pharmacy (page 38).'], ['Pharmaceutical factories', 'Not on the slide (page 36).']]
  ]
};
