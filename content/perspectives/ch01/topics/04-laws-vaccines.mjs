/* 1.4 RA 10918, vaccination and COVID-19 laws. Source: Unit 1C pages 9 (RA 10918 heading), 10–11 (scope (a)–(i)), 12 (Immunizing Pharmacist Certification Program), 13 (Public Health Pharmacists IPCP 2022), 14 (RA 11469), 15 (RA 11525). */
import { PICON as ICON } from '../../../../lib/figures-persp.mjs';

export default {
  slug: 'laws-vaccines',
  number: '1.4',
  title: 'RA 10918, vaccination and COVID-19 laws',
  pages: [9, 15],
  intro: { html: 'RA 10918 item (g) lets trained pharmacists <b>administer adult vaccines</b>, which led to the <b>Immunizing Pharmacist Certification Program</b>. Two COVID-19 laws followed: <b>RA 11469</b> (2020) and <b>RA 11525</b> (2021). The full exclusive/non-exclusive sort is in Module 2.', page: [9, 15] },
  quick: [
    {
      type: 'flow',
      id: 'laws',
      title: 'From scope to COVID-19 vaccination',
      page: [11, 15],
      steps: [
        { title: 'RA 10918, item (g)', text: 'Pharmacists may administer FDA-approved adult vaccines after training on safe administration and AEFI, with a certificate from a PRC-accredited institution' },
        { title: 'Immunizing Pharmacist Certification Program', text: 'Certification for pharmacists as vaccinators; Public Health Pharmacists IPCP 2022' },
        { title: 'RA 11469, 23 March 2020', text: 'Bayanihan to Heal as One Act: national health emergency due to COVID-19; special powers to the President' },
        { title: 'RA 11525, 26 February 2021', text: 'Establishes the COVID-19 Vaccination Program; expedites vaccine procurement and administration' }
      ]
    },
    {
      type: 'figureGrid',
      id: 'covid',
      title: 'The two COVID-19 laws',
      page: [14, 15],
      cols: 2,
      items: [
        { svg: ICON.law, label: 'RA 11469', value: 'Bayanihan to Heal as One Act, signed 23 March 2020' },
        { svg: ICON.syringe, label: 'RA 11525', value: 'COVID-19 Vaccination Program Act, 26 February 2021' }
      ],
      caption: 'Simplified icons.'
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'RA 11469 gives the President special powers <b>for a limited time</b> and subject to restrictions.', page: 14 },
        { html: 'Item (g) also requires that safe vaccine administration be part of the <b>pharmacy curriculum</b>.', page: 11 }
      ]
    }
  ],
  full: [
    {
      id: 'ra',
      title: 'RA 10918 scope',
      page: [9, 11],
      groups: [['Scope', [['RA 10918, Philippine Pharmacy Act.', 9], ['(a) prepare to dispense; (b) services; (c) teaching; (d) supervised dispensing.', 10], ['(e) analyses; (f) device analyses; (g) adult vaccines; (h) research; (i) other services.', 11]]]]
    },
    {
      id: 'vax',
      title: 'Vaccination and COVID-19',
      page: [12, 15],
      groups: [
        ['Certification', [['Immunizing Pharmacist Certification Program.', 12], ['Public Health Pharmacists IPCP 2022.', 13]]],
        ['Laws', [['RA 11469, Bayanihan to Heal as One Act, 23 March 2020: national health emergency; special powers to the President.', 14], ['RA 11525, 26 February 2021: COVID-19 Vaccination Program.', 15]]]
      ]
    }
  ],
  summary: [
    'RA 10918 item (g): trained, certified pharmacists may give FDA-approved adult vaccines.',
    'RA 11469 (23 March 2020): Bayanihan to Heal as One Act, national health emergency.',
    'RA 11525 (26 February 2021): COVID-19 Vaccination Program.'
  ],
  rapid: [
    ['Short title of RA 11469', 'Bayanihan to Heal as One Act', 14],
    ['Date RA 11469 was signed', '23 March 2020', 14],
    ['RA 11525', 'Act establishing the COVID-19 Vaccination Program (26 February 2021)', 15]
  ],
  questions: [
    ['per1-lv-11469', 'r', 14, 'RA 11469, signed on 23 March 2020, is also known as the:', ['Bayanihan to Heal as One Act', 'Stated on the slide (page 14).'], ['COVID-19 Vaccination Program Act', 'That is RA 11525 (page 15).'], ['Universal Health Care Act', 'That is RA 11223 (page 29).'], ['Philippine Pharmacy Act', 'That is RA 10918 (page 9).']],
    ['per1-lv-11525', 'r', 15, 'RA 11525 (26 February 2021):', ['Established the COVID-19 Vaccination Program and expedited vaccine procurement and administration', 'Stated on the slide (page 15).'], ['Declared a national health emergency', 'That is RA 11469 (page 14).'], ['Created the CPD Council', 'That is RA 10912 (Unit 3 page 40).'], ['Created the Board of Pharmacy', 'That is RA 10918 (RA 10918 Sec. 6).']],
    ['per1-lv-powers', 'r', 14, 'Under RA 11469, Congress authorized the President to:', ['Exercise necessary special powers for a limited time, subject to restrictions', 'Stated on the slide (page 14).'], ['License pharmacists directly', 'Not on the slide (page 14).'], ['Close all pharmacies', 'Not on the slide (page 14).'], ['Abolish the FDA', 'Not on the slide (page 14).']],
    ['per1-lv-g', 'r', 11, 'Before administering adult vaccines, pharmacists must undergo training on safe administration and:', ['Management of adverse events following immunization (AEFI)', 'Stated in item (g) (page 11).'], ['Vaccine manufacturing', 'Item (g) names AEFI management (page 11).'], ['Pediatric surgery', 'Item (g) names AEFI management (page 11).'], ['Vaccine marketing', 'Item (g) names AEFI management (page 11).']],
    ['per1-lv-ipcp', 'r', 12, 'The program that certifies pharmacists as vaccinators is the:', ['Immunizing Pharmacist Certification Program', 'Slide heading (page 12).'], ['Continuing Professional Development Program', 'CPD is under RA 10912 (Unit 3 page 40).'], ['Good Pharmacy Practice Program', 'GPP is the FIP/WHO standard (GPP page 9).'], ['Universal Health Care Program', 'UHC is RA 11223 (page 29).']]
  ]
};
