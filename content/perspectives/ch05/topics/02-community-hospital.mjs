/* 5.2 Community, hospital and institutional pharmacy. Source: Unit 5 Part 1 pages 6–8 (community), 9–12 (hospital, formulary, P&T Committee), 13 (institutional). */
import { PICON as ICON } from '../../../../lib/figures-persp.mjs';

export default {
  slug: 'community-hospital',
  number: '5.2',
  title: 'Community, hospital and institutional pharmacy',
  pages: [6, 13],
  intro: { html: 'Community pharmacists answer for the <b>quality</b> and lawful supply of medicines, fill and compound prescriptions, and counsel patients. Hospital pharmacists ensure safe, effective medicine use through <b>medication reconciliation</b>, team work, chart reviews and the <b>hospital formulary</b>.', page: [6, 12] },
  quick: [
    {
      type: 'table',
      id: 'community',
      title: 'Community pharmacists',
      page: [6, 8],
      columns: [{ label: 'Area' }, { label: 'Tasks on the slides', recall: true }],
      rows: [
        ['Responsible for', 'Quality of medicines and lawful supply; suitability of prescribed medicines (with physicians); filling and compounding prescriptions; advising patients'],
        ['Also', 'Advise on minor ailments and general health; insurance paperwork; flu shots and minor vaccinations; act as preceptors'],
        ['And', 'Supervise the medicines supply chain and premises; advise other professionals; respond to symptoms; smoking cessation, blood pressure, cholesterol services; supervise production and quality checks']
      ]
    },
    {
      type: 'text',
      id: 'no-subst',
      html: '<b>No substitution:</b> a pharmacist dispensing or compounding shall not substitute the medicine in the prescription without prior consultation with, and written consent of, the prescriber, except as allowed by RA 6675 (Generics Act of 1988) and other laws.',
      page: 6
    },
    {
      type: 'figureGrid',
      id: 'hospital',
      title: 'Hospital pharmacists',
      page: [9, 12],
      cols: 4,
      items: [
        { svg: ICON.doc, label: 'Medication reconciliation', value: 'On admission and when the level of care changes' },
        { svg: ICON.team, label: 'Multidisciplinary teams', value: 'Advise on prescribing with doctors and nurses' },
        { svg: ICON.flask, label: 'Dispense, compound, manufacture', value: 'When ready-made preparations are not available' },
        { svg: ICON.chart, label: 'Reviews and monitoring', value: 'Chart reviews, therapeutic drug monitoring, adverse drug reactions' },
        { svg: ICON.chat, label: 'Discharge counselling', value: 'Medicines, updated list, management plan' },
        { svg: ICON.shield, label: 'Governance', value: 'Drug use evaluations, stewardship for high-risk medicines' },
        { svg: ICON.grad, label: 'Education', value: 'Preceptorships; inpatient and outpatient teams' },
        { svg: ICON.book, label: 'Hospital formulary', value: 'Develop and update it; Pharmacy and Therapeutics Committee' }
      ],
      caption: 'Simplified icons.'
    },
    {
      type: 'table',
      id: 'defs',
      title: 'Definitions on these slides',
      page: [6, 13],
      columns: [{ label: 'Term' }, { label: 'Meaning', recall: true }],
      rows: [
        ['Filling', 'Dispensing or providing medicines in accordance with a prescription or medication order (RA 10918)'],
        ['Hospital formulary', 'Continually revised compilation of pharmaceuticals reflecting the medical staff’s current clinical judgment; lists drugs, dosage forms, package sizes and strengths stocked; a quick reference for physicians and nurses'],
        ['Institutional pharmacies', 'Pharmacies of institutions or organizations serving exclusively their employees and qualified dependents (RA 10918)']
      ]
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Hospitals compound and manufacture only <b>when ready-made preparations are not available</b>.', page: 10 },
        { html: 'Both community and hospital pharmacists act as <b>preceptors</b>.', page: [7, 11] }
      ]
    }
  ],
  full: [
    {
      id: 'comm',
      title: 'Community pharmacy',
      page: [6, 8],
      groups: [
        ['Responsibilities', [['Quality and lawful supply; suitability with physicians; filling and compounding; advising on how to take medicines and reactions. Filling and compounding defined from RA 10918; no substitution without prescriber consent except under RA 6675.', 6]]],
        ['More tasks', [['Minor ailments advice, insurance paperwork, flu shots and minor vaccinations, preceptors. Dispensing defined from RA 10918.', 7], ['Supply chain and premises; advise professionals; respond to symptoms; smoking cessation, blood pressure, cholesterol; supervise production and quality checks.', 8]]]
      ]
    },
    {
      id: 'hosp',
      title: 'Hospital pharmacy',
      page: [9, 12],
      groups: [
        ['Safe use', [['Medication reconciliation on admission and changes in care; multidisciplinary teams.', 9]]],
        ['Services', [['Dispensing; compounding and manufacturing when needed; chart reviews, TDM, ADR management; discharge counselling; drug use evaluations and stewardship.', 10], ['Preceptorships; part of inpatient and outpatient teams.', 11]]],
        ['Formulary', [['Develop and update the hospital formulary; Pharmacy and Therapeutics Committee.', 12]]]
      ]
    },
    {
      id: 'inst',
      title: 'Institutional pharmacy',
      page: 13,
      groups: [['Definition', [['Pharmacies of institutions or organizations giving pharmaceutical services exclusively to employees and qualified dependents (RA 10918).', 13]]]]
    }
  ],
  summary: [
    'Community: quality and lawful supply, filling and compounding, counseling, minor ailments, vaccinations, preceptors, health services.',
    'No substitution without prescriber’s written consent, except under RA 6675.',
    'Hospital: medication reconciliation, teams, compounding when no ready-made product, TDM and ADRs, discharge counselling, formulary, P&T Committee.',
    'Institutional pharmacies serve only employees and their qualified dependents.'
  ],
  rapid: [
    ['Exception to the no-substitution rule', 'RA 6675, the Generics Act of 1988, and other pertinent laws', 6],
    ['When hospital pharmacists carry out medication reconciliation', 'On admission and during changes in the level of care', 9],
    ['Continually revised compilation of pharmaceuticals reflecting the medical staff’s clinical judgment', 'Hospital formulary', 12],
    ['Who institutional pharmacies serve', 'Exclusively the employees and their qualified dependents', 13]
  ],
  questions: [
    ['per5-ch-subst', 'r', 6, 'A pharmacist may substitute the medicine called for in a prescription only:', ['With prior consultation and written consent of the prescriber, or as allowed by RA 6675', 'Stated on the slide, quoting RA 10918 (page 6).'], ['Whenever a cheaper brand is available', 'Consent or RA 6675 is needed (page 6).'], ['If the patient asks', 'Consent of the prescriber or RA 6675 is needed (page 6).'], ['Never, under any law', 'RA 6675 allows it in accordance with the Generics Act (page 6).']],
    ['per5-ch-recon', 'r', 9, 'Hospital pharmacists carry out medication reconciliation:', ['On admission and during changes in the level of care', 'Stated on the slide (page 9).'], ['Only at discharge', 'The slide says on admission and during changes in level of care (page 9).'], ['Only once a year', 'The slide says on admission and during changes in level of care (page 9).'], ['Only for outpatients', 'The slide says on admission and during changes in level of care (page 9).']],
    ['per5-ch-comp', 'r', 10, 'Hospital pharmacists compound and manufacture medicines:', ['When ready-made preparations are not available', 'Stated on the slide (page 10).'], ['For sale to community pharmacies', 'The slide says when ready-made preparations are not available (page 10).'], ['Only for clinical trials', 'The slide says when ready-made preparations are not available (page 10).'], ['Never; they only dispense', 'They compound and manufacture when needed (page 10).']],
    ['per5-ch-form', 'r', 12, 'The hospital formulary is:', ['A continually revised compilation of pharmaceuticals reflecting the medical staff’s current clinical judgment', 'Stated on the slide (page 12).'], ['A fixed list approved once by the FDA', 'It is continually revised (page 12).'], ['The hospital’s price list for patients', 'It lists drugs, dosage forms, package sizes and strengths (page 12).'], ['A list of the hospital’s pharmacists', 'It lists pharmaceuticals (page 12).']],
    ['per5-ch-inst', 'r', 13, 'Institutional pharmacies give pharmaceutical services exclusively to:', ['The institution’s employees and their qualified dependents', 'Stated on the slide (page 13).'], ['The general public', 'Community pharmacies serve the public; institutional ones serve employees (page 13).'], ['Hospital inpatients only', 'They serve employees and qualified dependents (page 13).'], ['Senior citizens', 'They serve employees and qualified dependents (page 13).']],
    ['per5-ch-vacc', 'r', 7, 'Which task is listed for community pharmacists?', ['Administer flu shots and other minor vaccinations', 'Stated on the slide (page 7).'], ['Perform surgery', 'Not listed (page 7).'], ['Diagnose and prescribe for chronic diseases', 'Not listed; they advise on minor ailments (page 7).'], ['Approve new drug applications', 'Not listed (page 7).']],
    ['per5-ch-ptc', 'r', 12, 'Hospital pharmacists help develop and update the hospital formulary, linked on the slide with the:', ['Pharmacy and Therapeutics Committee', 'Named on the slide (page 12).'], ['Board of Pharmacy', 'The slide names the Pharmacy and Therapeutics Committee (page 12).'], ['Bureau of Customs', 'The slide names the Pharmacy and Therapeutics Committee (page 12).'], ['Specialty Board', 'The slide names the Pharmacy and Therapeutics Committee (page 12).']]
  ]
};
