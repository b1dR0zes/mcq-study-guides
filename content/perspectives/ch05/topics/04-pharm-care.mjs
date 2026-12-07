/* 5.4 Pharmaceutical care and the patient. Source: Unit 5 Part 2 pages 2 (accessible, trusted), 3–4 (patient rights and responsibilities), 5–8 (pharmaceutical care, DTP), 9 (PC cycle figure), 10–12 (SALAD/LASA, Tall Man letters table). */
import { PICON as ICON } from '../../../../lib/figures-persp.mjs';

export default {
  slug: 'pharm-care',
  number: '5.4',
  title: 'Pharmaceutical care and the patient',
  pages: 'partb:2-12',
  intro: { html: '<b>Pharmaceutical care</b> (mid 1970s; defined by Hepler and Strand, 1990) is the responsible provision of drug therapy to achieve definite outcomes that improve or maintain a patient’s quality of life. It makes the pharmacist responsible for <b>preventing drug therapy problems</b>.', page: 'partb:6-7' },
  quick: [
    {
      type: 'diagram',
      id: 'care-cycle',
      art: 'pcare',
      title: 'The Pharmaceutical Care Cycle',
      page: 'partb:9',
      caption: 'Simplified redrawing of the slide figure. The patient links to Step 1, with “set priorities for care” beside it. Talking with the patient is vital to uncover drug therapy problems.',
      labels: {
        centre: '<b>Patients</b> receiving or requiring a pharmaceutical product or service',
        s1: '<b>Step 1</b> Assess needs and identify drug problems',
        s2: '<b>Step 2</b> Develop a care plan',
        s3: '<b>Step 3</b> Implement the care plan',
        s4: '<b>Step 4</b> Monitor and review the care plan'
      }
    },
    {
      type: 'table',
      id: 'defs',
      title: 'Definitions',
      page: 'partb:6-8',
      columns: [{ label: 'Term' }, { label: 'Definition', recall: true }],
      rows: [
        ['Pharmaceutical care (Hepler and Strand, 1990)', 'The responsible provision of drug therapy for the purpose of achieving definite outcomes that improve or maintain a patient’s quality of life'],
        ['Drug therapy problem', 'An undesirable event, a patient experience that involves or is suspected to involve drug therapy, and that actually or potentially interferes with a desired patient outcome'],
        ['Pharmaceutical care (principles of practice)', 'Patient-centered, outcomes-oriented practice: with the patient and other providers, promote health, prevent disease, and assess, monitor, initiate and modify medication use so regimens are safe and effective']
      ]
    },
    {
      type: 'table',
      id: 'tallman',
      title: 'Tall Man letters: names confused with each other',
      page: 'partb:12',
      columns: [{ label: 'Drug name with Tall Man letters' }, { label: 'Confused with', recall: true }],
      rows: [
        ['acetaZOLAMIDE', 'acetoHEXAMIDE'],
        ['buPROPion', 'busPIRone'],
        ['chlorproMAZINE', 'chlorproPAMIDE'],
        ['clomiPHENE', 'clomiPRAMINE'],
        ['cycloSERINE', 'cycloSPORINE'],
        ['DAUNOrubicin', 'DOXOrubicin'],
        ['dimenhyDRINATE', 'diphenhydrAMINE'],
        ['DOBUTamine', 'DOPamine']
      ]
    },
    {
      type: 'figureGrid',
      id: 'rights',
      title: 'Patient responsibilities',
      page: 'partb:4',
      cols: 4,
      items: [
        { svg: ICON.handshake, label: 'Courtesy', value: 'Be reasonable and courteous' },
        { svg: ICON.law, label: 'Legal', value: 'Help the pharmacist comply with legal requirements on medicine' },
        { svg: ICON.tablet, label: 'Care', value: 'Use medicine with care' },
        { svg: ICON.chat, label: 'Report', value: 'Report any problems with their medicine' }
      ],
      caption: 'Simplified icons.'
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Pharmaceutical care is described as the <b>philosophy</b> on which clinical pharmacy should be based, encompassing both clinical and social pharmacy.', page: 'partb:13' },
        { html: 'The SALAD/LASA slides show confusable pairs such as Kalium Durules and K-lyte, and similar Coversyl packs.', page: 'partb:10-11' },
        { html: 'Patient’s bill of rights has 11 items, e.g. to get a <b>second opinion</b> and to see a pharmacist <b>identified by name</b>.', page: 'partb:3' }
      ]
    }
  ],
  full: [
    {
      id: 'patient',
      title: 'The patient’s viewpoint',
      page: 'partb:2-4',
      groups: [
        ['Trust', [['As the experts in medicines, pharmacists are known as an accessible and trusted source of advice and treatment.', 'partb:2']]],
        ['Bill of rights', [['Dignity; pharmacist identified by name; confidentiality; GPP-compliant pharmacy; honesty about medical funding; advice and counselling; right medicine in right quantity; safe, quality, effective medicines; complain or express a need; take part in decisions; second opinion.', 'partb:3']]],
        ['Responsibilities', [['Reasonable and courteous; help comply with legal requirements; use medicine with care; report problems.', 'partb:4']]]
      ]
    },
    {
      id: 'pc',
      title: 'Pharmaceutical care',
      page: 'partb:5-9',
      groups: [
        ['Definitions', [['Title slide.', 'partb:5'], ['Hepler and Strand (1990) definition; mid 1970s origin.', 'partb:6'], ['Makes explicit the pharmacist’s responsibility to prevent medicine-related illness; drug therapy problems should be prevented.', 'partb:7'], ['Patient-centered, outcomes-oriented practice definition.', 'partb:8']]],
        ['Cycle', [['Patient → Step 1 assess and identify drug problems → Step 2 develop care plan → Step 3 implement → Step 4 monitor and review.', 'partb:9']]]
      ]
    },
    {
      id: 'lasa',
      title: 'SALAD and LASA',
      page: 'partb:10-12',
      groups: [['Confusable drugs', [['Photos of confusable packs (Coversyl 5 mg and 10 mg; Kalium Durules and K-lyte; amoxicillin and mefenamic acid capsules).', 'partb:10'], ['SALAD, LASA infographic.', 'partb:11'], ['FDA-approved list of generic drug names with Tall Man letters.', 'partb:12']]]]
    }
  ],
  summary: [
    'Pharmaceutical care: responsible provision of drug therapy for definite outcomes that improve or maintain quality of life (Hepler and Strand 1990).',
    'Drug therapy problems should be prevented. Cycle: assess → plan → implement → monitor and review.',
    'Tall Man letters separate confusable names: DOBUTamine/DOPamine, DAUNOrubicin/DOXOrubicin and others.'
  ],
  rapid: [
    ['Who defined pharmaceutical care (1990)?', 'Hepler and Strand', 'partb:6'],
    ['Step 1 of the pharmaceutical care cycle', 'Assess needs and identify drug problems', 'partb:9'],
    ['Step 4 of the pharmaceutical care cycle', 'Monitor and review the care plan', 'partb:9'],
    ['Tall Man pair for DOBUTamine', 'DOPamine', 'partb:12'],
    ['Four patient responsibilities', 'Be courteous; help comply with legal requirements; use medicine with care; report problems', 'partb:4']
  ],
  questions: [
    ['per5-pc-def', 'r', 'partb:6', 'Hepler and Strand (1990) defined pharmaceutical care as:', ['The responsible provision of drug therapy for definite outcomes that improve or maintain a patient’s quality of life', 'Stated on the slide (Unit 5 Part 2 page 6).'], ['Dispensing medicines quickly and accurately', 'That is not the definition (Unit 5 Part 2 page 6).'], ['Manufacturing medicines under GMP', 'That is not the definition (Unit 5 Part 2 page 6).'], ['Selling medicines at the lowest price', 'That is not the definition (Unit 5 Part 2 page 6).']],
    ['per5-pc-dtp', 'r', 'partb:7', 'A drug therapy problem is:', ['An undesirable patient experience involving drug therapy that interferes with a desired outcome', 'Stated on the slide (Unit 5 Part 2 page 7).'], ['Any drug that is out of stock', 'Not the definition (Unit 5 Part 2 page 7).'], ['A prescription with a spelling error only', 'Not the definition (Unit 5 Part 2 page 7).'], ['A drug that is expensive', 'Not the definition (Unit 5 Part 2 page 7).']],
    ['per5-pc-step2', 'r', 'partb:9', 'In the Pharmaceutical Care Cycle, Step 2 is:', ['Develop a care plan', 'Shown on the figure (Unit 5 Part 2 page 9).'], ['Assess needs and identify drug problems', 'That is Step 1 (Unit 5 Part 2 page 9).'], ['Implement the care plan', 'That is Step 3 (Unit 5 Part 2 page 9).'], ['Monitor and review the care plan', 'That is Step 4 (Unit 5 Part 2 page 9).']],
    ['per5-pc-tall', 'r', 'partb:12', 'In the Tall Man letters table, DAUNOrubicin is confused with:', ['DOXOrubicin', 'Listed on the table (Unit 5 Part 2 page 12).'], ['DOPamine', 'DOPamine pairs with DOBUTamine (Unit 5 Part 2 page 12).'], ['cycloSPORINE', 'cycloSPORINE pairs with cycloSERINE (Unit 5 Part 2 page 12).'], ['busPIRone', 'busPIRone pairs with buPROPion (Unit 5 Part 2 page 12).']],
    ['per5-pc-right', 'r', 'partb:3', 'Which is in the patient’s bill of rights on the slides?', ['To get a second opinion', 'Listed on the slide (Unit 5 Part 2 page 3).'], ['To receive free medicines', 'Not listed (Unit 5 Part 2 page 3).'], ['To choose the pharmacist’s salary', 'Not listed (Unit 5 Part 2 page 3).'], ['To skip paying for medicines', 'Not listed (Unit 5 Part 2 page 3).']],
    ['per5-pc-resp', 'r', 'partb:4', 'Which is a patient responsibility on the slides?', ['To report any problems experienced with their medicine', 'Listed on the slide (Unit 5 Part 2 page 4).'], ['To prescribe their own medicines', 'Not listed (Unit 5 Part 2 page 4).'], ['To be seen by a pharmacist identified by name', 'That is a right, not a responsibility (Unit 5 Part 2 page 3).'], ['To get a second opinion', 'That is a right, not a responsibility (Unit 5 Part 2 page 3).']]
  ]
};
