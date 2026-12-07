/* 1.5 Settings, pharmaceutical care and clinical pharmacy. Source: Unit 1C pages 16 (practice settings and activities), 17 (accessible and trusted; RPSGB), 18 (pharmaceutical care, mid 1970s; Hepler and Strand 1990), 19 (pharmaceutical care figure), 20 (patient-centered definition), 21–22 (clinical pharmacy). */
import { PICON as ICON } from '../../../../lib/figures-persp.mjs';

export default {
  slug: 'settings-care',
  number: '1.5',
  title: 'Settings, pharmaceutical care and clinical pharmacy',
  pages: [16, 22],
  intro: { html: 'Pharmacists work in community, hospital, industry, academia and beyond, and are known as an <b>accessible and trusted</b> source of advice. Two new dimensions of practice are <b>pharmaceutical care</b> (mid 1970s; defined by Hepler and Strand, 1990) and <b>clinical pharmacy</b>.', page: [16, 21] },
  quick: [
    {
      type: 'figureGrid',
      id: 'settings',
      title: 'Practice settings',
      page: 16,
      cols: 4,
      items: [
        { svg: ICON.store, label: 'Community', value: 'Retail and other health care settings' },
        { svg: ICON.hospital, label: 'Hospital', value: 'Small local to large teaching hospitals' },
        { svg: ICON.factory, label: 'Industry', value: 'Pharmaceutical industry' },
        { svg: ICON.school, label: 'Academia', value: '' },
        { svg: ICON.office, label: 'Health service administration', value: '' },
        { svg: ICON.microscope, label: 'Research', value: '' },
        { svg: ICON.globe, label: 'International health', value: '' },
        { svg: ICON.people, label: 'NGOs', value: 'Nongovernmental organizations' }
      ],
      caption: 'Simplified icons.'
    },
    {
      type: 'table',
      id: 'dims',
      title: 'Two new dimensions',
      page: [18, 22],
      columns: [{ label: 'Dimension' }, { label: 'Key points on the slides', recall: true }],
      rows: [
        ['Pharmaceutical care', '“The responsible provision of drug therapy for the purpose of achieving definite outcomes that improve or maintain a patient’s quality of life” (Hepler and Strand, 1990). Patient-centered, outcomes-oriented; with the patient and other providers to promote health, prevent disease, and assess, monitor, initiate and modify medication use'],
        ['Clinical pharmacy', 'Interact with the health care team; interview and assess patients; make therapeutic recommendations; monitor responses; provide medicines information. Requires knowledge of therapeutics, disease processes and products, plus communication skills and the ability to interpret physical and laboratory findings']
      ]
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Pharmaceutical care as a dimension dates to the <b>mid 1970s</b>; the quoted definition is from <b>Hepler and Strand (1990)</b>.', page: 18 },
        { html: '“Accessible and trusted” is adapted from the <b>Royal Pharmaceutical Society of Great Britain</b>.', page: 17 }
      ]
    }
  ],
  full: [
    {
      id: 'settings-notes',
      title: 'Settings and the expanding role',
      page: [16, 17],
      groups: [
        ['Settings', [['Community, hospital, industry, academia; also health service administration, research, international health, NGOs. Activities from R&D, formulation, manufacturing, QA, licensing, marketing to distribution, storage, supply, information management, dispensing, monitoring, education.', 16]]],
        ['Role', [['As experts in medicines, pharmacists are an accessible and trusted source of advice and treatment (RPSGB).', 17]]]
      ]
    },
    {
      id: 'care-notes',
      title: 'Pharmaceutical care and clinical pharmacy',
      page: [18, 22],
      groups: [
        ['Pharmaceutical care', [['Mid 1970s; Hepler and Strand (1990) definition; further reading PCNE 2013.', 18], ['Figure of the pharmaceutical care process.', 19], ['Patient-centered, outcomes-oriented; three aims: promote health, prevent disease, assess-monitor-initiate-modify medication use.', 20]]],
        ['Clinical pharmacy', [['Five activities with the team and patient.', 21], ['Requires therapeutics, disease and product knowledge; communication, medical terminology, monitoring, planning; interpret physical and lab findings.', 22]]]
      ]
    }
  ],
  summary: [
    'Settings: community, hospital, industry, academia, administration, research, international health, NGOs.',
    'Pharmaceutical care (mid 1970s; Hepler and Strand 1990): responsible provision of drug therapy for definite outcomes that improve quality of life.',
    'Clinical pharmacy: team, assess patients, recommend, monitor, inform.'
  ],
  rapid: [
    ['Hepler and Strand definition of pharmaceutical care', 'The responsible provision of drug therapy to achieve definite outcomes that improve or maintain a patient’s quality of life', 18],
    ['Three aims of patient-centered pharmaceutical care', 'Promote health; prevent disease; assess, monitor, initiate and modify medication use', 20],
    ['Two words for how pharmacists have always been known', 'Accessible and trusted', 17]
  ],
  questions: [
    ['per1-sc-pcdef', 'r', 18, 'Pharmaceutical care is “the responsible provision of drug therapy for the purpose of achieving definite outcomes that…”', ['Improve or maintain a patient’s quality of life', 'Quoted on the slide (page 18).'], ['Increase pharmacy sales', 'Not the definition (page 18).'], ['Reduce physician workload', 'Not the definition (page 18).'], ['Lower drug prices', 'Not the definition (page 18).']],
    ['per1-sc-1970', 'r', 18, 'Pharmaceutical care as a new dimension of practice dates to the:', ['Mid 1970s', 'Stated on the slide (page 18).'], ['1940s', 'The slide says mid 1970s (page 18).'], ['2014', '2014 is the seven-star concept (Seven Star page 1).'], ['1852', '1852 is the APhA (History slide 28).']],
    ['per1-sc-clin', 'r', 21, 'Which is a clinical pharmacy activity listed on the slide?', ['Interview and assess patients', 'Listed on the slide (page 21).'], ['Manufacture tablets', 'Not on the clinical pharmacy slide (page 21).'], ['Approve drug registrations', 'Not on the clinical pharmacy slide (page 21).'], ['Set drug prices', 'Not on the clinical pharmacy slide (page 21).']],
    ['per1-sc-req', 'r', 22, 'Clinical pharmacy requires the ability to:', ['Assess and interpret physical and laboratory findings', 'Stated on the slide (page 22).'], ['Perform surgery', 'Not on the slide (page 22).'], ['Prescribe controlled drugs independently', 'Not on the slide (page 22).'], ['Run a factory line', 'Not on the slide (page 22).']],
    ['per1-sc-trust', 'r', 17, 'As experts in medicines, pharmacists have always been known as:', ['An accessible and trusted source of advice and treatment', 'Stated on the slide (page 17).'], ['A last resort after physicians', 'Not on the slide (page 17).'], ['Drug sellers only', 'Not on the slide (page 17).'], ['Hospital staff only', 'Not on the slide (page 17).']],
    ['per1-sc-set', 'r', 16, 'Which is listed on the slide as a pharmacy practice setting?', ['International health', 'Listed on the slide (page 16).'], ['Veterinary surgery', 'Not listed (page 16).'], ['Law enforcement', 'Not listed (page 16).'], ['Construction', 'Not listed (page 16).']]
  ]
};
