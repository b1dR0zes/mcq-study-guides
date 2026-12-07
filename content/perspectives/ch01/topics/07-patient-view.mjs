/* 1.7 The patient's viewpoint. Source: Unit 1C pages 30 (patient's bill of rights, 11 items), 31 (patient responsibilities, 4 items), 32 (future direction: emerging trends, a question only). */
export default {
  slug: 'patient-view',
  number: '1.7',
  title: 'The patient’s viewpoint',
  pages: [30, 32],
  intro: { html: 'From the patient’s viewpoint, pharmacy has a <b>bill of rights</b> (eleven items) and <b>four responsibilities</b>. The unit closes by asking about future emerging trends, without listing them.', page: [30, 32] },
  quick: [
    {
      type: 'table',
      id: 'rights',
      title: 'Patient’s bill of rights',
      page: 30,
      columns: [{ label: 'No.' }, { label: 'The patient has the right to…', recall: true }],
      rows: [
        ['1', 'Be advised and counselled on the appropriate use of medicines'],
        ['2', 'Receive the right medicine in the right quantity'],
        ['3', 'Receive safe, quality and effective medicines'],
        ['4', 'Complain or express a need'],
        ['5', 'Participate in decisions on their health and medicine'],
        ['6', 'Get a second opinion'],
        ['7', 'Be treated with dignity'],
        ['8', 'Be seen by a pharmacist who can be identified by name'],
        ['9', 'Confidentiality about their illness and treatment'],
        ['10', 'Pharmaceutical services in a pharmacy that complies with GPP standards'],
        ['11', 'The highest degree of honesty from their pharmacist on medical funding']
      ]
    },
    {
      type: 'flow',
      id: 'resp',
      title: 'Patient responsibilities',
      page: 31,
      steps: [
        { title: 'Be reasonable', text: 'Reasonable and courteous' },
        { title: 'Help with the law', text: 'Assist the pharmacist in complying with legal requirements on medicine' },
        { title: 'Use with care', text: 'Use medicine with care' },
        { title: 'Report', text: 'Report any problems experienced with their medicine' }
      ]
    },
    {
      type: 'hook',
      items: ['Four responsibilities, “<b>C</b>ourteous <b>L</b>aw-abiding <b>C</b>areful <b>R</b>eporter” = Courteous, Legal help, Careful use, Report problems.']
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Getting a <b>second opinion</b> is a patient <b>right</b>; reporting problems is a <b>responsibility</b>.', page: [30, 31] }
      ]
    }
  ],
  full: [
    {
      id: 'patient',
      title: 'Rights and responsibilities',
      page: [30, 32],
      groups: [
        ['Rights', [['Eleven rights: counselling; right medicine and quantity; safe, quality medicines; complain; participate; second opinion; dignity; named pharmacist; confidentiality; GPP-compliant pharmacy; honesty on funding.', 30]]],
        ['Responsibilities', [['Reasonable and courteous; help with legal requirements; use medicine with care; report problems.', 31]]],
        ['Future', [['Future direction: emerging trends (posed as a question).', 32]]]
      ]
    }
  ],
  summary: [
    'Eleven patient rights, including counselling, the right medicine, a second opinion, dignity, a named pharmacist and confidentiality.',
    'Four responsibilities: courteous, help with legal requirements, use with care, report problems.'
  ],
  rapid: [
    ['Number of patient rights on the slide', 'Eleven', 30],
    ['Four patient responsibilities', 'Be reasonable and courteous; assist with legal requirements; use medicine with care; report problems', 31]
  ],
  questions: [
    ['per1-pv-resp', 'r', 31, 'Which is a patient RESPONSIBILITY rather than a right?', ['To report any problems experienced with their medicine', 'Listed as a responsibility (page 31).'], ['To get a second opinion', 'A right (page 30).'], ['To be treated with dignity', 'A right (page 30).'], ['To be assured of confidentiality', 'A right (page 30).']],
    ['per1-pv-name', 'r', 30, 'The patient’s bill of rights includes the right to be seen by a pharmacist who:', ['Can be identified by name', 'Stated on the slide (page 30).'], ['Has a specialty board certificate', 'Not on the slide (page 30).'], ['Owns the pharmacy', 'Not on the slide (page 30).'], ['Is also a physician', 'Not on the slide (page 30).']],
    ['per1-pv-gpp', 'r', 30, 'Patients have the right to receive pharmaceutical services in a pharmacy that complies with:', ['Good pharmacy practice standards', 'Stated on the slide (page 30).'], ['Hospital accreditation only', 'The slide says good pharmacy practice standards (page 30).'], ['Local zoning rules', 'The slide says good pharmacy practice standards (page 30).'], ['Franchise agreements', 'The slide says good pharmacy practice standards (page 30).']],
    ['per1-pv-legal', 'r', 31, 'One patient responsibility is to assist the pharmacist in:', ['Complying with legal requirements relating to medicine', 'Stated on the slide (page 31).'], ['Compounding medicines', 'Not on the slide (page 31).'], ['Setting prices', 'Not on the slide (page 31).'], ['Choosing suppliers', 'Not on the slide (page 31).']],
    ['per1-pv-honest', 'r', 30, 'Patients may expect the highest degree of honesty from their pharmacist in dealing with their:', ['Medical funding', 'Stated on the slide (page 30).'], ['Family history', 'The slide says medical funding (page 30).'], ['Employment records', 'The slide says medical funding (page 30).'], ['Social media', 'The slide says medical funding (page 30).']]
  ]
};
