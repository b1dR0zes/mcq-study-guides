/* 0.6 The course. Source: Orientation slides page 18 (description and outcomes), 19–21 (content outline), 22 (course policies), 23 (readings);
 * Canvas Orientation pages ocv:1 (About the Course), ocv:2 (title, description, outcomes), ocv:3 (class policy, requirement, grading). */
export default {
  slug: 'course',
  number: '0.6',
  title: 'The course: outcomes, content, policies and grading',
  pages: [18, 23],
  intro: { html: 'PHAR 1103 is a <b>2-unit</b> lecture course, <b>36 hours</b> over an <b>18-week</b> semester, with <b>four summative examinations</b>. It has <b>two course outcomes</b>. Summative exams carry <b>60 to 70%</b> of the grade; formative exams, projects and activities carry <b>30 to 40%</b>.', page: 'ocv:1' },
  quick: [
    {
      type: 'numbers',
      id: 'course-numbers',
      title: 'Course in numbers',
      items: [
        { n: '2 units', label: 'Lecture course', page: 'ocv:1' },
        { n: '36 hours', label: 'Over one semester', page: 'ocv:1' },
        { n: '18 weeks', label: 'Length of the semester', page: 'ocv:1' },
        { n: '4', label: 'Major summative exams: Premidterm, Midterm, Prefinal, Final', page: 'ocv:3' },
        { n: '60–70%', label: 'Summative examinations', page: 'ocv:3' },
        { n: '30–40%', label: 'Formative exams, projects, activities', page: 'ocv:3' }
      ]
    },
    {
      type: 'table',
      id: 'course-outcomes',
      title: 'Course outcomes',
      page: 18,
      columns: [{ label: 'No.' }, { label: 'Outcome', recall: true }],
      rows: [
        ['1', 'Explain the role and responsibilities of the pharmacist, imbued with Carolinian virtues, as an important member of the health care team locally and globally'],
        ['2', 'Demonstrate understanding of the regulations and standards governing pharmacy practice and education, to work professionally and ethically']
      ]
    },
    {
      type: 'table',
      id: 'units',
      title: 'Course content',
      page: [19, 21],
      columns: [{ label: 'Unit' }, { label: 'Covers', recall: true }],
      rows: [
        ['Orientation', 'The course; short history of USC, SHCP and DOP; vision, mission and goals; institutional graduate attributes'],
        ['I. Introduction', 'History, evolution and milestones in pharmacy; scope of practice and essential functions; current and emerging fields'],
        ['II. Attributes and roles', 'Seven/ten-star pharmacist; exclusive and non-exclusive functions under the Philippine Pharmacy Act of 2016; the immunizing pharmacist'],
        ['III. Education and training', 'Evolution of pharmacy education; the curriculum; research; post-graduate training and specialty; CPD'],
        ['IV. Standardization and regulation', 'Licensure exam; practice setting requirements; laws; PhilPSP; FIP GPP; Code of Ethics; FIP Code of Ethics; associations'],
        ['V. Roles in selected areas', 'Roles of pharmacists in selected areas of practice'],
        ['VI. Preparations and dosage forms', 'Pharmaceutical preparations and dosage forms, and the pharmacist in health care']
      ]
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Using <b>AI tools</b>, online resources or electronic aids during assessments is <b>prohibited</b>.', page: 'ocv:3' },
        { html: 'Classes are <b>onsite</b>. Online mode may be used for some schedules only for valid reasons <b>approved by the VPAA</b>.', page: 22 },
        { html: 'Students should visit the PHAR 1103 LMS <b>at least twice a day</b>.', page: 'ocv:1' }
      ]
    }
  ],
  full: [
    {
      id: 'about',
      title: 'About the course',
      page: 18,
      groups: [
        ['Description', [['Orients students to the science and practice of pharmacy: its history, regulations and practice, and pharmacists’ roles in health care. Students learn the value of pharmacy as a health profession, appreciate its history and cultural heritage, and describe pharmacists’ roles, especially in handling medications and delivering health care.', 18]]],
        ['Format', [['2-unit lecture course, 36 hours, for first-year BS Pharmacy students. 18 weeks, four major summative examinations, plus learning activities. Visit the LMS at least twice a day.', 'ocv:1']]]
      ]
    },
    {
      id: 'content-outline',
      title: 'Content',
      page: [19, 21],
      groups: [
        ['Orientation and Units I–II', [['Orientation: the course; USC history, VMG, graduate attributes. Unit I: history and milestones, scope and essential functions, current and emerging fields.', 19], ['Unit II: seven/ten-star pharmacist; exclusive and non-exclusive functions per the Philippine Pharmacy Act of 2016; the immunizing pharmacist. Unit III: education milestones, curriculum, research, post-graduate training and specialty, CPD.', 20]]],
        ['Units IV–VI', [['Unit IV: licensure exam, practice setting requirements, laws, PhilPSP, FIP GPP, Code of Ethics for Filipino Pharmacists, FIP Code of Ethics, associations. Unit V: roles in selected areas of practice. Unit VI: preparations, dosage forms and the pharmacist in health care.', 21]]]
      ]
    },
    {
      id: 'policies',
      title: 'Policies and grading',
      page: [22, 23],
      groups: [
        ['Canvas and class mode', [['Canvas LMS complements teaching and learning; students must log in and use it regularly. Classes are onsite unless online mode is approved by the VPAA for valid reasons.', 22]]],
        ['Honesty and decorum', [['No plagiarism, fabrication, unauthorized collaboration, cheating, foul words, vandalism or bullying. In online classes: cameras on when asked, real names, mics muted unless speaking; no recording or sharing materials without permission; no AI tools or electronic aids during assessments.', 'ocv:3']]],
        ['Requirement and grading', [['Comply with all formative and summative exams and projects. Formative exams, projects, activities: 30–40%. Summative exams (Premidterm, Midterm, Prefinal, Final): 60–70%.', 'ocv:3']]],
        ['Readings', [['Basic readings include Ansel’s Pharmaceutical Dosage Forms and Drug Delivery Systems and histories of pharmacy. Extended readings include RA 10918, the Generics Law (RA 6675), RA 8203, RA 9711, FIP GPP and PhilPSP.', 23]]]
      ]
    }
  ],
  summary: [
    '2 units, 36 hours, 18 weeks, four summative exams.',
    'Grading: formative exams, projects, activities 30–40%; summative exams 60–70%.',
    'Two outcomes: the pharmacist’s role with Carolinian virtues; regulations and standards for professional, ethical work.'
  ],
  rapid: [
    ['Units of PHAR 1103', '2 units (lecture), 36 hours', 'ocv:1'],
    ['Weight of summative examinations', '60 to 70%', 'ocv:3'],
    ['Weight of formative exams, projects and activities', '30 to 40%', 'ocv:3'],
    ['The four summative examinations', 'Premidterm, Midterm, Prefinal, Final', 'ocv:3'],
    ['Office that approves online mode for certain schedules', 'The VPAA', 22]
  ],
  questions: [
    ['per0-co-grade', 'r', 'ocv:3', 'In PHAR 1103, summative examinations make up what share of the grade?', ['60 to 70%', 'Stated in the grading system (Canvas Orientation page 3).'], ['30 to 40%', 'That is formative exams, projects and activities (Canvas Orientation page 3).'], ['50%', 'Not the stated share (Canvas Orientation page 3).'], ['80 to 90%', 'Not the stated share (Canvas Orientation page 3).']],
    ['per0-co-units', 'r', 'ocv:1', 'PHAR 1103 is a lecture course of:', ['2 units, 36 hours', 'Stated on the About the Course page (Canvas Orientation page 1).'], ['3 units, 54 hours', 'Not the stated load (Canvas Orientation page 1).'], ['1 unit, 18 hours', 'Not the stated load (Canvas Orientation page 1).'], ['2 units, 54 hours', 'The page says 36 hours (Canvas Orientation page 1).']],
    ['per0-co-ai', 'r', 'ocv:3', 'A student uses an AI tool to answer an online quiz. Under the class policy, this is:', ['Prohibited during assessments', 'AI tools, online resources and electronic aids are prohibited during assessments (Canvas Orientation page 3).'], ['Allowed if the answer is cited', 'The policy prohibits them during assessments (Canvas Orientation page 3).'], ['Allowed for formative quizzes only', 'The policy makes no such exception (Canvas Orientation page 3).'], ['Allowed with the group’s consent', 'The policy makes no such exception (Canvas Orientation page 3).']],
    ['per0-co-out', 'r', 18, 'Course outcome 1 asks students to explain the pharmacist’s role and responsibilities, imbued with:', ['Carolinian virtues', 'On the course outcomes slide (page 18).'], ['Seven-star qualities', 'Not the wording of outcome 1 (page 18).'], ['Entrepreneurial skills', 'Not the wording of outcome 1 (page 18).'], ['Research competencies', 'Not the wording of outcome 1 (page 18).']],
    ['per0-co-vpaa', 'r', 22, 'Classes are held onsite. Online mode may be used for certain schedules only when approved by the:', ['VPAA', 'In the course policies (page 22).'], ['Class adviser', 'The policy names the VPAA (page 22).'], ['Student council', 'The policy names the VPAA (page 22).'], ['Department secretary', 'The policy names the VPAA (page 22).']],
    ['per0-co-unit2', 'r', 20, 'In the course content, the immunizing pharmacist is taken up under which unit?', ['Unit II, Attributes and Roles of Pharmacists', 'On the content slide (page 20).'], ['Unit I, Introduction', 'Unit I covers history, scope and fields (page 19).'], ['Unit IV, Standardization and Regulation', 'Unit IV covers licensure, laws and ethics (page 21).'], ['Unit VI, Pharmaceutical Preparations', 'Unit VI covers dosage forms (page 21).']]
  ]
};
