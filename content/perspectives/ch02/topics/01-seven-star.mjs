/* 2.1 The seven-star pharmacist. Source: Thamby and Subramani, "Seven-star pharmacist concept by World Health Organization", J Young Pharm 2014;6(2), pages 1 (WHO concept, March 2014), 2 (caregiver to teacher), 3 (teacher, leader). */
export default {
  slug: 'seven-star',
  number: '2.1',
  title: 'The seven-star pharmacist',
  pages: [1, 3],
  intro: { html: 'The <b>World Health Organization</b> introduced the <b>seven-star pharmacist</b> concept in <b>March 2014</b>. To be effective health care team members, pharmacists need skills and attitudes for seven roles.', page: 1 },
  quick: [
    {
      type: 'diagram',
      id: 'star',
      art: 'sevenstar',
      title: 'The seven stars',
      page: [1, 3],
      caption: 'Simplified star, in the order the article lists the roles (from the top, clockwise).',
      labels: {
        centre: '<b>Seven-star pharmacist</b> (WHO, 2014)',
        p1: '<b>Caregiver</b>',
        p2: '<b>Decision-maker</b>',
        p3: '<b>Communicator</b>',
        p4: '<b>Manager</b>',
        p5: '<b>Life-long learner</b>',
        p6: '<b>Teacher</b>',
        p7: '<b>Leader</b>'
      }
    },
    {
      type: 'table',
      id: 'roles',
      title: 'What each star means',
      page: [2, 3],
      columns: [{ label: 'Role' }, { label: 'Key idea in the article', recall: true }],
      rows: [
        ['Caregiver', 'Caring services of the highest quality; practice integrated and continuous with the health system and other professionals'],
        ['Decision-maker', 'Accurate decisions on appropriate, efficacious, safe, cost-effective use of resources; a pivotal role in setting medicines policy, local and national'],
        ['Communicator', 'The link between physicians, patients and other professionals; builds rapport and trust'],
        ['Manager', 'Manages manpower, physical and financial resources; drug label information; quality; department policies, QA, safety, infection control'],
        ['Life-long learner', 'Learning begins in pharmacy school and continues through the career; CPD'],
        ['Teacher', 'Helps educate and train future pharmacists and the public; best done in actual practice settings'],
        ['Leader', 'Creates a vision and motivates others; encourages constructive differences; mission-driven without being egocentric']
      ]
    },
    {
      type: 'hook',
      items: ['Order of the seven: “<b>C</b>areful <b>D</b>octors <b>C</b>all <b>M</b>e <b>L</b>ater, <b>T</b>eacher <b>L</b>eader” = Caregiver, Decision-maker, Communicator, Manager, Life-long learner, Teacher, Leader.']
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Setting medicines policy (local and national) is under <b>decision-maker</b>, not leader.', page: 2 },
        { html: 'The article quotes the <b>ACPE</b> (Accreditation Council for Pharmacy Education) definition of CPD under life-long learner.', page: 2 }
      ]
    }
  ],
  full: [
    {
      id: 'concept',
      title: 'The concept',
      page: 1,
      groups: [['WHO, March 2014', [['Seven roles: caregiver, decision-maker, communicator, manager, life-long learner, teacher, leader (Figure 1).', 1]]]]
    },
    {
      id: 'roles-notes',
      title: 'The seven roles',
      page: [2, 3],
      groups: [
        ['Caregiver to manager', [['Caregiver: highest-quality caring services, integrated with the health system. Decision-maker: evaluate and synthesize data; set medicines policy. Communicator: link between physicians and patients; rapport and trust. Manager: resources, label information, quality, policies, QA, safety, infection control.', 2]]],
        ['Learner and teacher', [['Life-long learner: CPD per ACPE is “the lifelong process of active participation in learning activities…”; patient-centered care, teams, evidence-based medicine, quality improvement. Teacher: educate future pharmacists and the public.', 2], ['Teaching is best in actual practice settings; students also learn pharmacy laws and regulations.', 3]]],
        ['Leader', [['Makes decisions, communicates and manages; creates a vision and motivates; mission-driven without being egocentric. Pharmacy is at the heart of the health care system.', 3]]]
      ]
    }
  ],
  summary: [
    'WHO seven-star pharmacist (March 2014): caregiver, decision-maker, communicator, manager, life-long learner, teacher, leader.',
    'Decision-maker sets medicines policy; communicator links physicians and patients; life-long learner = CPD (ACPE definition).'
  ],
  rapid: [
    ['Who introduced the seven-star pharmacist concept, and when?', 'The World Health Organization, March 2014', 1],
    ['The seven roles', 'Caregiver, decision-maker, communicator, manager, life-long learner, teacher, leader', 1],
    ['Role that provides the link between physicians and patients', 'Communicator', 2],
    ['Role that plays a pivotal part in setting medicines policy', 'Decision-maker', 2],
    ['Role that creates a vision and motivates others to achieve it', 'Leader', 3]
  ],
  questions: [
    ['per2-ss-who', 'r', 1, 'The seven-star pharmacist concept was introduced by:', ['The World Health Organization in March 2014', 'Stated in the article (page 1).'], ['FIP in 1992', 'FIP wrote GPP standards in 1992 (GPP page 5).'], ['Hepler and Strand in 1990', 'They coined “pharmaceutical care” (page 1).'], ['The PPhA in 2015', 'The PPhA developed the PhilPSP in 2015 (Canvas Module 4).']],
    ['per2-ss-not', 'r', 1, 'Which is NOT one of the seven stars?', ['Researcher', 'Not among the seven; the roles are caregiver, decision-maker, communicator, manager, life-long learner, teacher, leader (page 1).'], ['Teacher', 'One of the seven (page 1).'], ['Manager', 'One of the seven (page 1).'], ['Life-long learner', 'One of the seven (page 1).']],
    ['per2-ss-dec', 'r', 2, 'Which role includes playing a pivotal role in setting medicines policy at local and national levels?', ['Decision-maker', 'Stated under decision-maker (page 2).'], ['Leader', 'Leader is about vision and motivation (page 3).'], ['Caregiver', 'Caregiver is about high-quality caring services (page 2).'], ['Teacher', 'Teacher is about educating others (page 2).']],
    ['per2-ss-comm', 'r', 2, 'The pharmacist “must provide a link between physicians and patient, and to other health care professionals” as a:', ['Communicator', 'Stated under communicator (page 2).'], ['Manager', 'Manager handles resources (page 2).'], ['Decision-maker', 'Decision-maker handles decisions on resource use (page 2).'], ['Life-long learner', 'Life-long learner keeps competence up (page 2).']],
    ['per2-ss-mgr', 'r', 2, 'Managing manpower, physical and financial resources and drug label information belongs to the role of:', ['Manager', 'Stated under manager (page 2).'], ['Caregiver', 'Caregiver is about caring services (page 2).'], ['Teacher', 'Teacher is about educating others (page 2).'], ['Communicator', 'Communicator links physicians and patients (page 2).']],
    ['per2-ss-acpe', 'r', 2, 'Under life-long learner, the article quotes a definition of CPD from:', ['The Accreditation Council for Pharmacy Education (ACPE)', 'Stated in the article (page 2).'], ['The World Health Organization', 'The article cites ACPE for CPD (page 2).'], ['The Professional Regulation Commission', 'The article cites ACPE for CPD (page 2).'], ['RA 10912', 'The article cites ACPE for CPD (page 2).']],
    ['per2-ss-lead', 'r', 3, 'In the article, a leader is described as one who:', ['Creates an idea or vision and motivates other team members to achieve it', 'Stated under leader (page 3).'], ['Avoids differences of opinion', 'A leader continually encourages constructive differences (page 3).'], ['Is egocentric and mission-driven', 'A leader is mission-driven without being egocentric (page 3).'], ['Works alone', 'A leader motivates team members (page 3).']],
    ['per2-ss-teach', 'r', 3, 'According to the article, teaching sessions for emerging pharmacists are best conducted:', ['In actual practice settings', 'Stated under teacher (page 3).'], ['Only in lecture halls', 'The article says actual practice settings (page 3).'], ['Online only', 'The article says actual practice settings (page 3).'], ['After licensure only', 'The article says actual practice settings (page 3).']],
    ['per2-ss-care', 'r', 2, 'The caregiver role asks pharmacists to view their practice as:', ['Integrated and continuous with the health care system and other health professionals', 'Stated under caregiver (page 2).'], ['Separate from other health professionals', 'The article says integrated and continuous (page 2).'], ['Limited to dispensing', 'The article says integrated and continuous (page 2).'], ['A business first', 'The article says integrated and continuous (page 2).']]
  ]
};
