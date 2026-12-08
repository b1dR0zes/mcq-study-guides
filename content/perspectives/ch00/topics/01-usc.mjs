/* 0.1 History and identity of USC. Source: Orientation slides page 2 (the historical marker), 3 (mottos), 4 (hymn and buildings), 5 (USC Cabinet), and the Canvas page "Short history of USC" (ocv:5). */
import { PICON as ICON } from '../../../../lib/figures-persp.mjs';

export default {
  slug: 'usc',
  number: '0.1',
  title: 'History and identity of USC',
  pages: [2, 5],
  intro: { html: 'USC began in <b>1779</b> as the <b>Seminario de San Carlos</b>. It was placed under the <b>Society of the Divine Word (SVD)</b> in <b>1935</b> and became a <b>university in 1948</b>. Its mottos are <b>Witness to the Word</b>, <b>Scientia · Virtus · Devotio</b>, and <b>Education with a Mission</b>.', page: [2, 3] },
  quick: [
    {
      type: 'flow',
      id: 'marker',
      title: 'USC timeline, from the historical marker',
      page: 2,
      steps: [
        { title: '1779', text: 'Seminario de San Carlos, set up at the instance of Bishop Mateo Joaquin Rubio de Arevalo, on the former site of the Jesuits’ Colegio San Ildefonso' },
        { title: '1825', text: 'Became the Seminario Conciliar de San Carlos' },
        { title: '1867', text: 'Run by the Vincentians; renamed Seminario-Colegio de San Carlos' },
        { title: '1894', text: 'Sergio Osmeña, later fourth President of the Philippines, among the first graduates given a bachelor’s degree' },
        { title: '1911', text: 'Formed as a corporation under Rector Jacinto Villalain' },
        { title: '1922', text: 'Separated from the seminary' },
        { title: '1930', text: 'Transferred to the site of the marker' },
        { title: '1935', text: 'Placed under the Society of the Divine Word (SVD)' },
        { title: '1945', text: 'Reopened after the Second World War' },
        { title: '1948', text: 'Became a university' },
        { title: '1970', text: 'Fr. Amante Castillo, first Filipino president' }
      ]
    },
    {
      type: 'figureGrid',
      id: 'mottos',
      title: 'The three USC mottos',
      page: 3,
      cols: 3,
      items: [
        { svg: ICON.book, label: 'Witness to the Word', value: 'USC motto' },
        { svg: ICON.star, label: 'Scientia · Virtus · Devotio', value: 'The three core values on the USC seal' },
        { svg: ICON.school, label: 'Education with a Mission', value: 'USC motto' }
      ],
      caption: 'Simplified icons.'
    },
    {
      type: 'table',
      id: 'cabinet',
      title: 'USC Cabinet',
      page: 5,
      columns: [{ label: 'Office' }, { label: 'Holder', recall: true }],
      rows: [
        ['President', 'Fr. Francisco Antonio T. Estepa, SVD'],
        ['Vice President for Academic Affairs', 'Fr. Jesuraj Anthoniappen, SVD'],
        ['Vice President for Finance', 'Fr. Arthur Z. Villanueva, SVD'],
        ['Vice President for Administration', 'Joan S. Largo']
      ]
    },
    {
      type: 'hook',
      items: ['Marker years in order: <b>1779</b> seminary → <b>1935</b> SVD → <b>1948</b> university. “Seminary, SVD, university.”']
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: '<b>1935</b> is when USC came under the SVD; <b>1948</b> is when it became a university. The Canvas page gives both years.', page: 'ocv:5' },
        { html: '<b>1945</b> is the reopening after the Second World War, not the founding. The seminary dates from <b>1779</b>.', page: 2 },
        { html: 'Before the SVD, the seminary was run by the <b>Vincentians</b> (from 1867). The site it started on was the Jesuits’ Colegio San Ildefonso.', page: 2 }
      ]
    }
  ],
  full: [
    {
      id: 'usc-history',
      title: 'History',
      page: 2,
      groups: [
        ['Seminary years', [['1779: Seminario de San Carlos, at the instance of Bishop Mateo Joaquin Rubio de Arevalo, on the former site of the Jesuits’ Colegio San Ildefonso. 1825: Seminario Conciliar de San Carlos. 1867: Vincentians; renamed Seminario-Colegio de San Carlos.', 2]]],
        ['Graduates and corporation', [['1894: Sergio Osmeña, fourth President of the Philippines, one of the first graduates given a bachelor’s degree. 1911: corporation under Rector Jacinto Villalain. 1922: separated from the seminary. 1930: moved to the present site.', 2]]],
        ['SVD and university', [['1935: placed under the Society of the Divine Word. 1945: reopened after the Second World War. 1948: became a university. 1970: Fr. Amante Castillo, first Filipino president.', 2]]],
        ['Canvas page', [['USC is a Catholic educational institution run since 1935 by SVD missionaries, and a university since 1948. It offers kindergarten (including a Montessori academy) through graduate school.', 'ocv:5']]]
      ]
    },
    {
      id: 'usc-identity',
      title: 'Mottos, hymn and cabinet',
      page: [3, 5],
      groups: [
        ['Mottos', [['Witness to the Word; Scientia, Virtus, Devotio; Education with a Mission.', 3]]],
        ['Hymn and buildings', [['The slide shows the USC Hymn (2025 revision) beside two photos of campus buildings.', 4]]],
        ['USC Cabinet', [['President: Fr. Francisco Antonio T. Estepa, SVD. VP for Academic Affairs: Fr. Jesuraj Anthoniappen, SVD. VP for Finance: Fr. Arthur Z. Villanueva, SVD. VP for Administration: Joan S. Largo.', 5]]]
      ]
    }
  ],
  summary: [
    '1779: Seminario de San Carlos. 1825: Seminario Conciliar. 1867: Vincentians, Seminario-Colegio de San Carlos.',
    '1911: corporation. 1922: separated from the seminary. 1935: SVD. 1945: reopened. 1948: university. 1970: first Filipino president.',
    'Mottos: Witness to the Word; Scientia, Virtus, Devotio; Education with a Mission.'
  ],
  rapid: [
    ['Year USC began as the Seminario de San Carlos', '1779', 2],
    ['Year USC was placed under the SVD', '1935', 2],
    ['Year USC became a university', '1948', 2],
    ['Bishop at whose instance the seminary was set up', 'Bishop Mateo Joaquin Rubio de Arevalo', 2],
    ['Order that ran the seminary from 1867', 'The Vincentians', 2],
    ['Graduate who became fourth President of the Philippines', 'Sergio Osmeña (1894)', 2],
    ['First Filipino president of USC (1970)', 'Fr. Amante Castillo', 2],
    ['USC President on the Cabinet slide', 'Fr. Francisco Antonio T. Estepa, SVD', 5]
  ],
  questions: [
    ['per0-us-1779', 'r', 2, 'USC traces its beginning to 1779, when it was set up as the:', ['Seminario de San Carlos', 'On the historical marker (page 2).'], ['Colegio San Ildefonso', 'That was the Jesuits’ school on the earlier site (page 2).'], ['Seminario Conciliar de San Carlos', 'That name came in 1825 (page 2).'], ['Seminario-Colegio de San Carlos', 'That name came in 1867 (page 2).']],
    ['per0-us-svd', 'r', 2, 'In what year was USC placed under the Society of the Divine Word?', ['1935', 'On the marker and the Canvas page (page 2).'], ['1948', 'USC became a university in 1948 (page 2).'], ['1911', 'In 1911 it was formed as a corporation (page 2).'], ['1945', 'In 1945 it reopened after the war (page 2).']],
    ['per0-us-univ', 'r', 2, 'USC became a university in:', ['1948', 'On the marker (page 2).'], ['1935', 'That is when the SVD took over (page 2).'], ['1922', 'That is when it separated from the seminary (page 2).'], ['1970', 'That is when the first Filipino president served (page 2).']],
    ['per0-us-vinc', 'r', 2, 'The seminary was run by which group from 1867, when it was renamed Seminario-Colegio de San Carlos?', ['The Vincentians', 'On the marker (page 2).'], ['The Jesuits', 'The Jesuits’ Colegio San Ildefonso stood on the earlier site (page 2).'], ['The Society of the Divine Word', 'The SVD came in 1935 (page 2).'], ['The Dominicans', 'Not on the marker (page 2).']],
    ['per0-us-osm', 'r', 2, 'Which USC graduate of 1894 later became the fourth President of the Philippines?', ['Sergio Osmeña', 'On the marker (page 2).'], ['Jacinto Villalain', 'He was the rector in 1911 (page 2).'], ['Amante Castillo', 'He was USC’s first Filipino president, 1970 (page 2).'], ['Mateo Joaquin Rubio de Arevalo', 'He was the bishop behind the 1779 seminary (page 2).']],
    ['per0-us-motto', 'r', 3, 'Which set is the three core values on the USC seal?', ['Scientia, Virtus, Devotio', 'On the motto slide (page 3).'], ['Fides, Spes, Caritas', 'Not on the slide (page 3).'], ['Veritas, Unitas, Caritas', 'Not on the slide (page 3).'], ['Pro Deo, Pro Patria, Pro Scientia', 'Not on the slide (page 3).']],
    ['per0-us-cast', 'r', 2, 'The first Filipino president of USC, in 1970, was:', ['Fr. Amante Castillo', 'On the marker (page 2).'], ['Fr. Francisco Antonio T. Estepa, SVD', 'He is the current President on the Cabinet slide (page 5).'], ['Fr. Robert Hoeppener, SVD', 'He was regent of the College of Pharmacy (page 12).'], ['Rector Jacinto Villalain', 'He was rector in 1911 (page 2).']]
  ]
};
