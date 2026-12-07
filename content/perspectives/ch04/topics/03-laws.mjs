/* 4.3 Laws affecting pharmacy practice. Source: Unit 4 p1 slides, pages 1 (unit outline), 2–5 (24 laws), 6–9 (four groups). */
import { PICON as ICON } from '../../../../lib/figures-persp.mjs';

export default {
  slug: 'laws',
  number: '4.3',
  title: 'Laws affecting pharmacy practice',
  pages: [1, 9],
  intro: { html: 'The Unit 4 slides list <b>24 laws</b> affecting pharmacy, then sort them into four groups: <b>standards of practice and education</b>, <b>food, drugs, cosmetics and devices</b>, <b>dangerous and counterfeit drugs</b>, and <b>accessibility of drugs</b>.', page: [2, 9] },
  quick: [
    {
      type: 'figureGrid',
      id: 'groups',
      title: 'Four groups of laws',
      page: [6, 9],
      big: true,
      cols: 4,
      items: [
        { svg: ICON.grad, label: 'Standards of practice and education', value: 'RA 10918, RA 8981, RA 10912' },
        { svg: ICON.bottle, label: 'Food, drugs, cosmetics, devices', value: 'RA 3720, 9711, 8172, 9211, 10643' },
        { svg: ICON.shield, label: 'Dangerous and counterfeit drugs', value: 'RA 9165, 10640, 8203' },
        { svg: ICON.handshake, label: 'Accessibility of drugs', value: 'Primer on National Drug Policy; RA 6675, 7394, 7581, 10909, 9994, 10645, 7876, 10911, 8423, 9502' }
      ],
      caption: 'Simplified icons. Groups as on pages 6–9.'
    },
    {
      type: 'table',
      id: 'laws-standards',
      title: 'Group 1: Standards of the practice of pharmacy and pharmaceutical education',
      page: 6,
      columns: [{ label: 'Law' }, { label: 'Name on the slides', recall: true }],
      rows: [
        ['RA 10918', 'The Philippine Pharmacy Act of 2016'],
        ['RA 8981', 'PRC Modernization Act of 2000'],
        ['RA 10912', 'Continuing Professional Development Act of 2016']
      ]
    },
    {
      type: 'table',
      id: 'laws-fdc',
      title: 'Group 2: Standards for food, drugs, cosmetics and devices',
      page: 7,
      columns: [{ label: 'Law' }, { label: 'Name on the slides', recall: true }],
      rows: [
        ['RA 3720', 'The Food, Drug, and Cosmetic Act of 1982 (as written on the slide)'],
        ['RA 9711', 'Food, Drugs and Cosmetics Act of 2008'],
        ['RA 8172', 'ASIN Law'],
        ['RA 9211', 'Tobacco Regulation Act of 2003'],
        ['RA 10643', 'The Graphic Health Warnings Law of 2013']
      ]
    },
    {
      type: 'table',
      id: 'laws-dd',
      title: 'Group 3: Control of the use of dangerous drugs and counterfeit drugs',
      page: 8,
      columns: [{ label: 'Law' }, { label: 'Name on the slides', recall: true }],
      rows: [
        ['RA 9165', 'Comprehensive Dangerous Drugs Act of 2002'],
        ['RA 10640', 'Amendment to RA 9165'],
        ['RA 8203', 'Special Law on Counterfeit Drugs of 1996']
      ]
    },
    {
      type: 'table',
      id: 'laws-access',
      title: 'Group 4: Accessibility of drugs',
      page: 9,
      columns: [{ label: 'Law' }, { label: 'Name on the slides', recall: true }],
      rows: [
        ['Primer', 'Primer on National Drug Policy'],
        ['RA 6675', 'The Generics Act of 1988'],
        ['RA 7394', 'Consumers Act of 1992'],
        ['RA 7581', 'The Price Act of 1992'],
        ['RA 10909', 'No Short-Changing Act of 2016'],
        ['RA 9994', 'Expanded Senior Citizens Act of 2010'],
        ['RA 10645', 'Mandatory PhilHealth coverage for all senior citizens (amends RA 7432 as amended by RA 9994)'],
        ['RA 7876', 'Senior Citizens Center Act of the Philippines of 1995'],
        ['RA 10911', 'Anti-Age Discrimination in Employment Act of 2016'],
        ['RA 8423', 'Traditional and Alternative Medicine Act of 1997'],
        ['RA 9502', 'Universally Accessible Cheaper and Quality Medicines Act of 2008']
      ]
    },
    {
      type: 'table',
      id: 'laws-ungrouped',
      title: 'On the list of 24 but in none of the four groups',
      page: [5, 9],
      columns: [{ label: 'Law' }, { label: 'Name on the slides', recall: true }],
      rows: [
        ['RA 7432', 'Maximizes the contribution of senior citizens to nation building; grants benefits and special privileges'],
        ['RA 11223', 'Universal Health Care Act']
      ]
    },
    {
      type: 'hook',
      items: ['Dangerous and counterfeit group: <b>9165</b> (dangerous drugs), its amendment <b>10640</b>, and <b>8203</b> (counterfeit): “<b>91-65, 106-40, 82-03</b>: drugs, its fix, fakes”.']
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'RA 9711 (FDA Act of 2008) and RA 3720 both sit in the food, drugs, cosmetics and devices group; RA 8172 (ASIN) is there too.', page: 7 },
        { html: 'Senior citizen laws (RA 7876, 9994, 10645) and RA 10911 are in the <b>accessibility</b> group.', page: 9 },
        { html: 'RA 7432 and RA 11223 are on the list of 24 but not placed in any of the four groups on pages 6–9.', page: [5, 9] }
      ]
    }
  ],
  full: [
    {
      id: 'outline',
      title: 'Unit outline',
      page: 1,
      groups: [['Unit 4 covers', [['1. Professional licensure examination. 2. Practice setting requirements: laws affecting pharmacy practice, PhilPSP, Code of Ethics for Filipino Pharmacists, FIP Code of Ethics, professional pharmacy associations. 3. Private, government and non-government agencies affecting practice.', 1]]]]
    },
    {
      id: 'list',
      title: 'Laws 1–24',
      page: [2, 5],
      groups: [
        ['1–5', [['RA 10918 Pharmacy Act 2016; RA 8981 PRC Modernization 2000; RA 10912 CPD 2016; RA 3720 Food, Drug, and Cosmetic Act; RA 9711 Food, Drugs and Cosmetics Act 2008.', 2]]],
        ['6–10', [['RA 8172 ASIN; RA 9211 Tobacco Regulation 2003; RA 10643 Graphic Health Warnings 2013; RA 9165 Comprehensive Dangerous Drugs 2002; RA 10640 amends RA 9165.', 3]]],
        ['11–16', [['RA 8203 Counterfeit Drugs 1996; Primer on National Drug Policy; RA 6675 Generics 1988; RA 7394 Consumers 1992; RA 7581 Price Act 1992; RA 10909 No Short-Changing 2016.', 4]]],
        ['17–24', [['RA 7876 Senior Citizens Center 1995; RA 9994 Expanded Senior Citizens 2010; RA 10645 PhilHealth for seniors; RA 7432 senior benefits; RA 9502 Cheaper Medicines 2008; RA 11223 UHC; RA 8423 Traditional and Alternative Medicine 1997; RA 10911 Anti-Age Discrimination 2016.', 5]]]
      ]
    },
    {
      id: 'grouped',
      title: 'Groups',
      page: [6, 9],
      groups: [
        ['Standards of practice and education', [['RA 10918, RA 8981, RA 10912.', 6]]],
        ['Food, drugs, cosmetics and devices', [['RA 3720, RA 9711, RA 8172, RA 9211, RA 10643.', 7]]],
        ['Control of dangerous drugs and counterfeits', [['RA 9165, RA 10640, RA 8203.', 8]]],
        ['Accessibility of drugs', [['Primer on National Drug Policy; RA 6675, 7394, 7581, 10909, 9994, 10645, 7876, 10911, 8423, 9502.', 9]]]
      ]
    }
  ],
  summary: [
    'Standards of practice and education: RA 10918, 8981, 10912.',
    'Food, drugs, cosmetics, devices: RA 3720, 9711, 8172 (ASIN), 9211 (tobacco), 10643 (graphic warnings).',
    'Dangerous and counterfeit drugs: RA 9165, 10640, 8203.',
    'Accessibility: drug policy primer, Generics 6675, Consumers 7394, Price 7581, 10909, senior laws, 10911, TAMA 8423, Cheaper Medicines 9502.'
  ],
  rapid: [
    ['RA 6675', 'The Generics Act of 1988', 4],
    ['RA 9502', 'Universally Accessible Cheaper and Quality Medicines Act of 2008', 5],
    ['RA 8203', 'Special Law on Counterfeit Drugs of 1996', 4],
    ['RA 9165', 'Comprehensive Dangerous Drugs Act of 2002', 3],
    ['RA 10912', 'Continuing Professional Development Act of 2016', 2],
    ['RA 8423', 'Traditional and Alternative Medicine Act of 1997', 5],
    ['Laws on standards of practice and education', 'RA 10918, RA 8981, RA 10912', 6]
  ],
  questions: [
    ['per4-law-gen', 'r', 4, 'RA 6675 is:', ['The Generics Act of 1988', 'Law 13 on the list (page 4).'], ['The Price Act of 1992', 'That is RA 7581 (page 4).'], ['The Consumers Act of 1992', 'That is RA 7394 (page 4).'], ['The Cheaper Medicines Act of 2008', 'That is RA 9502 (page 5).']],
    ['per4-law-cheap', 'r', 5, 'The Universally Accessible Cheaper and Quality Medicines Act of 2008 is:', ['RA 9502', 'Law 21 on the list (page 5).'], ['RA 6675', 'RA 6675 is the Generics Act (page 4).'], ['RA 9711', 'RA 9711 is the Food, Drugs and Cosmetics Act of 2008 (page 2).'], ['RA 11223', 'RA 11223 is the Universal Health Care Act (page 5).']],
    ['per4-law-dd', 'r', 8, 'Which laws focus on the control of dangerous drugs and counterfeit drugs?', ['RA 9165, RA 10640, RA 8203', 'Stated on the slide (page 8).'], ['RA 10918, RA 8981, RA 10912', 'Those focus on standards of practice and education (page 6).'], ['RA 3720, RA 9711, RA 8172', 'Those are in the food, drugs, cosmetics and devices group (page 7).'], ['RA 6675, RA 7394, RA 7581', 'Those are in the accessibility group (page 9).']],
    ['per4-law-std', 'r', 6, 'Which group does RA 8981 (PRC Modernization Act) belong to?', ['Standards of the practice of pharmacy and pharmaceutical education', 'With RA 10918 and RA 10912 (page 6).'], ['Accessibility of drugs', 'That group starts with the National Drug Policy primer (page 9).'], ['Food, drugs, cosmetics and devices', 'That group has RA 3720, 9711, 8172, 9211, 10643 (page 7).'], ['Control of dangerous drugs', 'That group has RA 9165, 10640, 8203 (page 8).']],
    ['per4-law-asin', 'r', 7, 'RA 8172, the ASIN Law, is grouped with laws on:', ['Standards for food, drugs, cosmetics and devices', 'Stated on the slide (page 7).'], ['Accessibility of drugs', 'It is in the food, drugs, cosmetics and devices group (page 7).'], ['Control of dangerous drugs', 'It is in the food, drugs, cosmetics and devices group (page 7).'], ['Standards of pharmaceutical education', 'It is in the food, drugs, cosmetics and devices group (page 7).']],
    ['per4-law-10640', 'r', 3, 'RA 10640 is listed as:', ['An amendment to RA 9165', 'Law 10 on the list (page 3).'], ['The Graphic Health Warnings Law', 'That is RA 10643 (page 3).'], ['The CPD Act', 'That is RA 10912 (page 2).'], ['The No Short-Changing Act', 'That is RA 10909 (page 4).']],
    ['per4-law-tama', 'r', 5, 'RA 8423 is the:', ['Traditional and Alternative Medicine Act of 1997', 'Law 23 on the list (page 5).'], ['Anti-Age Discrimination in Employment Act', 'That is RA 10911 (page 5).'], ['Expanded Senior Citizens Act', 'That is RA 9994 (page 5).'], ['Tobacco Regulation Act', 'That is RA 9211 (page 3).']],
    ['per4-law-gw', 'r', 3, 'The Graphic Health Warnings Law of 2013 is:', ['RA 10643', 'Law 8 on the list (page 3).'], ['RA 9211', 'RA 9211 is the Tobacco Regulation Act of 2003 (page 3).'], ['RA 10645', 'RA 10645 is mandatory PhilHealth for senior citizens (page 5).'], ['RA 10640', 'RA 10640 amends RA 9165 (page 3).']]
  ]
};
