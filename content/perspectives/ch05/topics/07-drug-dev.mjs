/* 5.7 Drug discovery and development. Source: Unit 5 Part 3 pages 2–3 (firms), 4 (Ansel Figure 2.1 process), 5 (time course figure), 6 (preclinical), 7 (NIH clinical trial), 8–9 (phases 1–4), 10 (Table 2.1 phases of clinical testing). Main reference on the slides: Ansel's Pharmaceutical Dosage Forms and Drug Delivery Systems, 10th edition. */
export default {
  slug: 'drug-dev',
  number: '5.7',
  title: 'Drug discovery and development',
  pages: 'partc:2-10',
  intro: { html: 'A new chemical entity passes through <b>preclinical studies</b> (animals), an <b>IND</b>, <b>clinical trials</b> (phases I–III), an <b>NDA</b>, then <b>postmarketing</b> study. From first synthesis to NDA approval takes about <b>15 years</b> on average.', page: 'partc:4-5' },
  quick: [
    {
      type: 'flow',
      id: 'process',
      title: 'New drug development process (Ansel Figure 2.1)',
      page: 'partc:4',
      steps: [
        { title: 'New chemical entity', text: 'Sources: organic synthesis, molecular modification, isolation from plants.' },
        { title: 'Preclinical studies', text: 'Chemistry, physical properties, biological (pharmacology, ADME, toxicology), preformulation.' },
        { title: 'IND', text: 'Investigational New Drug Application: submission, FDA review.' },
        { title: 'Clinical trials', text: 'Phase I, II, III; alongside continued preclinical work (long-term animal toxicity, formulation, manufacturing and controls, package and label design).' },
        { title: 'NDA', text: 'New Drug Application: submission, FDA review, preapproval plant inspection, FDA action.' },
        { title: 'Postmarketing', text: 'Phase IV studies, adverse reaction reporting, product defect reporting, product line extension.' }
      ]
    },
    {
      type: 'diagram',
      id: 'time',
      art: 'ddtime',
      title: 'Time course for development of a new drug',
      page: 'partc:5',
      caption: 'Simplified redrawing of the slide figure. An FDA 30-day safety review comes before clinical testing; postmarketing surveillance follows NDA approval.',
      labels: {
        pre: '<b>Preclinical</b> ≈ 6½ years',
        clin: '<b>Clinical</b> (phases 1–3) ≈ 7 years',
        rev: '<b>NDA review</b> ≈ 1½ years',
        scale: 'About 15 years from initial synthesis to NDA approval'
      }
    },
    {
      type: 'table',
      id: 'phases',
      title: 'Phases of clinical testing (Table 2.1)',
      page: 'partc:10',
      columns: [{ label: 'Phase' }, { label: 'Patients', recall: true }, { label: 'Length', recall: true }, { label: 'Purpose', recall: true }, { label: '% completing', recall: true }],
      rows: [
        ['1', '20–100', 'Several months', 'Mainly safety', '67'],
        ['2', 'Up to several hundred', 'Several months to 2 years', 'Some short-term safety, mainly effectiveness', '45'],
        ['3', 'Several hundred to several thousand', '1–4 years', 'Safety, effectiveness, dosage', '5–10']
      ]
    },
    {
      type: 'table',
      id: 'phase-text',
      title: 'Phases in words',
      page: 'partc:8-9',
      columns: [{ label: 'Phase' }, { label: 'What happens', recall: true }],
      rows: [
        ['1', 'Very small number of mostly healthy subjects or patients (e.g. terminal cancer); overall safety and the safest dose'],
        ['2', 'Larger group (up to several hundred): is it effective and safe?'],
        ['3', 'Large groups; confirm efficacy, monitor side effects, compare with common treatments or placebo'],
        ['4', 'Post-marketing, after FDA approval: long-term risks and benefits, side effects, interactions, wider use']
      ]
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Of 20 drugs entering clinical testing, 13 or 14 finish Phase 1, about 9 finish Phase 2, one or two clear Phase 3; about <b>1 in 20</b> is approved.', page: 'partc:10' },
        { html: 'Preclinical studies are in <b>animals</b>; clinical trials use <b>human subjects</b>.', page: 'partc:6-7' },
        { html: 'Phase 4 is <b>post-marketing</b>.', page: 'partc:9' }
      ]
    }
  ],
  full: [
    {
      id: 'firms',
      title: 'Firms and process',
      page: 'partc:2-5',
      groups: [
        ['Firms', [['Pharmaceutical research, development and manufacturing firms (see 5.3).', 'partc:2-3']]],
        ['Process', [['NCE → preclinical → IND → clinical trials I–III with continued preclinical work → NDA → postmarketing.', 'partc:4'], ['Time course: preclinical ≈ 6½ years, clinical ≈ 7, NDA review ≈ 1½; about 15 years in all.', 'partc:5']]]
      ]
    },
    {
      id: 'testing',
      title: 'Preclinical and clinical testing',
      page: 'partc:6-10',
      groups: [
        ['Preclinical', [['Tests a drug or treatment in animals to collect safety data; required before human trials. Areas: pharmacology, drug metabolism, toxicology.', 'partc:6']]],
        ['Clinical trial (NIH)', [['A research study in which human subjects are prospectively assigned to interventions to evaluate effects on health-related biomedical or behavioral outcomes.', 'partc:7']]],
        ['Phases', [['Phases 1 and 2.', 'partc:8'], ['Phases 3 and 4.', 'partc:9'], ['Table 2.1 with patients, length, purpose and percent completing.', 'partc:10']]]
      ]
    }
  ],
  summary: [
    'NCE → preclinical (animals: pharmacology, drug metabolism, toxicology) → IND → phases I–III → NDA → postmarketing (phase IV).',
    'Time: preclinical ≈ 6½ yr, clinical ≈ 7 yr, NDA review ≈ 1½ yr; ≈ 15 years total.',
    'Phase 1: 20–100, mainly safety. Phase 2: up to several hundred, mainly effectiveness. Phase 3: hundreds to thousands, safety, effectiveness, dosage. About 1 in 20 approved.'
  ],
  rapid: [
    ['Average years from initial synthesis to NDA approval', 'About 15 years', 'partc:5'],
    ['Three areas of preclinical studies', 'Pharmacology, drug metabolism, toxicology', 'partc:6'],
    ['Number of patients in Phase 1', '20–100', 'partc:10'],
    ['Main purpose of Phase 2', 'Mainly effectiveness (some short-term safety)', 'partc:10'],
    ['Phase that occurs post-marketing', 'Phase 4', 'partc:9'],
    ['Drugs entering clinical testing that are approved', 'About 1 of 20', 'partc:10']
  ],
  questions: [
    ['per5-dd-pre', 'r', 'partc:6', 'A preclinical study tests a drug or treatment in:', ['Animals', 'Stated on the slide (Unit 5 Part 3 page 6).'], ['Healthy human volunteers', 'Human subjects are clinical trials (Unit 5 Part 3 page 7).'], ['Terminal cancer patients', 'They may be in Phase 1 clinical trials (Unit 5 Part 3 page 8).'], ['Hospital pharmacists', 'Preclinical studies are in animals (Unit 5 Part 3 page 6).']],
    ['per5-dd-areas', 'r', 'partc:6', 'Preclinical testing falls into the general areas of:', ['Pharmacology, drug metabolism and toxicology', 'Stated on the slide (Unit 5 Part 3 page 6).'], ['Marketing, sales and distribution', 'Not preclinical areas (Unit 5 Part 3 page 6).'], ['Phases 1, 2 and 3', 'Those are clinical phases (Unit 5 Part 3 page 10).'], ['Formulary review and P&T', 'Not preclinical areas (Unit 5 Part 3 page 6).']],
    ['per5-dd-p1', 'r', 'partc:10', 'Phase 1 clinical testing involves about how many patients, mainly for what purpose?', ['20–100; mainly safety', 'Table 2.1 (Unit 5 Part 3 page 10).'], ['Up to several hundred; mainly effectiveness', 'That is Phase 2 (Unit 5 Part 3 page 10).'], ['Several hundred to several thousand; safety, effectiveness, dosage', 'That is Phase 3 (Unit 5 Part 3 page 10).'], ['Thousands after approval; long-term risks', 'That describes Phase 4 (Unit 5 Part 3 page 9).']],
    ['per5-dd-p3', 'r', 'partc:10', 'Phase 3 clinical testing lasts about:', ['1–4 years', 'Table 2.1 (Unit 5 Part 3 page 10).'], ['Several months', 'That is Phase 1 (Unit 5 Part 3 page 10).'], ['Several months to 2 years', 'That is Phase 2 (Unit 5 Part 3 page 10).'], ['15 years', '15 years is the whole process (Unit 5 Part 3 page 5).']],
    ['per5-dd-p4', 'r', 'partc:9', 'Phase 4 trials:', ['Occur post-marketing, after FDA approval, to evaluate long-term risks and benefits', 'Stated on the slide (Unit 5 Part 3 page 9).'], ['Establish the safest dose in healthy subjects', 'That is Phase 1 (Unit 5 Part 3 page 8).'], ['Are done in animals before any human testing', 'That is preclinical testing (Unit 5 Part 3 page 6).'], ['Test the drug on up to several hundred people for effectiveness', 'That is Phase 2 (Unit 5 Part 3 page 8).']],
    ['per5-dd-time', 'r', 'partc:5', 'On the time-course figure, the average time from initial synthesis to NDA approval is about:', ['15 years', 'Shown on the figure (Unit 5 Part 3 page 5).'], ['7 years', '7 years is the clinical part alone (Unit 5 Part 3 page 5).'], ['1½ years', '1½ years is the NDA review (Unit 5 Part 3 page 5).'], ['30 days', '30 days is the FDA safety review before clinical testing (Unit 5 Part 3 page 5).']],
    ['per5-dd-odds', 'r', 'partc:10', 'Of the drugs that enter clinical testing, about how many are ultimately approved for marketing?', ['About 1 of 20', 'Footnote to Table 2.1 (Unit 5 Part 3 page 10).'], ['About 9 of 20', 'About nine complete Phase 2 (Unit 5 Part 3 page 10).'], ['About 13 of 20', '13 or 14 complete Phase 1 (Unit 5 Part 3 page 10).'], ['All of them', 'Most fail (Unit 5 Part 3 page 10).']]
  ]
};
