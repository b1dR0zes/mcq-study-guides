/* 1.2 Health, policy and the symbols of pharmacy. Source: Unit 1C pages 2 (WHO 1946 and 1984), 3 (RA 10918 Sec. 2), 4 (what is pharmacy), 5 (symbols). */
import { PICON as ICON } from '../../../../lib/figures-persp.mjs';

export default {
  slug: 'symbols',
  number: '1.2',
  title: 'Health, policy and the symbols of pharmacy',
  pages: [2, 5],
  intro: { html: 'WHO defined health in <b>1946</b> and again in <b>1984</b>. RA 10918 Section 2 declares the vital role of pharmacists. Pharmacy has three classic symbols: the <b>mortar and pestle</b>, <b>Rx</b>, and the <b>Bowl of Hygieia</b>.', page: [2, 5] },
  quick: [
    {
      type: 'figureGrid',
      id: 'symbols-grid',
      title: 'Symbols of pharmacy',
      page: 5,
      big: true,
      cols: 3,
      items: [
        { svg: ICON.mortar, label: 'Mortar and pestle', value: 'Tools of traditional pharmacy, used to crush and mix ingredients' },
        { svg: ICON.rx, label: 'Rx', value: '“Prescription”; from Latin “recipere”, literally “Take…”' },
        { svg: ICON.hygieia, label: 'Bowl of Hygieia', value: 'Bowl with the serpent of Epidaurus; the internationally recognized symbol of the profession' }
      ],
      caption: 'Simplified drawings.'
    },
    {
      type: 'table',
      id: 'health',
      title: 'WHO definitions of health',
      page: 2,
      columns: [{ label: 'Year' }, { label: 'Health is…', recall: true }],
      rows: [
        ['1946', 'A state of complete physical, mental and social well-being, not merely the absence of disease or infirmity'],
        ['1984', 'The extent to which an individual or group can realise aspirations and satisfy needs, and change or cope with the environment; a resource for everyday life, not an object of living']
      ]
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Hygieia was the <b>daughter</b> of Aesculapius and the Greek goddess of <b>good health</b>. The snake stands for wisdom, immortality and healing.', page: 5 },
        { html: 'RA 10918 Sec. 2 calls pharmacists’ services an <b>indispensable component</b> of the total health care system.', page: 3 }
      ]
    }
  ],
  full: [
    {
      id: 'health-policy',
      title: 'Health and policy',
      page: [2, 4],
      groups: [
        ['WHO', [['1946: complete physical, mental and social well-being. 1984: realise aspirations, satisfy needs, cope with the environment; a positive concept.', 2]]],
        ['RA 10918 Sec. 2', [['The State recognizes pharmacists’ vital role: safe, effective, quality products; pharmaceutical care; drug information; counseling; health promotion. It will nurture competent, morally upright, globally competitive pharmacists through CPD.', 3]]],
        ['Pharmacy', [['The art and science of preparing and dispensing medications.', 4]]]
      ]
    },
    {
      id: 'symbol-notes',
      title: 'Symbols',
      page: 5,
      groups: [['Three symbols', [['Mortar and pestle; Rx (recipere, “Take…”); Bowl of Hygieia with the serpent of Epidaurus, international symbol of the profession.', 5]]]]
    }
  ],
  summary: [
    'WHO 1946: complete physical, mental and social well-being. WHO 1984: a resource for everyday life.',
    'RA 10918 Sec. 2: pharmacists are an indispensable component of the health care system.',
    'Symbols: mortar and pestle; Rx (recipere, “Take…”); Bowl of Hygieia, the international symbol.'
  ],
  rapid: [
    ['Internationally recognized symbol of the pharmacy profession', 'The Bowl of Hygieia with the serpent of Epidaurus', 5],
    ['Latin source of Rx', '“Recipere”, meaning “Take…”', 5],
    ['Hygieia’s father', 'Aesculapius', 5],
    ['WHO definition calling health “a resource for everyday life”', 'WHO, 1984', 2]
  ],
  questions: [
    ['per1-sy-hyg', 'r', 5, 'The internationally recognized symbol of the pharmacy profession is:', ['The Bowl of Hygieia with the serpent of Epidaurus', 'Stated on the slide (page 5).'], ['The mortar and pestle', 'A long-used symbol, but the slide calls the Bowl of Hygieia the international one (page 5).'], ['The Rx sign', 'Rx means prescription (page 5).'], ['The caduceus', 'Not on the slide (page 5).']],
    ['per1-sy-rx', 'r', 5, 'Rx is an abbreviation of the Latin word:', ['Recipere', 'Stated on the slide (page 5).'], ['Remedium', 'The slide says recipere (page 5).'], ['Pharmakon', 'The slide says recipere (page 5).'], ['Medicina', 'The slide says recipere (page 5).']],
    ['per1-sy-who', 'r', 5, 'Hygieia was:', ['The daughter of Aesculapius and Greek goddess of good health', 'Stated on the slide (page 5).'], ['The wife of Galen', 'Not on the slide (page 5).'], ['A Roman empress', 'Not on the slide (page 5).'], ['The mother of Aesculapius', 'She was his daughter (page 5).']],
    ['per1-sy-snake', 'r', 5, 'In Hygieia’s symbol, the snake stands for:', ['Wisdom, immortality and healing', 'Stated on the slide (page 5).'], ['Poison and death', 'The slide says wisdom, immortality and healing (page 5).'], ['Wealth and trade', 'The slide says wisdom, immortality and healing (page 5).'], ['Speed and agility', 'The slide says wisdom, immortality and healing (page 5).']],
    ['per1-sy-1946', 'r', 2, 'Which is the WHO (1946) definition of health?', ['A state of complete physical, mental and social well-being, not merely the absence of disease or infirmity', 'Stated on the slide (page 2).'], ['A resource for everyday life, not an object of living', 'That is from the 1984 definition (page 2).'], ['The absence of disease', 'The 1946 definition says not merely that (page 2).'], ['The ability to work', 'Not on the slide (page 2).']],
    ['per1-sy-sec2', 'r', 3, 'RA 10918 Sec. 2 says pharmacists’ professional services shall be promoted as:', ['An indispensable component of the total health care system', 'Stated in the policy (page 3).'], ['An optional service for hospitals', 'The policy says indispensable (page 3).'], ['A purely commercial activity', 'The policy says indispensable (page 3).'], ['A substitute for physicians', 'Not in the policy (page 3).']]
  ]
};
