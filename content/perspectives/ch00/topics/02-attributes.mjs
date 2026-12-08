/* 0.2 Institutional graduate attributes. Source: Orientation slides page 6 (core values as metrics and their attributes). */
export default {
  slug: 'attributes',
  number: '0.2',
  title: 'Institutional graduate attributes',
  pages: [6, 6],
  intro: { html: 'The three core values are used as metrics. <b>Scientia</b> means <b>competent</b>, <b>Virtus</b> means <b>noble in character</b>, and <b>Devotio</b> means <b>communitarian</b>. Each has its own graduate attributes: three, three and two.', page: 6 },
  quick: [
    {
      type: 'table',
      id: 'core-values',
      title: 'Core values as metrics',
      page: 6,
      columns: [{ label: 'Core value' }, { label: 'Reads as', recall: true }, { label: 'Attributes', recall: true }],
      rows: [
        ['Scientia', 'Competent', 'Intellectually superior · Professionally reliable · Life-long learner'],
        ['Virtus', 'Noble in character', 'Morally literate and ethically critical · Professionally moral · Religiously literate and spiritually engaged'],
        ['Devotio', 'Communitarian', 'Public service oriented · Culturally sensitive']
      ]
    },
    {
      type: 'table',
      id: 'attribute-detail',
      title: 'What each attribute means',
      page: 6,
      columns: [{ label: 'Attribute' }, { label: 'Meaning', recall: true }],
      rows: [
        ['Intellectually superior', 'Critical thinking, analytical reasoning, problem solving, articulate communication, writing skills'],
        ['Professionally reliable', 'Technical skills are up to date, market-responsive, versatile'],
        ['Life-long learner', 'Sound foundations in science and arts for future redevelopment'],
        ['Morally literate and ethically critical', 'Sense of personal integrity; balance between ethical ideals and realistic decision-making'],
        ['Professionally moral', 'Compliant with one’s codes of professional ethics, but also critically objective of communal professional practice'],
        ['Religiously literate and spiritually engaged', 'Listed under Virtus with no further detail'],
        ['Public service oriented', 'Compassionate, particularly for the excluded'],
        ['Culturally sensitive', 'Grounded in cultural distinctiveness, yet tolerant of social diversity']
      ]
    },
    {
      type: 'hook',
      items: ['<b>S</b>cientia = <b>S</b>kills (competent). <b>V</b>irtus = <b>V</b>alues (noble in character). <b>D</b>evotio = <b>D</b>edicated to others (communitarian).']
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: '<b>Professionally reliable</b> is under Scientia; <b>professionally moral</b> is under Virtus. Do not swap them.', page: 6 },
        { html: '<b>Life-long learner</b> is a Scientia attribute, not Devotio.', page: 6 },
        { html: 'Devotio has only <b>two</b> attributes: public service oriented and culturally sensitive.', page: 6 }
      ]
    }
  ],
  full: [
    {
      id: 'attr-notes',
      title: 'Attributes by core value',
      page: 6,
      groups: [
        ['Scientia: competent', [['(a) Intellectually superior: critical thinking, analytical reasoning, problem solving, articulate communication, writing skills. (b) Professionally reliable: up-to-date technical skills, market-responsive, versatile. (c) Life-long learner: sound foundations in science and arts for future redevelopment.', 6]]],
        ['Virtus: noble in character', [['(a) Morally literate and ethically critical: personal integrity; balances ethical ideals and realistic decision-making. (b) Professionally moral: follows professional codes of ethics, yet critically objective of communal practice. (c) Religiously literate and spiritually engaged.', 6]]],
        ['Devotio: communitarian', [['(a) Public service oriented: compassionate, particularly for the excluded. (b) Culturally sensitive: grounded in cultural distinctiveness yet tolerant of social diversity.', 6]]]
      ]
    }
  ],
  summary: [
    'Scientia = competent: intellectually superior, professionally reliable, life-long learner.',
    'Virtus = noble in character: morally literate and ethically critical, professionally moral, religiously literate and spiritually engaged.',
    'Devotio = communitarian: public service oriented, culturally sensitive.'
  ],
  rapid: [
    ['Core value read as “competent”', 'Scientia', 6],
    ['Core value read as “noble in character”', 'Virtus', 6],
    ['Core value read as “communitarian”', 'Devotio', 6],
    ['Attribute: compassionate, particularly for the excluded', 'Public service oriented (Devotio)', 6],
    ['Attribute: up-to-date technical skills, market-responsive, versatile', 'Professionally reliable (Scientia)', 6]
  ],
  questions: [
    ['per0-at-sci', 'r', 6, 'As a metric, the core value Scientia stands for being:', ['Competent', 'On the attributes slide (page 6).'], ['Noble in character', 'That is Virtus (page 6).'], ['Communitarian', 'That is Devotio (page 6).'], ['Compassionate', 'Compassion is an SHCP core value, not this metric (page 10).']],
    ['per0-at-dev', 'r', 6, 'A graduate who is compassionate, particularly for the excluded, shows which attribute?', ['Public service oriented', 'Listed under Devotio (page 6).'], ['Culturally sensitive', 'That means grounded in cultural distinctiveness yet tolerant of diversity (page 6).'], ['Professionally moral', 'That is a Virtus attribute on codes of ethics (page 6).'], ['Life-long learner', 'That is a Scientia attribute (page 6).']],
    ['per0-at-rel', 'r', 6, 'A pharmacist whose technical skills are up to date, market-responsive and versatile shows which attribute?', ['Professionally reliable', 'Listed under Scientia (page 6).'], ['Professionally moral', 'That is about codes of professional ethics, under Virtus (page 6).'], ['Intellectually superior', 'That is critical thinking, reasoning and communication (page 6).'], ['Public service oriented', 'That is compassion for the excluded, under Devotio (page 6).']],
    ['per0-at-vir', 'r', 6, 'Which attribute falls under Virtus?', ['Religiously literate and spiritually engaged', 'Listed under Virtus (page 6).'], ['Life-long learner', 'Under Scientia (page 6).'], ['Culturally sensitive', 'Under Devotio (page 6).'], ['Intellectually superior', 'Under Scientia (page 6).']],
    ['per0-at-cult', 'r', 6, 'Being grounded in cultural distinctiveness yet tolerant of social diversity describes a graduate who is:', ['Culturally sensitive', 'A Devotio attribute (page 6).'], ['Morally literate and ethically critical', 'That is personal integrity and balanced decisions (page 6).'], ['Professionally reliable', 'That is about up-to-date technical skills (page 6).'], ['Intellectually superior', 'That is about thinking and communication skills (page 6).']],
    ['per0-at-moral', 'r', 6, 'A sense of personal integrity and a balance between ethical ideals and realistic decision-making define which attribute?', ['Morally literate and ethically critical', 'Listed under Virtus (page 6).'], ['Professionally moral', 'That is following codes of ethics while staying critically objective (page 6).'], ['Public service oriented', 'That is compassion for the excluded (page 6).'], ['Life-long learner', 'That is sound foundations for future redevelopment (page 6).']]
  ]
};
