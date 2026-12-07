/* 2.2 The pharmacist's changing role. Source: Seven Star article page 1 (WHO 1946 health definition, pharmacist definition, history from 50,000 BC, compounder to drug therapy manager, Hepler and Strand 1990, scope now). */
export default {
  slug: 'changing-role',
  number: '2.2',
  title: 'The pharmacist’s changing role',
  pages: [1, 1],
  intro: { html: 'The article defines the pharmacist as “a person prepared to formulate, dispense, and provide clinical information on drugs or medications to health professionals and patients.” The role has changed from <b>compounder and dispensing chemist</b> to <b>drug therapy manager</b>.', page: 1 },
  quick: [
    {
      type: 'flow',
      id: 'history',
      title: 'From fossils to seven stars',
      page: 1,
      steps: [
        { title: 'About 50,000 BC', text: 'The Neanderthals: medicines from natural sources' },
        { title: '3700 BC', text: 'First prescription (authentic record)' },
        { title: 'About 2600 BC', text: 'Babylonia: earliest record of preparing medicine; priest, pharmacist and physician all in one' },
        { title: 'Late 8th century', text: 'First apothecary shop, a private drug store, in Baghdad' },
        { title: '1990', text: 'Hepler and Strand coin “pharmaceutical care”' },
        { title: 'March 2014', text: 'WHO introduces the seven-star pharmacist' }
      ]
    },
    {
      type: 'table',
      id: 'then-now',
      title: 'How the role changed',
      page: 1,
      columns: [{ label: 'Aspect' }, { label: 'In the article', recall: true }],
      rows: [
        ['Old role', 'Compounder and dispensing chemist'],
        ['New role', '“Drug therapy manager”'],
        ['Expanded from', 'Pre/para-clinical to clinical aspects'],
        ['Now includes', 'Manufacturing, quality control, drug discovery, regulatory, dispensing, patient education and counseling, hospital/pharmacy administration, community services'],
        ['Pharmaceutical care', 'Patient-centered, outcomes-oriented practice; pharmacist responsible for the outcomes of medication therapy']
      ]
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'The article’s opening quote is the <b>WHO 1946</b> definition of health: complete physical, mental and social well-being, not merely the absence of disease or infirmity.', page: 1 },
        { html: '“Pharmaceutical care” dates to <b>1990</b> (Hepler and Strand); the seven-star concept to <b>2014</b> (WHO).', page: 1 }
      ]
    }
  ],
  full: [
    {
      id: 'role',
      title: 'Definitions and history',
      page: 1,
      groups: [
        ['Definitions', [['Health (WHO, 1946); pharmacist as one who formulates, dispenses and provides clinical drug information; experts in medicines who ensure safe supply and use.', 1]]],
        ['History', [['Neanderthals about 50,000 BC; first prescription 3700 BC; Babylonia about 2600 BC; first apothecary shop in Baghdad, late 8th century, preserving Greco–Roman wisdom (syrups, confections, conserves, distilled waters).', 1]]],
        ['Today', [['Compounder and dispensing chemist to drug therapy manager. Pharmaceutical care (Hepler and Strand, 1990): patient-centered, outcomes-oriented. Scope now: counseling, drug information, monitoring drug therapy, and medicines supply management.', 1]]]
      ]
    }
  ],
  summary: [
    'Pharmacist: prepared to formulate, dispense and provide clinical information on drugs.',
    'History: Neanderthals 50,000 BC; first prescription 3700 BC; Babylonia 2600 BC; Baghdad apothecary late 8th century.',
    'Role shift: compounder and dispensing chemist to drug therapy manager; pharmaceutical care coined 1990 by Hepler and Strand.'
  ],
  rapid: [
    ['Date of the first prescription (authentic record)', '3700 BC', 1],
    ['Where the first apothecary shop was established', 'Baghdad, late in the 8th century', 1],
    ['Who coined “pharmaceutical care”, and when', 'Hepler and Strand, 1990', 1],
    ['The pharmacist’s new role, replacing compounder and dispensing chemist', 'Drug therapy manager', 1]
  ],
  questions: [
    ['per2-cr-rx', 'r', 1, 'According to the article, the first prescription (authentic record) dates back to:', ['3700 BC', 'Stated in the article (page 1).'], ['2600 BC', 'About 2600 BC is the Babylonian record of preparing medicine (page 1).'], ['50,000 BC', 'About 50,000 BC is the Neanderthals (page 1).'], ['The 8th century', 'Late 8th century is the first apothecary shop (page 1).']],
    ['per2-cr-baby', 'r', 1, 'In Babylonia, about 2600 BC, the priest, pharmacist and physician were:', ['All in one', 'Stated in the article (page 1).'], ['Three separate guilds', 'The article says all in one (page 1).'], ['Banned from practice', 'The article says all in one (page 1).'], ['Licensed by the state', 'The article says all in one (page 1).']],
    ['per2-cr-shop', 'r', 1, 'The first apothecary shop, a private drug store, was established in:', ['Baghdad, late in the 8th century', 'Stated in the article (page 1).'], ['Babylonia, about 2600 BC', 'Babylonia is the earliest record of preparing medicine (page 1).'], ['Rome, 1st century', 'The article says Baghdad (page 1).'], ['Manila, 19th century', 'The article says Baghdad (page 1).']],
    ['per2-cr-dtm', 'r', 1, 'The article says the pharmacist’s role changed from compounder and dispensing chemist to:', ['Drug therapy manager', 'Stated in the article (page 1).'], ['Hospital administrator only', 'The article says drug therapy manager (page 1).'], ['Drug salesman', 'The article says drug therapy manager (page 1).'], ['Laboratory technician', 'The article says drug therapy manager (page 1).']],
    ['per2-cr-pc', 'r', 1, 'Who coined the term “pharmaceutical care” in 1990?', ['Hepler and Strand', 'Stated in the article (page 1).'], ['The World Health Organization', 'WHO introduced the seven-star concept in 2014 (page 1).'], ['Thamby and Subramani', 'They wrote the 2014 article (page 1).'], ['The ACPE', 'ACPE is cited for CPD (page 2).']],
    ['per2-cr-who', 'r', 1, 'The article opens with the WHO (1946) definition of health as:', ['Complete physical, mental and social well-being, not merely the absence of disease or infirmity', 'Quoted in the article (page 1).'], ['The absence of disease', 'The definition says not merely the absence of disease (page 1).'], ['Physical fitness only', 'The definition includes mental and social well-being (page 1).'], ['Access to medicines', 'Not the quoted definition (page 1).']],
    ['per2-cr-pcdef', 'r', 1, 'Pharmaceutical care, as described in the article, is:', ['A patient-centered, outcomes-oriented practice of pharmacy', 'Stated in the article (page 1).'], ['A product-centered manufacturing practice', 'The article says patient-centered (page 1).'], ['A marketing strategy', 'The article says patient-centered (page 1).'], ['A drug storage method', 'The article says patient-centered (page 1).']]
  ]
};
