/* 4.2 The Board of Pharmacy and licensure. Source: RA 10918 (lawphil text) Secs. 6–20 and 41. */
import { PICON as ICON } from '../../../../lib/figures-persp.mjs';

export default {
  slug: 'board-licensure',
  number: '4.2',
  title: 'The Board of Pharmacy and licensure',
  pages: 'ra:6-20',
  intro: { html: 'The <b>Professional Regulatory Board of Pharmacy</b> (PRBP, “the Board”) sits under the PRC: a <b>Chairperson and two members</b>. To be licensed, a candidate passes an exam held <b>twice a year</b> with a <b>75%</b> general average and no subject below <b>50%</b>.', page: 'ra:6-17' },
  quick: [
    {
      type: 'flow',
      id: 'appoint',
      title: 'How Board members are appointed (Sec. 6)',
      page: 'ra:6',
      steps: [
        { title: 'APO', text: 'submits 5 nominees for each position.' },
        { title: 'PRC', text: 'submits 3 recommendees for each position, ranked by preference.' },
        { title: 'President of the Philippines', text: 'appoints the Chairperson and the 2 members.' }
      ]
    },
    {
      type: 'figureGrid',
      id: 'quals',
      title: 'Qualifications of Board members (Sec. 7)',
      page: 'ra:7',
      cols: 6,
      items: [
        { svg: ICON.globe, label: 'Citizen', value: 'Filipino citizen, resident at least 5 years' },
        { svg: ICON.cert, label: 'Licensed', value: 'Registered, licensed pharmacist; master’s degree preferred' },
        { svg: ICON.store, label: 'Practice', value: 'Active practice for the past 10 years' },
        { svg: ICON.shield, label: 'Record', value: 'No conviction for a crime of moral turpitude' },
        { svg: ICON.people, label: 'APO', value: 'Member in good standing 5 years, not an officer or trustee' },
        { svg: ICON.school, label: 'No conflict', value: 'Not faculty or school officer; no interest in a review center' }
      ],
      caption: 'Simplified icons.'
    },
    {
      type: 'table',
      id: 'exam',
      title: 'Licensure numbers',
      page: 'ra:9-20',
      columns: [{ label: 'Rule' }, { label: 'Value', recall: true }],
      rows: [
        ['Board term (Sec. 9)', '3 years; reappointment once; no more than 2 terms or 6 years'],
        ['First Board (Sec. 9)', 'Chairperson 3 years, first member 2 years, second member 1 year'],
        ['Exam schedule (Sec. 16)', 'Two times a year'],
        ['Passing (Sec. 17)', 'General weighted average 75%, no subject below 50%'],
        ['Failed 3 times (Sec. 17)', 'Must take a refresher program before the next exam'],
        ['Ratings to PRC (Sec. 18)', 'Within 3 working days after the last exam day'],
        ['PIC renewal (Sec. 20)', 'Every 3 years, with a COGS from the APO and proof of CPD'],
        ['Decisions final (Sec. 8)', '15 days after notice, unless appealed to the PRC']
      ]
    },
    {
      type: 'figureGrid',
      id: 'exam-quals',
      title: 'Who may take the licensure exam (Sec. 14)',
      page: 'ra:14',
      cols: 4,
      items: [
        { svg: ICON.globe, label: 'Citizenship', value: 'Filipino, or a country with reciprocity' },
        { svg: ICON.heart, label: 'Character', value: 'Good moral character and reputation' },
        { svg: ICON.grad, label: 'Degree', value: 'BS Pharmacy or equivalent (CHED-recognized)' },
        { svg: ICON.hospital, label: 'Internship', value: 'Board-approved internship completed' }
      ],
      caption: 'Simplified icons.'
    },
    {
      type: 'hook',
      items: ['Board numbers: <b>5 → 3 → 1</b> (APO nominees, PRC recommendees, one appointee per seat). Exam: <b>2×</b> a year, pass at <b>75/50</b>, refresher after <b>3</b> fails.']
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Board members may be APO <b>members</b> but not APO <b>officers or trustees</b>.', page: 'ra:7' },
        { html: 'The President appoints and also suspends or removes Board members, on PRC recommendation.', page: 'ra:6,11' },
        { html: 'COR is issued after passing; PIC is the card renewed every 3 years.', page: 'ra:20' }
      ]
    }
  ],
  full: [
    {
      id: 'board',
      title: 'The Board',
      page: 'ra:6-12',
      groups: [
        ['Creation', [['Created under the administrative control and supervision of the PRC; a Chairperson and two members.', 'ra:6']]],
        ['Qualifications', [['Citizen and resident 5 years; licensed pharmacist, master’s preferred; 10 years active practice; no moral turpitude conviction; APO member 5 years but not officer or trustee; not faculty or school officer, no review-center interest.', 'ra:7']]],
        ['Selected powers', [['(c) prepare and rate the licensure exam, with syllabi in consultation with academe and CHED; (d) recommend issuing, suspending, revoking or reinstating the COR, PIC or STP; (g) promulgate the Pharmacists Code of Ethics with the APO.', 'ra:8'], ['(f) regulate practice, including pharmacy technicians, assistants and aides; inspect establishments and HEIs. (l) CPD guidelines with the APO. (n) accredit Specialty Boards of Pharmacy.', 'ra:8']]],
        ['Term', [['3 years; may be reappointed for another 3; at most 2 terms or 6 years. First Board: 3, 2 and 1 years.', 'ra:9']]],
        ['Removal', [['By the President, on PRC recommendation after due process: gross neglect, incompetence or dishonesty; exam manipulation or leaks; moral turpitude conviction; unprofessional, unethical, immoral or dishonorable conduct.', 'ra:11']]]
      ]
    },
    {
      id: 'licensure',
      title: 'Examination, registration and licensure',
      page: 'ra:13-20',
      groups: [
        ['Exam', [['Required for registration unless exempted.', 'ra:13'], ['Qualifications: citizenship or reciprocity, good moral character, BS Pharmacy, Board-approved internship.', 'ra:14']]],
        ['Subjects', [['Pharmacy science and practice; inorganic, organic and qualitative/quantitative pharmaceutical chemistry; pharmacognosy and plant chemistry; biochemistry; microbiology and parasitology; physical pharmacy; biopharmaceutics; pharmacology and toxicology; manufacturing, QA and instrumentation; calculations; drug delivery systems; hospital and clinical pharmacy; dispensing and medication counseling; administration and management; public health; legal pharmacy; ethics.', 'ra:15']]],
        ['Ratings', [['Twice a year. Pass: 75% average, no subject below 50%. Third failure: refresher program first. Board reports ratings within 3 working days.', 'ra:16-18']]],
        ['After passing', [['Oath before a Board member, PRC officer or anyone authorized to administer oaths.', 'ra:19'], ['COR issued; PIC issued and renewed every 3 years with a COGS from the APO and CPD proof.', 'ra:20']]]
      ]
    },
    {
      id: 'apo',
      title: 'The APO',
      page: 'ra:41',
      groups: [['Integration', [['One national organization registered with the SEC, recognized by the Board and PRC as the only integrated and accredited professional organization of pharmacists. Registered pharmacists become members automatically; membership does not bar other associations.', 'ra:41']]]]
    }
  ],
  summary: [
    'Board: Chairperson + 2 members under the PRC; APO gives 5 nominees, PRC 3 recommendees, the President appoints.',
    'Qualifications: citizen 5 years, licensed, 10 years practice, no moral turpitude, APO member 5 years (not officer), no school or review-center ties.',
    'Term 3 years, max 2 terms (6 years). Exam twice a year; pass 75% with no subject below 50%; refresher after 3 fails.',
    'COR after passing; PIC renewed every 3 years with COGS and CPD.'
  ],
  rapid: [
    ['Board composition', 'A Chairperson and two members', 'ra:6'],
    ['Nominees per position from the APO', 'Five', 'ra:6'],
    ['Recommendees per position from the PRC', 'Three', 'ra:6'],
    ['Years of active practice required of Board members', 'Ten', 'ra:7'],
    ['Maximum service on the Board', 'Two terms, not more than 6 years', 'ra:9'],
    ['Passing rule of the licensure exam', '75% general weighted average, no subject below 50%', 'ra:17'],
    ['PIC renewal', 'Every 3 years, with COGS from the APO and proof of CPD', 'ra:20']
  ],
  questions: [
    ['per4-bd-comp', 'r', 'ra:6', 'The Professional Regulatory Board of Pharmacy is composed of:', ['A Chairperson and two members', 'Stated in the Act (RA 10918 Sec. 6).'], ['A Chairperson and four members', 'The Act says two members (RA 10918 Sec. 6).'], ['Three co-chairs', 'The Act says a Chairperson and two members (RA 10918 Sec. 6).'], ['Five members elected by the APO', 'The President appoints; the APO only nominates (RA 10918 Sec. 6).']],
    ['per4-bd-appt', 'r', 'ra:6', 'Board members are appointed by:', ['The President, from 3 PRC recommendees drawn from 5 APO nominees per position', 'Stated in the Act (RA 10918 Sec. 6).'], ['The PRC Chairperson, from APO nominees', 'The President appoints (RA 10918 Sec. 6).'], ['The APO, by election', 'The APO submits nominees only (RA 10918 Sec. 6).'], ['The Secretary of Health', 'The President appoints (RA 10918 Sec. 6).']],
    ['per4-bd-prac', 'r', 'ra:7', 'At nomination, a Board member must have been in active practice of pharmacy for the past:', ['10 years', 'Qualification (c) (RA 10918 Sec. 7).'], ['5 years', 'Five years is for residency and APO membership (RA 10918 Sec. 7).'], ['3 years', 'Three years is the term of office (RA 10918 Sec. 9).'], ['15 years', 'The Act says ten (RA 10918 Sec. 7).']],
    ['per4-bd-apo', 'r', 'ra:7', 'Regarding the APO, a Board nominee must be:', ['A member in good standing for at least 5 years, but not an officer or trustee', 'Qualification (e) (RA 10918 Sec. 7).'], ['The current APO president', 'Officers and trustees are excluded (RA 10918 Sec. 7).'], ['A trustee for at least 5 years', 'Officers and trustees are excluded (RA 10918 Sec. 7).'], ['Not a member of the APO', 'Membership for 5 years is required (RA 10918 Sec. 7).']],
    ['per4-bd-term', 'r', 'ra:9', 'A Board member may hold office for no more than:', ['Two terms, or 6 years', 'Stated in the Act (RA 10918 Sec. 9).'], ['One term of 3 years', 'Reappointment for another 3 years is allowed (RA 10918 Sec. 9).'], ['Three terms, or 9 years', 'The limit is two terms (RA 10918 Sec. 9).'], ['Ten years', 'The limit is 6 years (RA 10918 Sec. 9).']],
    ['per4-lic-pass', 'r', 'ra:17', 'To pass the Pharmacists Licensure Examination, a candidate needs:', ['A 75% general weighted average with no subject below 50%', 'Stated in the Act (RA 10918 Sec. 17).'], ['A 75% average with no subject below 60%', 'The subject floor is 50% (RA 10918 Sec. 17).'], ['A 70% average with no subject below 50%', 'The average is 75% (RA 10918 Sec. 17).'], ['At least 50% in every subject only', 'A 75% average is also needed (RA 10918 Sec. 17).']],
    ['per4-lic-fail', 'r', 'ra:17', 'An applicant who fails the licensure exam for the third time must:', ['Take a refresher program in an accredited institution before the next exam', 'Stated in the Act (RA 10918 Sec. 17).'], ['Wait five years', 'The Act requires a refresher program (RA 10918 Sec. 17).'], ['Repeat the BS Pharmacy degree', 'The Act requires a refresher program (RA 10918 Sec. 17).'], ['Stop applying permanently', 'The Act requires a refresher program (RA 10918 Sec. 17).']],
    ['per4-lic-freq', 'r', 'ra:16', 'The Pharmacists Licensure Examination is given:', ['Two times a year', 'Stated in the Act (RA 10918 Sec. 16).'], ['Once a year', 'The Act says two times (RA 10918 Sec. 16).'], ['Three times a year', 'The Act says two times (RA 10918 Sec. 16).'], ['Every two years', 'The Act says two times a year (RA 10918 Sec. 16).']],
    ['per4-lic-pic', 'r', 'ra:20', 'The PIC is renewed every 3 years upon presentation of:', ['A Certificate of Good Standing from the APO and proof of CPD', 'Stated in the Act (RA 10918 Sec. 20).'], ['A new licensure exam result', 'No re-examination is required (RA 10918 Sec. 20).'], ['A clearance from the FDA', 'The Act names the COGS and CPD (RA 10918 Sec. 20).'], ['A master’s degree', 'The Act names the COGS and CPD (RA 10918 Sec. 20).']]
  ]
};
