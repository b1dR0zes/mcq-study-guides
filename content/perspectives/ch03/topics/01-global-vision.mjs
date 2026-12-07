/* 3.1 Global vision and education in Asia. Source: Unit 3 pages 2 (topics), 3 (FIP 2016 Nanjing), 4 (needs-based approach), 5 (heading), 6 (10 SEA countries), 7 (education in Asia). */
import { PICON as ICON } from '../../../../lib/figures-persp.mjs';

export default {
  slug: 'global-vision',
  number: '3.1',
  title: 'Global vision and education in Asia',
  pages: [2, 7],
  intro: { html: 'The <b>FIP 2016 Global Vision for Pharmacy Education and Workforce</b> (Nanjing, China declaration) starts from a fact: how pharmaceutical scientists, pharmacists and support staff are educated, trained and used varies worldwide. It calls for a <b>needs-based, outcomes-focused</b> approach.', page: [3, 4] },
  quick: [
    {
      type: 'flow',
      id: 'needs',
      title: 'Needs-based, outcomes-focused approach',
      page: 4,
      steps: [
        { title: 'Education', text: '' },
        { title: 'Training', text: '' },
        { title: 'Workforce development', text: '' },
        { title: 'High quality patient care', text: 'the outcome all three serve.' }
      ]
    },
    {
      type: 'figureGrid',
      id: 'asia',
      title: 'Pharmacy education in Asia varies in…',
      page: 7,
      cols: 3,
      items: [
        { svg: ICON.chart, label: 'Course weights', value: '% weight of pharmaceutical sciences and practice courses' },
        { svg: ICON.hospital, label: 'Internship length', value: 'From 256 hours to 2000 hours; areas differ' },
        { svg: ICON.book, label: 'Clinical pharmacy', value: 'Structure, form and content' }
      ],
      caption: 'Simplified icons.'
    },
    {
      type: 'table',
      id: 'sea',
      title: 'Harmonization of pharmacy education in SEA and Asia: 10 countries',
      page: 6,
      columns: [{ label: '1–5' }, { label: '6–10' }],
      rows: [
        ['Philippines', 'Laos'],
        ['Indonesia', 'Vietnam'],
        ['Malaysia', 'Cambodia'],
        ['Thailand', 'Burma (Myanmar)'],
        ['Singapore', 'Brunei']
      ]
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'The global vision is FIP <b>2016</b>, from <b>Nanjing, China</b>.', page: 3 },
        { html: 'Internship hours in Asia range from <b>256 to 2000</b>; the Philippine program requires <b>1200</b> (3.2).', page: [7, 13] }
      ]
    }
  ],
  full: [
    {
      id: 'unit',
      title: 'Unit topics',
      page: 2,
      groups: [['Five topics', [['Evolution and milestones in pharmacy education; overview of the curriculum; pharmacy research; post-graduate training and specialty; continuing professional development.', 2]]]]
    },
    {
      id: 'vision',
      title: 'Global vision',
      page: [3, 4],
      groups: [['FIP 2016', [['Worldwide variability in how pharmaceutical scientists, pharmacists and support staff are educated, trained and used.', 3], ['Needs-based, outcomes-focused approach to education, workforce development and continuing education and training, for high quality patient care.', 4]]]]
    },
    {
      id: 'asia-notes',
      title: 'Asia',
      page: [5, 7],
      groups: [['Education in Asia', [['Heading: pharmaceutical education in Asia and other countries.', 5], ['Ten countries in SEA and Asia harmonization.', 6], ['Varying course weights, internship of 256–2000 hours, varying clinical pharmacy education.', 7]]]]
    }
  ],
  summary: [
    'FIP 2016 Global Vision (Nanjing): education varies worldwide; use a needs-based, outcomes-focused approach.',
    'Ten SEA/Asian countries in harmonization. Asian internships run 256–2000 hours.'
  ],
  rapid: [
    ['Where the FIP 2016 global vision for pharmacy education was declared', 'Nanjing, China', 3],
    ['Range of internship hours in Asia', '256 to 2000 hours', 7],
    ['Approach called for by the global vision', 'Needs-based, outcomes-focused', 4]
  ],
  questions: [
    ['per3-gv-fip', 'r', 3, 'The Global Vision for Pharmacy Education and Workforce on the slides is from:', ['FIP 2016, Nanjing, China', 'Stated on the slide (page 3).'], ['WHO 1986, Geneva', 'Not on the slide (page 3).'], ['CHED 2021, Manila', 'CHED issued CMO 25 s.2021 (page 13).'], ['FIP 1992, The Hague', 'Not on the slide (page 3).']],
    ['per3-gv-approach', 'r', 4, 'The global vision calls for an approach to education and workforce development that is:', ['Needs-based and outcomes-focused', 'Stated on the slide (page 4).'], ['Product-based and sales-focused', 'Not on the slide (page 4).'], ['Exam-based and memory-focused', 'Not on the slide (page 4).'], ['Lecture-based and time-focused', 'Not on the slide (page 4).']],
    ['per3-gv-intern', 'r', 7, 'In Asia, the length of internship or practical skills training varies from:', ['256 to 2000 hours', 'Stated on the slide (page 7).'], ['100 to 500 hours', 'The slide says 256 to 2000 (page 7).'], ['1200 to 1500 hours', 'The slide says 256 to 2000 (page 7).'], ['6 months to 4 years', 'The slide gives hours: 256 to 2000 (page 7).']],
    ['per3-gv-sea', 'r', 6, 'Which country is NOT on the slide’s list for harmonization of pharmacy education in SEA and Asia?', ['Japan', 'Not on the list of ten (page 6).'], ['Brunei', 'Number 10 on the list (page 6).'], ['Laos', 'Number 6 on the list (page 6).'], ['Cambodia', 'Number 8 on the list (page 6).']],
    ['per3-gv-outcome', 'r', 4, 'In the needs-based approach figure, education, training and workforce development all lead to:', ['High quality patient care', 'Shown on the slide (page 4).'], ['Higher drug sales', 'The slide shows high quality patient care (page 4).'], ['More pharmacy schools', 'The slide shows high quality patient care (page 4).'], ['Faster licensure', 'The slide shows high quality patient care (page 4).']]
  ]
};
