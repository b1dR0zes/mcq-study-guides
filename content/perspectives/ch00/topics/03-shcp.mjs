/* 0.3 The School of Health Care Professions. Source: Orientation slides page 7 (organizational chart), 9 (SHCP vision and mission), 10 (SHCP core values, PRU-SERVICE). */
export default {
  slug: 'shcp',
  number: '0.3',
  title: 'The School of Health Care Professions',
  pages: [7, 10],
  intro: { html: 'The <b>School of Health Care Professions (SHCP)</b> sits under the <b>Vice President for Academic Affairs</b>. It has three departments: <b>Nursing</b>, <b>Pharmacy</b>, and <b>Nutrition and Dietetics</b>. Its core values spell <b>PRU-SERVICE</b>.', page: [7, 10] },
  quick: [
    {
      type: 'flow',
      id: 'org',
      title: 'Where the Department of Pharmacy sits',
      page: 7,
      steps: [
        { title: 'Board of Trustees', text: 'Top of the chart' },
        { title: 'University President', text: 'Over three vice presidents: Finance, Academic Affairs, Administration' },
        { title: 'VP for Academic Affairs', text: 'Over the School of Health Care Professions (SHCP)' },
        { title: 'SHCP', text: 'Departments of Nursing, Pharmacy, and Nutrition and Dietetics' }
      ]
    },
    {
      type: 'table',
      id: 'pru-service',
      title: 'SHCP core values: PRU-SERVICE',
      page: 10,
      columns: [{ label: 'Value' }, { label: 'Meaning', recall: true }],
      rows: [
        ['<b>PRU</b>dence', 'Exercise quality attention, intelligence and judgment to protect clients’ interest'],
        ['<b>SE</b>rvice', 'Promote and uphold the community’s welfare through a holistic approach in client care'],
        ['<b>R</b>esponsi<b>V</b>eness', 'Commitment and dedication to community and profession, with holistic support in diverse cultures and traditions'],
        ['<b>I</b>ntegrity', 'Conform to the profession’s ethical standards through privacy and confidentiality'],
        ['<b>C</b>ompassion', 'Understand clients with empathy, to build a trusting relationship from which change, health and hope can stem'],
        ['<b>E</b>xcellence', 'Achieve and maintain the highest standards of one’s profession in giving the best quality of healthcare service']
      ],
      caption: 'The capital letters on the slide spell PRU-SERVICE.'
    },
    {
      type: 'table',
      id: 'shcp-vm',
      title: 'SHCP vision and mission, in short',
      page: 9,
      columns: [{ label: 'Part' }, { label: 'Key words', recall: true }],
      rows: [
        ['Vision', 'An institution of excellence in healthcare education, research and service, guided by Scientia, Virtus and Devotio, that empowers the community to attain and maintain wellness in a glocally competitive world'],
        ['Mission', 'A leading institution that embodies Carolinian values and attributes; produces competent health care professionals through innovative programs; provides safe and quality health care services, adaptive to changing times and responsive to global demands']
      ]
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'In PRU-SERVICE, <b>ResponsiVeness</b> gives two letters, R and V. <b>SErvice</b> gives S and E.', page: 10 },
        { html: '<b>Integrity</b> is tied to <b>privacy and confidentiality</b>. <b>Prudence</b> is about protecting clients’ interest.', page: 10 },
        { html: 'SHCP reports to the VP for <b>Academic Affairs</b>, not Administration.', page: 7 }
      ]
    }
  ],
  full: [
    {
      id: 'shcp-structure',
      title: 'Organization',
      page: 7,
      groups: [['Chart', [['Board of Trustees → University President → VPs for Finance, Academic Affairs and Administration. Under Academic Affairs: SHCP, with the Departments of Nursing, Pharmacy, and Nutrition and Dietetics.', 7]]]]
    },
    {
      id: 'shcp-vm-notes',
      title: 'Vision and mission',
      page: 9,
      groups: [
        ['Vision', [['An institution of excellence in healthcare education, research and service, guided by the professional and ethical principles of Scientia, Virtus and Devotio, that empowers the community to attain and maintain wellness in a glocally competitive world.', 9]]],
        ['Mission', [['A leading institution embodying Carolinian values and attributes. It aims to produce competent health care professionals who pursue excellence through innovative programs using health-related research in teaching-learning and community extension. It provides safe, quality health care services in various cultural settings, adaptive to changing times and responsive to global demands.', 9]]]
      ]
    },
    {
      id: 'shcp-values',
      title: 'Core values',
      page: 10,
      groups: [['PRU-SERVICE', [['Graduates observe: Prudence (protect clients’ interest), Service (community welfare, holistic care), Responsiveness (commitment in diverse cultures), Integrity (privacy and confidentiality), Compassion (empathy, trust, change, health and hope), Excellence (highest standards).', 10]]]]
    }
  ],
  summary: [
    'Board of Trustees → President → VP Academic Affairs → SHCP → Nursing, Pharmacy, Nutrition and Dietetics.',
    'SHCP vision: excellence in healthcare education, research and service; guided by Scientia, Virtus, Devotio; wellness in a glocally competitive world.',
    'PRU-SERVICE: Prudence, Service, Responsiveness, Integrity, Compassion, Excellence.'
  ],
  rapid: [
    ['Vice president over the SHCP', 'VP for Academic Affairs', 7],
    ['Three SHCP departments', 'Nursing; Pharmacy; Nutrition and Dietetics', 7],
    ['Acronym of the SHCP core values', 'PRU-SERVICE', 10],
    ['SHCP core value tied to privacy and confidentiality', 'Integrity', 10],
    ['SHCP core value: protect clients’ interest with quality attention, intelligence and judgment', 'Prudence', 10]
  ],
  questions: [
    ['per0-sh-dept', 'r', 7, 'Which department is NOT under the School of Health Care Professions on the organizational chart?', ['Department of Medical Technology', 'Not on the chart (page 7).'], ['Department of Nursing', 'Under SHCP (page 7).'], ['Department of Pharmacy', 'Under SHCP (page 7).'], ['Department of Nutrition and Dietetics', 'Under SHCP (page 7).']],
    ['per0-sh-vp', 'r', 7, 'On the organizational chart, the SHCP falls under the:', ['Vice President for Academic Affairs', 'On the chart (page 7).'], ['Vice President for Finance', 'Not the SHCP’s line (page 7).'], ['Vice President for Administration', 'Not the SHCP’s line (page 7).'], ['Board of Trustees directly', 'The Board is above the President (page 7).']],
    ['per0-sh-int', 'r', 10, 'Which SHCP core value is about conforming to ethical standards through privacy and confidentiality?', ['Integrity', 'On the core values slide (page 10).'], ['Prudence', 'Prudence protects clients’ interest through attention and judgment (page 10).'], ['Excellence', 'Excellence is about the highest standards (page 10).'], ['Responsiveness', 'Responsiveness is commitment in diverse cultures (page 10).']],
    ['per0-sh-pru', 'r', 10, 'A pharmacist uses quality attention, intelligence and judgment to protect a client’s interest. Which SHCP core value is this?', ['Prudence', 'On the core values slide (page 10).'], ['Service', 'Service is about community welfare through holistic care (page 10).'], ['Compassion', 'Compassion is understanding clients with empathy (page 10).'], ['Integrity', 'Integrity is about privacy and confidentiality (page 10).']],
    ['per0-sh-comp', 'r', 10, 'Understanding clients with empathy to build a trusting relationship from which change, health and hope can stem is:', ['Compassion', 'On the core values slide (page 10).'], ['Responsiveness', 'Responsiveness is commitment across cultures and traditions (page 10).'], ['Prudence', 'Prudence protects clients’ interest (page 10).'], ['Excellence', 'Excellence is the highest standards (page 10).']],
    ['per0-sh-vis', 'r', 9, 'The SHCP vision speaks of empowering the community to attain and maintain wellness in a:', ['Glocally competitive world', 'In the vision (page 9).'], ['Borderless digital world', 'Not in the vision (page 9).'], ['Self-sufficient local community', 'Not in the vision (page 9).'], ['Globally uniform health system', 'Not in the vision (page 9).']]
  ]
};
