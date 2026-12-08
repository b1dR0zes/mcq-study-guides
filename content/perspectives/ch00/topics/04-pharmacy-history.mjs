/* 0.4 History of the College/Department of Pharmacy. Source: Orientation slides page 8 (RH Bldg), 12 and 13 (brief history: dates, events and personalities). */
import { PICON as ICON } from '../../../../lib/figures-persp.mjs';

export default {
  slug: 'pharmacy-history',
  number: '0.4',
  title: 'History of the College/Department of Pharmacy',
  pages: [8, 13],
  intro: { html: 'Pharmacy at USC started on <b>P. Del Rosario Street</b>. The <b>first batch of Pharmacy graduates</b> came in <b>1950</b>, and BS Pharmacy got <b>government recognition on July 1, 1951</b>. The program moved to <b>Talamban</b> in <b>1981</b>, and became a department of the new <b>SHCP</b> in <b>2011</b>.', page: [12, 13] },
  quick: [
    {
      type: 'flow',
      id: 'dates',
      title: 'Important dates and events',
      page: [12, 13],
      steps: [
        { title: 'USC, P. Del Rosario Street', text: 'Listed with Fr. Ernest Hoerdemann, SVD' },
        { title: 'July 1947', text: 'Listed with Dean Concepcion C. Aranda, MD' },
        { title: '1947 to 1981', text: 'Main Campus/DC' },
        { title: '1950', text: 'First batch of Pharmacy graduates; listed with Dean Luz Catan' },
        { title: 'July 1, 1951', text: 'BS Pharmacy government recognition' },
        { title: 'January 1952', text: 'Estrella Veloso-Najarro, top 2 (class 1951)' },
        { title: '1953 to 1963', text: 'Fr. Robert Hoeppener, SVD, regent of the College of Pharmacy' },
        { title: '1954', text: 'Rosita Ty Derecho, top 1' },
        { title: '1981', text: 'Transferred to the Talamban campus' },
        { title: '2004', text: 'Health Sciences Bldg, now the Robert Hoeppener (RH) Bldg' },
        { title: '2011', text: 'School of Health Care Professions established' }
      ]
    },
    {
      type: 'table',
      id: 'deans',
      title: 'Deans from 1968',
      page: 13,
      columns: [{ label: 'Years' }, { label: 'Dean', recall: true }],
      rows: [
        ['1968–1993', 'Dr. Leticia Gomez Cabrera'],
        ['1993–2000', 'Marilyn Y. Tiu'],
        ['2000–2002', 'Amy L. Calumpang'],
        ['2002–2011', 'Yolanda C. Deliman'],
        ['2011–2013', 'Antonia F. Pascual, RN'],
        ['2013–2021', 'Yolanda C. Deliman, RPh'],
        ['2021 to present', 'Dr. Gerard Lee See, RPh']
      ],
      caption: 'From 2011 the deans head the School of Health Care Professions.'
    },
    {
      type: 'figureGrid',
      id: 'rh',
      title: 'Robert Hoeppener (RH) Building',
      page: [8, 13],
      cols: 2,
      items: [
        { svg: ICON.office, label: 'RH Bldg, Talamban campus', value: 'Home of the department since 2004; first called the Health Sciences Bldg' },
        { svg: ICON.person, label: 'Fr. Robert Hoeppener, SVD', value: 'Regent of the College of Pharmacy, 1953 to 1963' }
      ],
      caption: 'Simplified icons.'
    },
    {
      type: 'hook',
      items: ['“<b>47-50-51</b>”: start, first graduates, recognition. Then “<b>81-04-11</b>”: Talamban, RH Bldg, SHCP.']
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: '<b>1950</b> is the first batch of graduates; <b>July 1, 1951</b> is government recognition of BS Pharmacy.', page: 12 },
        { html: 'Estrella Veloso-Najarro was <b>top 2</b> (January 1952, class 1951). Rosita Ty Derecho was <b>top 1</b> (1954).', page: 12 },
        { html: 'Fr. Robert Hoeppener was <b>regent</b>, not dean. The RH Bldg is named after him.', page: [12, 13] }
      ]
    }
  ],
  full: [
    {
      id: 'early',
      title: 'Early years',
      page: 12,
      groups: [
        ['Start', [['USC (P. Del Rosario Street), with Fr. Ernest Hoerdemann, SVD. July 1947, with Dean Concepcion C. Aranda, MD. 1950: first batch of Pharmacy graduates, with Dean Luz Catan.', 12]]],
        ['Recognition and topnotchers', [['July 1, 1951: BS Pharmacy government recognition. January 1952: Estrella Veloso-Najarro, top 2 (class 1951). 1954: Rosita Ty Derecho, top 1.', 12]]],
        ['Regent', [['1953 to 1963: Fr. Robert Hoeppener, SVD, regent of the College of Pharmacy.', 12]]]
      ]
    },
    {
      id: 'later',
      title: 'Campuses and deans',
      page: [8, 13],
      groups: [
        ['Campuses', [['1947 to 1981: Main Campus/DC. 1981: moved to the Talamban campus. 2004: Health Sciences Bldg, now the Robert Hoeppener (RH) Bldg, Talamban campus.', 13], ['The RH Bldg slide: USC Talamban campus, since 2004.', 8]]],
        ['Deans', [['1968–1993 Dr. Leticia Gomez Cabrera; 1993–2000 Marilyn Y. Tiu; 2000–2002 Amy L. Calumpang; 2002–2011 Yolanda C. Deliman.', 13]]],
        ['SHCP', [['2011: School of Health Care Professions established. Deans: 2011–2013 Antonia F. Pascual, RN; 2013–2021 Yolanda C. Deliman, RPh; 2021 to present Dr. Gerard Lee See, RPh.', 13]]]
      ]
    }
  ],
  summary: [
    '1950: first Pharmacy graduates. July 1, 1951: BS Pharmacy government recognition.',
    '1953–1963: Fr. Robert Hoeppener, SVD, regent. 1981: moved to Talamban. 2004: Health Sciences Bldg, now RH Bldg.',
    '2011: SHCP established. Dean from 2021: Dr. Gerard Lee See, RPh.'
  ],
  rapid: [
    ['First batch of Pharmacy graduates', '1950', 12],
    ['Government recognition of BS Pharmacy', 'July 1, 1951', 12],
    ['Regent of the College of Pharmacy, 1953 to 1963', 'Fr. Robert Hoeppener, SVD', 12],
    ['Year Pharmacy moved to the Talamban campus', '1981', 13],
    ['Year the SHCP was established', '2011', 13],
    ['Dean from 1968 to 1993', 'Dr. Leticia Gomez Cabrera', 13],
    ['Dean from 2021 to present', 'Dr. Gerard Lee See, RPh', 13],
    ['Topnotcher, top 1, 1954', 'Rosita Ty Derecho', 12]
  ],
  questions: [
    ['per0-ph-1951', 'r', 12, 'BS Pharmacy at USC received government recognition on:', ['July 1, 1951', 'On the brief history slide (page 12).'], ['July 1947', 'An earlier entry on the slide (page 12).'], ['January 1952', 'That is when Estrella Veloso-Najarro placed top 2 (page 12).'], ['1950', 'That is the first batch of graduates (page 12).']],
    ['per0-ph-1950', 'r', 12, 'The first batch of USC Pharmacy graduates came out in:', ['1950', 'On the brief history slide (page 12).'], ['1947', 'The slide lists July 1947 earlier (page 12).'], ['1951', 'July 1, 1951 is government recognition (page 12).'], ['1954', '1954 is Rosita Ty Derecho, top 1 (page 12).']],
    ['per0-ph-regent', 'r', 12, 'Who served as regent of the College of Pharmacy from 1953 to 1963?', ['Fr. Robert Hoeppener, SVD', 'On the brief history slide (page 12).'], ['Fr. Ernest Hoerdemann, SVD', 'Listed with the P. Del Rosario Street start (page 12).'], ['Fr. Amante Castillo', 'First Filipino president of USC, 1970 (page 2).'], ['Dr. Leticia Gomez Cabrera', 'Dean, 1968 to 1993 (page 13).']],
    ['per0-ph-tal', 'r', 13, 'In what year did Pharmacy transfer to the Talamban campus?', ['1981', 'On the brief history slide (page 13).'], ['2004', 'That is the Health Sciences (RH) Bldg (page 13).'], ['1947', 'Pharmacy was at the Main Campus/DC from 1947 (page 13).'], ['2011', 'That is when the SHCP was established (page 13).']],
    ['per0-ph-rh', 'r', 13, 'The Health Sciences Building of 2004 is now called the:', ['Robert Hoeppener (RH) Building', 'On the history and RH Bldg slides (pages 8, 13).'], ['Fr. Ernest Hoerdemann Building', 'Not on the slides (page 13).'], ['SVD Building', 'Not on the slides (page 13).'], ['Cabrera Hall', 'Not on the slides (page 13).']],
    ['per0-ph-shcp', 'r', 13, 'The School of Health Care Professions was established in:', ['2011', 'On the brief history slide (page 13).'], ['2004', 'That is the Health Sciences (RH) Bldg (page 13).'], ['1981', 'That is the move to Talamban (page 13).'], ['2021', 'That is when the current dean began (page 13).']],
    ['per0-ph-dean', 'r', 13, 'Who has been dean from 2021 to the present?', ['Dr. Gerard Lee See, RPh', 'On the brief history slide (page 13).'], ['Antonia F. Pascual, RN', 'Dean 2011 to 2013 (page 13).'], ['Marilyn Y. Tiu', 'Dean 1993 to 2000 (page 13).'], ['Amy L. Calumpang', 'Dean 2000 to 2002 (page 13).']],
    ['per0-ph-top1', 'r', 12, 'Which USC Pharmacy graduate placed top 1 in 1954?', ['Rosita Ty Derecho', 'On the brief history slide (page 12).'], ['Estrella Veloso-Najarro', 'She placed top 2 in January 1952 (page 12).'], ['Luz Catan', 'Listed as dean with the 1950 graduates (page 12).'], ['Concepcion C. Aranda', 'Listed as dean with July 1947 (page 12).']]
  ]
};
