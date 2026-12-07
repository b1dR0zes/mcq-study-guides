/* 3.4 Pharmacy research and national agendas. Source: Unit 3 pages 23–24 (pharmacy research), 25 (practice-based, community pharmacy figure), 26 (drug discovery), 27 (SDG 2030), 28 (AmBisyon Natin 2040), 29 (PDP 2023–2028, NEDA renamed DEPDev), 30 (NUHRA 2023–2028). */
import { PICON as ICON } from '../../../../lib/figures-persp.mjs';

export default {
  slug: 'research',
  number: '3.4',
  title: 'Pharmacy research and national agendas',
  pages: [23, 30],
  intro: { html: '<b>Pharmacy practice research</b> supports evidence-based policy and practice decisions wherever pharmacists work or medicines are used. Pharmacists must be involved in all health research, <b>from basic laboratory investigations to population-based studies</b>.', page: [23, 24] },
  quick: [
    {
      type: 'figureGrid',
      id: 'why',
      title: 'In community pharmacy: why research matters',
      page: 25,
      cols: 4,
      items: [
        { svg: ICON.tablet, label: 'Optimising', value: 'the use of medicines' },
        { svg: ICON.person, label: 'Self-care', value: 'supporting people to self-care' },
        { svg: ICON.heart, label: 'Healthier lives', value: 'supporting healthier lives / public health' },
        { svg: ICON.handshake, label: 'Independence', value: 'supporting people to live independently' }
      ],
      caption: 'Simplified icons, from the figure on the practice-based research slide.'
    },
    {
      type: 'table',
      id: 'agendas',
      title: 'Agendas research serves',
      page: [27, 30],
      columns: [{ label: 'Agenda' }, { label: 'On the slides', recall: true }],
      rows: [
        ['SDG 2030', 'Sustainable Development Goals'],
        ['AmBisyon Natin 2040', 'Collective long-term vision of Filipinos for the next 25 years: “Matatag, Maginhawa at Panatag na Buhay”'],
        ['PDP 2023–2028', 'Philippine Development Plan for economic and social transformation; inclusive growth. NEDA was renamed DEPDev in April 2025'],
        ['NUHRA 2023–2028', 'Research agenda topics such as disease management, Halal in health, health security, health technology, vulnerable populations, health promotion, UHC, mental health, nutrition, sexual and reproductive health']
      ]
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'NEDA (National Economic and Development Authority) became <b>DEPDev</b> (Department of Economy, Planning, and Development) in <b>April 2025</b>.', page: 29 },
        { html: 'AmBisyon Natin 2040 is a <b>vision</b> (the destination), not a plan; visioning began in <b>2015</b>.', page: 28 }
      ]
    }
  ],
  full: [
    {
      id: 'research-notes',
      title: 'Pharmacy research',
      page: [23, 26],
      groups: [
        ['Purpose', [['Practice research supports evidence-based policy and practice decisions; pharmacists are vital through the medicine and information they provide.', 23], ['Pharmacists in all aspects of health research, from basic lab work to population studies.', 24]]],
        ['Kinds', [['Practice-based research (community pharmacy: optimising medicine use, self-care, healthier lives, independent living).', 25], ['Drug discovery and development.', 26]]]
      ]
    },
    {
      id: 'national',
      title: 'Global and national agendas',
      page: [27, 30],
      groups: [
        ['Global', [['SDG 2030, Sustainable Development Goals.', 27]]],
        ['Vision', [['AmBisyon Natin 2040: long-term vision of the Filipino people for the next 25 years; visioning began 2015 with 300+ citizens in focus groups and close to 10,000 survey respondents. “Matatag, Maginhawa at Panatag na Buhay.”', 28]]],
        ['Plans', [['PDP 2023–2028: deep economic and social transformation; job creation; poverty reduction; inclusive growth. NEDA renamed DEPDev, April 2025.', 29], ['NUHRA 2023–2028 topics.', 30]]]
      ]
    }
  ],
  summary: [
    'Practice research supports evidence-based policy and practice; pharmacists join all research, lab to population.',
    'Agendas: SDG 2030; AmBisyon Natin 2040 (“Matatag, Maginhawa at Panatag na Buhay”); PDP 2023–2028; NUHRA 2023–2028.',
    'NEDA was renamed DEPDev in April 2025.'
  ],
  rapid: [
    ['AmBisyon Natin 2040 tagline', '“Matatag, Maginhawa at Panatag na Buhay”', 28],
    ['What NEDA was renamed in April 2025', 'Department of Economy, Planning, and Development (DEPDev)', 29],
    ['Aim of pharmacy practice research', 'To support evidence-based policy and practice decisions', 23],
    ['Years of the current PDP and NUHRA', '2023–2028', [29, 30]]
  ],
  questions: [
    ['per3-rs-aim', 'r', 23, 'Pharmacy practice research aims to:', ['Support evidence-based policy and practice decisions where pharmacists work or medicines are used', 'Stated on the slide (page 23).'], ['Increase pharmacy profits', 'Not on the slide (page 23).'], ['Replace clinical trials', 'Not on the slide (page 23).'], ['Train pharmacy technicians', 'Not on the slide (page 23).']],
    ['per3-rs-depdev', 'r', 29, 'In April 2025, NEDA was renamed:', ['Department of Economy, Planning, and Development (DEPDev)', 'Stated on the slide (page 29).'], ['Department of Health Research (DHR)', 'Not on the slide (page 29).'], ['National Planning Commission (NPC)', 'Not on the slide (page 29).'], ['Philippine Development Authority (PDA)', 'Not on the slide (page 29).']],
    ['per3-rs-ambi', 'r', 28, 'AmBisyon Natin 2040 describes the life of all Filipinos in 2040 as:', ['“Matatag, Maginhawa at Panatag na Buhay”', 'Stated on the slide (page 28).'], ['“Malusog, Masaya at Masagana”', 'Not on the slide (page 28).'], ['“Bayanihan to Heal as One”', 'That is the short title of RA 11469 (Unit 1C page 14).'], ['“Health for All Filipinos”', 'Not on the slide (page 28).']],
    ['per3-rs-scope', 'r', 24, 'According to the slides, pharmacists must be involved in health research:', ['From basic laboratory investigations to population-based studies', 'Stated on the slide (page 24).'], ['Only in drug manufacturing', 'The slide says all aspects (page 24).'], ['Only in community pharmacy surveys', 'The slide says all aspects (page 24).'], ['Only after graduate school', 'The slide says all aspects (page 24).']],
    ['per3-rs-nuhra', 'r', 30, 'Which is a topic of the NUHRA 2023–2028?', ['Halal in Health', 'Listed on the slide (page 30).'], ['Space medicine', 'Not listed (page 30).'], ['Cosmetic surgery', 'Not listed (page 30).'], ['Sports betting', 'Not listed (page 30).']],
    ['per3-rs-why', 'r', 25, 'The community pharmacy figure says research matters for:', ['Optimising the use of medicines and supporting people to self-care', 'Shown on the figure (page 25).'], ['Raising medicine prices', 'Not on the figure (page 25).'], ['Reducing the number of pharmacists', 'Not on the figure (page 25).'], ['Replacing physicians', 'Not on the figure (page 25).']]
  ]
};
