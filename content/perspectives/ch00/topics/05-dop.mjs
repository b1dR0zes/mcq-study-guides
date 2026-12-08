/* 0.5 Department of Pharmacy vision, mission and program outcomes. Source: Orientation slides page 14 (vision), 15 (mission), 17 (BS Pharmacy program outcomes). */
export default {
  slug: 'dop',
  number: '0.5',
  title: 'Department of Pharmacy vision, mission and program outcomes',
  pages: [14, 17],
  intro: { html: 'The Department of Pharmacy aims to be a <b>leading institution for pharmacy education</b> that creates <b>glocal leaders</b>. Its mission has four parts: students, faculty and staff, facilities, and graduates. The BS Pharmacy program lists <b>five outcomes</b>.', page: [14, 17] },
  quick: [
    {
      type: 'table',
      id: 'dop-mission',
      title: 'The four parts of the mission',
      page: 15,
      columns: [{ label: 'For' }, { label: 'The department…', recall: true }],
      rows: [
        ['Students', 'Seeks to equip them with knowledge, competencies and values consistent with the dynamic nature of the fields of pharmacy practice and research'],
        ['Faculty and staff', 'Strives to continually develop them to embody Carolinian values of excellence, responsive to the glocal needs of the competitive world'],
        ['Facilities', 'Aims to provide safe, adequate and properly maintained space and facilities for students’ holistic development'],
        ['Graduates', 'Aspires to produce professionally competent and socially responsible pharmacists living the Word of God and the Eucharist']
      ]
    },
    {
      type: 'table',
      id: 'outcomes',
      title: 'BS Pharmacy program outcomes',
      page: 17,
      columns: [{ label: 'Area' }, { label: 'Outcome', recall: true }],
      rows: [
        ['Practice', 'Practice pharmacy in a professional and ethical manner'],
        ['Care', 'Provide pharmaceutical care'],
        ['Research', 'Conduct relevant research and disseminate findings'],
        ['Management', 'Apply managerial and entrepreneurial skills'],
        ['Communication', 'Communicate and facilitate effectively']
      ]
    },
    {
      type: 'hook',
      items: ['Five outcomes: “<b>P</b>harmacists <b>P</b>rovide <b>R</b>esearch, <b>M</b>anage, <b>C</b>ommunicate” = Practice, Pharmaceutical care, Research, Managerial and entrepreneurial, Communicate.']
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'The vision describes graduates as <b>lifelong learners</b>, <b>professionally moral and ethically critical</b>, and <b>culturally sensitive public servants</b>.', page: 14 },
        { html: '“Living the Word of God and the Eucharist” is in the <b>mission</b> (graduates), not the vision.', page: 15 }
      ]
    }
  ],
  full: [
    {
      id: 'dop-vision',
      title: 'Vision',
      page: 14,
      groups: [['Vision', [['A leading institution for pharmacy education, creating glocal leaders at the forefront of pharmacy practice who are lifelong learners, professionally moral and ethically critical, and culturally sensitive public servants.', 14]]]]
    },
    {
      id: 'dop-mission-notes',
      title: 'Mission',
      page: 15,
      groups: [['Four aims', [['Equip students with knowledge, competencies and values for the dynamic fields of practice and research. Develop faculty and staff in Carolinian values of excellence, responsive to glocal needs. Provide safe, adequate, well-kept space and facilities. Produce professionally competent, socially responsible pharmacists living the Word of God and the Eucharist.', 15]]]]
    },
    {
      id: 'program-outcomes',
      title: 'Program outcomes',
      page: 17,
      groups: [['BS Pharmacy', [['Practice pharmacy professionally and ethically; provide pharmaceutical care; conduct relevant research and disseminate findings; apply managerial and entrepreneurial skills; communicate and facilitate effectively.', 17]]]]
    }
  ],
  summary: [
    'Vision: a leading institution for pharmacy education, creating glocal leaders at the forefront of practice.',
    'Mission: equip students; develop faculty and staff; provide facilities; produce competent, socially responsible pharmacists.',
    'Program outcomes: practice ethically, pharmaceutical care, research, managerial and entrepreneurial skills, communication.'
  ],
  rapid: [
    ['Kind of leaders the Department of Pharmacy vision aims to create', 'Glocal leaders at the forefront of pharmacy practice', 14],
    ['Number of BS Pharmacy program outcomes', 'Five', 17],
    ['Mission phrase on the graduates the department aspires to produce', 'Professionally competent and socially responsible pharmacists living the Word of God and the Eucharist', 15]
  ],
  questions: [
    ['per0-dp-vis', 'r', 14, 'The Department of Pharmacy vision aims to create:', ['Glocal leaders at the forefront of pharmacy practice', 'In the vision (page 14).'], ['The largest pharmacy school in Asia', 'Not in the vision (page 14).'], ['Researchers for the pharmaceutical industry only', 'Not in the vision (page 14).'], ['Hospital pharmacists for the region', 'Not in the vision (page 14).']],
    ['per0-dp-po', 'r', 17, 'Which is NOT one of the BS Pharmacy program outcomes?', ['Manufacture drugs for export', 'Not among the five outcomes (page 17).'], ['Provide pharmaceutical care', 'A program outcome (page 17).'], ['Apply managerial and entrepreneurial skills', 'A program outcome (page 17).'], ['Communicate and facilitate effectively', 'A program outcome (page 17).']],
    ['per0-dp-grad', 'r', 15, 'The department’s mission aspires to produce pharmacists who are professionally competent, socially responsible and:', ['Living the Word of God and the Eucharist', 'In the mission (page 15).'], ['Globally ranked in licensure exams', 'Not in the mission (page 15).'], ['Owners of their own pharmacies', 'Not in the mission (page 15).'], ['Fluent in several languages', 'Not in the mission (page 15).']],
    ['per0-dp-fac', 'r', 15, 'In its mission, the department strives to continually develop its faculty and staff to embody:', ['Carolinian values of excellence', 'In the mission (page 15).'], ['Corporate values of profit', 'Not in the mission (page 15).'], ['The seven-star pharmacist roles', 'Not in the mission (page 15).'], ['International accreditation standards', 'Not in the mission (page 15).']],
    ['per0-dp-res', 'r', 17, 'Which program outcome covers research?', ['Conduct relevant research and disseminate findings', 'On the program outcomes slide (page 17).'], ['Publish in international journals yearly', 'Not on the slide (page 17).'], ['Patent new drug formulations', 'Not on the slide (page 17).'], ['Supervise clinical trials', 'Not on the slide (page 17).']]
  ]
};
