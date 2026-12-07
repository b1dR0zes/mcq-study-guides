/* 4.1 RA 10918: policy, objectives, scope, definitions. Source: RA 10918 (lawphil text) Secs. 1–5; Unit 1C pages 10–11 restate Sec. 4. */
import { PICON as ICON } from '../../../../lib/figures-persp.mjs';

export default {
  slug: 'pharmacy-act',
  number: '4.1',
  title: 'RA 10918: policy, objectives and scope',
  pages: 'ra:2-5',
  intro: { html: 'RA 10918 is the <b>Philippine Pharmacy Act</b>. It lists five objectives and nine activities (a)–(i) that count as practicing pharmacy. Only <b>(a), (b), (c), (d) and (i)</b> are exclusive to licensed pharmacists.', page: 'ra:1-4' },
  quick: [
    {
      type: 'figureGrid',
      id: 'objectives',
      title: 'Five objectives the Act governs (Sec. 3)',
      page: 'ra:3',
      big: true,
      cols: 5,
      items: [
        { svg: ICON.grad, label: '(a)', value: 'Standardization and regulation of pharmacy education' },
        { svg: ICON.exam, label: '(b)', value: 'Licensure exam, registration and licensing of pharmacists' },
        { svg: ICON.law, label: '(c)', value: 'Supervision, control and regulation of pharmacy practice' },
        { svg: ICON.book, label: '(d)', value: 'Professional competence through CPD, research and related activities' },
        { svg: ICON.people, label: '(e)', value: 'Integration of the pharmacy profession' }
      ],
      caption: 'Simplified icons.'
    },
    {
      type: 'table',
      id: 'scope',
      title: 'Scope of the practice of pharmacy (Sec. 4)',
      page: 'ra:4',
      columns: [{ label: 'Item' }, { label: 'Activity' }, { label: 'Licensed pharmacist only?', recall: true }],
      rows: [
        ['(a)', 'Prepare, compound or manufacture, preserve, store, distribute, procure, sell or dispense any pharmaceutical product or its raw materials', 'Exclusive'],
        ['(b)', 'Render services: clinical pharmacy, drug information, regulatory services, pharmaceutical marketing, medication management', 'Exclusive'],
        ['(c)', 'Teach scientific, technical or professional pharmacy courses in a school or college of pharmacy', 'Exclusive'],
        ['(d)', 'Dispense pharmaceutical products where supervision of dispensing is required', 'Exclusive'],
        ['(e)', 'Chemical, biological or microbiological analyses and assay of pharmaceutical products, food/dietary supplements, health supplements, cosmetics', 'Not exclusive'],
        ['(f)', 'Physico-chemical analyses for medical devices used in aid of administering pharmaceutical products', 'Not exclusive'],
        ['(g)', 'Administer adult vaccines approved by the FDA (with AEFI training and a PRC-accredited certificate)', 'Not exclusive'],
        ['(h)', 'Conduct scientific research on pharmaceutical products and health care', 'Not exclusive'],
        ['(i)', 'Other services where pharmaceutical knowledge is required', 'Exclusive']
      ]
    },
    {
      type: 'table',
      id: 'defs',
      title: 'Key definitions (Sec. 5)',
      page: 'ra:5',
      columns: [{ label: 'Term' }, { label: 'Meaning', recall: true }],
      rows: [
        ['Drugs (m)', 'Pharmaceutical products (chemical compounds or biological substances, other than food) for treatment, prevention or diagnosis of disease in humans or animals; includes articles in the official compendia (USP/NF, Philippine Pharmacopeia, BP, etc.) and herbal or traditional drugs under RA 9502'],
        ['Dangerous drugs (k)', 'Listed in the schedules of the 1961 Single Convention on Narcotic Drugs (amended by the 1972 Protocol), the 1971 Convention on Psychotropic Substances, and the annex of RA 9165'],
        ['Counterfeit products (j)', 'Not the claimed amounts; wrong ingredients; no active ingredient; or too little active ingredient. Also deliberately mislabeled as to identity or source, or fake packaging; branded or generic'],
        ['Dispensing (l)', 'Reading, validating and interpreting prescriptions; preparing; packaging; labeling; record keeping; dose calculations; counseling, in relation to sale or transfer, with or without a prescription'],
        ['Compounding (g)', 'Calculations, mixing, assembling, packaging or labeling of a drug, from a prescription or drug order (physician, dentist, veterinarian) or for research, teaching or chemical analysis'],
        ['Filling (p)', 'Dispensing or providing medicines in accordance with a prescription or medication order'],
        ['Refilling (ss)', 'Dispensing the remaining balance of medicines ordered in the prescription'],
        ['OTC medicines (ee)', 'For symptomatic relief of minor ailments; may be dispensed without a prescription'],
        ['APO (a)', 'The integrated, accredited organization of registered and licensed pharmacists; only one']
      ]
    },
    {
      type: 'hook',
      items: ['Exclusive items spell <b>A-B-C-D</b> plus the last one, <b>I</b>: “ABCD and I”. The middle four (e–h: analyses, devices, vaccines, research) are open to others.']
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Adult vaccination (g) and research (h) are in the scope but are <b>not</b> exclusive to licensed pharmacists.', page: 'ra:4' },
        { html: 'Dispensing can be with <b>or without</b> a prescription or medication order; filling is dispensing <b>in accordance with</b> a prescription.', page: 'ra:5' },
        { html: 'There is only <b>one</b> APO.', page: 'ra:5' }
      ]
    }
  ],
  full: [
    {
      id: 'policy',
      title: 'Title, policy and objectives',
      page: 'ra:1-3',
      groups: [
        ['Title', [['Known as the “Philippine Pharmacy Act”.', 'ra:1']]],
        ['Policy', [['The State recognizes the vital role of pharmacists in quality health care through safe, effective, quality pharmaceutical products, pharmaceutical care, drug information, patient medication counseling and health promotion.', 'ra:2'], ['The State shall develop competent, productive, morally upright, well-rounded pharmacists whose practice is excellent and globally competitive, through regulation and CPD.', 'ra:2']]],
        ['Objectives', [['(a) Standardization and regulation of pharmacy education; (b) licensure exam, registration and licensing; (c) supervision, control and regulation of practice; (d) competence through CPD and research; (e) integration of the profession.', 'ra:3']]]
      ]
    },
    {
      id: 'scope-notes',
      title: 'Scope of practice',
      page: 'ra:4',
      groups: [
        ['Who practices', [['A person practices pharmacy, with or without a fee, salary or other reward, when doing any of items (a)–(i).', 'ra:4']]],
        ['Exclusive', [['Activities under (a), (b), (c), (d) and (i) are exclusive to licensed pharmacists. Persons doing only (e), (f), (g) and (h) need not be licensed pharmacists, subject to other laws.', 'ra:4']]],
        ['Vaccines', [['(g) needs training on safe administration of adult vaccines and AEFI management, and a training certificate from a PRC-accredited institution; safe vaccine administration must be part of the pharmacy curriculum.', 'ra:4']]],
        ['Heads of units', [['Units with functions exclusive to pharmacists (Sec. 4 (a), (b), (c), (d), (i)) must be headed by a licensed pharmacist.', 'ra:31']]]
      ]
    },
    {
      id: 'defs-notes',
      title: 'Definitions',
      page: 'ra:5',
      groups: [
        ['Products', [['Drugs, dangerous drugs and counterfeit products as in the table above.', 'ra:5'], ['Institutional pharmacies (u): serve only the employees of an institution and their qualified dependents.', 'ra:5'], ['Prescription/ethical medicines (rr): dispensed only on a valid prescription from a physician, dentist or veterinarian.', 'ra:5']]],
        ['Processes', [['Compounding, dispensing, filling and refilling as above. Referral (tt): the pharmacist gives consultative services, does a preliminary assessment of symptoms and refers to a physician or other professional.', 'ra:5']]],
        ['People and standards', [['Pharmacy technicians (oo): assist in compounding and dispensing under a pharmacist’s supervision.', 'ra:5'], ['PhilPSP (pp): national framework of quality standards, formulated by the APO and approved by the Board.', 'ra:5']]]
      ]
    }
  ],
  summary: [
    'RA 10918 = Philippine Pharmacy Act. Five objectives: education, licensure, regulation of practice, CPD, integration.',
    'Scope (a)–(i). Exclusive to licensed pharmacists: (a), (b), (c), (d), (i). Not exclusive: (e) analyses, (f) device analyses, (g) adult vaccines, (h) research.',
    'Dangerous drugs: 1961 Single Convention (1972 Protocol), 1971 Psychotropic Convention, RA 9165 annex.'
  ],
  rapid: [
    ['Short title of RA 10918', 'Philippine Pharmacy Act', 'ra:1'],
    ['Scope activities exclusive to licensed pharmacists', 'Preparing to dispensing products; clinical, drug information, regulatory, marketing and medication management services; teaching pharmacy courses; supervised dispensing; other services needing pharmaceutical knowledge', 'ra:4'],
    ['Scope item on adult vaccines', '(g): FDA-approved adult vaccines, with AEFI training and a PRC-accredited certificate', 'ra:4'],
    ['Three sources that list dangerous drugs', '1961 Single Convention (as amended by the 1972 Protocol), 1971 Convention on Psychotropic Substances, RA 9165 annex', 'ra:5'],
    ['Dispensing the remaining balance of a prescription', 'Refilling', 'ra:5'],
    ['How many APOs may there be?', 'Only one', 'ra:5']
  ],
  questions: [
    ['per4-act-excl', 'r', 'ra:4', 'Under RA 10918, which activity is exclusive to licensed pharmacists?', ['Compounding and dispensing pharmaceutical products', 'It is exclusive to licensed pharmacists (RA 10918 Sec. 4).'], ['Conducting scientific research on pharmaceutical products', 'It is in the scope but not exclusive (RA 10918 Sec. 4).'], ['Administering FDA-approved adult vaccines', 'It is in the scope but not exclusive (RA 10918 Sec. 4).'], ['Microbiological assay of cosmetics', 'It is in the scope but not exclusive (RA 10918 Sec. 4).']],
    ['per4-act-vacc', 'r', 'ra:4', 'Under RA 10918, pharmacists may administer:', ['Adult vaccines approved by the FDA, after AEFI training and with a PRC-accredited certificate', 'Stated in the Act (RA 10918 Sec. 4).'], ['All vaccines for children and adults', 'The Act says adult vaccines (RA 10918 Sec. 4).'], ['Any injectable drug on prescription', 'The Act covers adult vaccines only (RA 10918 Sec. 4).'], ['Vaccines without any training once licensed', 'Training and a certificate are required (RA 10918 Sec. 4).']],
    ['per4-act-res', 'r', 'ra:4', 'Under RA 10918, conducting scientific research on pharmaceutical products and health care is:', ['Part of pharmacy practice but not exclusive to licensed pharmacists', 'It is in the scope but not exclusive (RA 10918 Sec. 4).'], ['Exclusive to licensed pharmacists', 'Research is not exclusive (RA 10918 Sec. 4).'], ['Outside the scope of pharmacy practice', 'Research is part of the scope (RA 10918 Sec. 4).'], ['Limited to pharmacists with a graduate degree', 'The Act sets no such limit; research is not exclusive (RA 10918 Sec. 4).']],
    ['per4-act-obj', 'r', 'ra:3', 'Which is NOT one of the five objectives of RA 10918?', ['Price regulation of medicines', 'Not listed; the five are education, licensure, regulation of practice, CPD and integration (RA 10918 Sec. 3).'], ['Standardization and regulation of pharmacy education', 'Objective (a) (RA 10918 Sec. 3).'], ['Integration of the pharmacy profession', 'Objective (e) (RA 10918 Sec. 3).'], ['Administration of the licensure examination', 'Objective (b) (RA 10918 Sec. 3).']],
    ['per4-act-dd', 'r', 'ra:5', 'RA 10918 defines dangerous drugs as those listed in:', ['The 1961 Single Convention (as amended by the 1972 Protocol), the 1971 Convention on Psychotropic Substances and the RA 9165 annex', 'Definition (k) (RA 10918 Sec. 5).'], ['The Philippine National Drug Formulary only', 'The formulary appears in the definition of drugs, not dangerous drugs (RA 10918 Sec. 5).'], ['The FDA list of prescription medicines', 'The Act names the conventions and RA 9165 (RA 10918 Sec. 5).'], ['RA 6675 (Generics Act)', 'The Act names RA 9165, the Dangerous Drugs Act (RA 10918 Sec. 5).']],
    ['per4-act-cf', 'r', 'ra:5', 'Under RA 10918, counterfeit pharmaceutical products:', ['Can be branded or generic products', 'The definition says it can apply to both (RA 10918 Sec. 5).'], ['Are only branded products with fake packaging', 'Generic products are included too (RA 10918 Sec. 5).'], ['Must contain no active ingredient at all', 'Insufficient or wrong ingredients also count (RA 10918 Sec. 5).'], ['Are expired products still on sale', 'Expiry is a separate definition (RA 10918 Sec. 5).']],
    ['per4-act-disp', 'r', 'ra:5', 'Reading, validating and interpreting prescriptions, preparing, packaging, labeling, record keeping, dose calculations and counseling, in relation to sale or transfer, is:', ['Dispensing', 'Definition (l) (RA 10918 Sec. 5).'], ['Compounding', 'Compounding is drug preparation: calculations, mixing, assembling, packaging, labeling (RA 10918 Sec. 5).'], ['Filling', 'Filling is dispensing in accordance with a prescription (RA 10918 Sec. 5).'], ['Referral', 'Referral is assessing symptoms and referring to a physician (RA 10918 Sec. 5).']],
    ['per4-act-comp', 'r', 'ra:5', 'Compounding, under RA 10918, may be done as the result of a prescription or drug order, or for:', ['Research, teaching or chemical analysis', 'Definition (g) (RA 10918 Sec. 5).'], ['Advertising or promotion', 'Not in the definition (RA 10918 Sec. 5).'], ['Bulk sale to other pharmacies', 'Not in the definition (RA 10918 Sec. 5).'], ['Export only', 'Not in the definition (RA 10918 Sec. 5).']],
    ['per4-act-refill', 'r', 'ra:5', 'Dispensing the remaining balance of medicines ordered in a prescription is called:', ['Refilling', 'Definition (ss) (RA 10918 Sec. 5).'], ['Filling', 'Filling is dispensing according to the prescription (RA 10918 Sec. 5).'], ['Compounding', 'Compounding is drug preparation (RA 10918 Sec. 5).'], ['Referral', 'Referral sends the patient to a physician (RA 10918 Sec. 5).']]
  ]
};
