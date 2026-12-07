/* 3.3 Curriculum scope, internship and integration. Source: Unit 3 pages 17–18 (A. pharmacy practice courses), 19 (internship areas), 20 (B. pharmacy science courses), 21–22 (topics for integration). */
import { PICON as ICON } from '../../../../lib/figures-persp.mjs';

export default {
  slug: 'curriculum',
  number: '3.3',
  title: 'Curriculum scope, internship and integration',
  pages: [17, 22],
  intro: { html: 'The program’s scope has two parts: <b>A. pharmacy practice</b> and <b>B. pharmacy science</b> courses. Internship (supervised pharmacy practice experience) covers <b>five areas</b>, and several topics are integrated across courses.', page: [17, 20] },
  quick: [
    {
      type: 'figureGrid',
      id: 'intern',
      title: 'Internship: five areas',
      page: 19,
      big: true,
      cols: 5,
      items: [
        { svg: ICON.govt, label: 'Public health and regulatory', value: '' },
        { svg: ICON.hospital, label: 'Hospital', value: '' },
        { svg: ICON.factory, label: 'Industrial', value: '' },
        { svg: ICON.store, label: 'Community', value: '' },
        { svg: ICON.office, label: 'Institutional', value: '' }
      ],
      caption: 'Simplified icons.'
    },
    {
      type: 'table',
      id: 'scope',
      title: 'Program scope',
      page: [17, 20],
      columns: [{ label: 'Part' }, { label: 'Courses', recall: true }],
      rows: [
        ['A. Pharmacy practice', 'Dispensing I & II; Clinical Pharmacy and Pharmacotherapeutics; Pharmacy Administration, Management and Leadership; Pharmaceutical Marketing and Entrepreneurship; Legal Pharmacy and Ethics; Pharmaceutical Manufacturing & QA; Cosmetics Product Development; Hospital Pharmacy; HTA, Health Policy & Pharmacoeconomics; Social & Administrative Pharmacy; Public Health Pharmacy & Pharmacoepidemiology'],
        ['B. Pharmacy science', 'Drug Discovery and Development; Biological Sciences; Pharmaceutical Microbiology & Parasitology; Pharmaceutical Toxicology; Pharmacology; Pharmaceutical Chemistry']
      ]
    },
    {
      type: 'table',
      id: 'integration',
      title: 'Topics for integration',
      page: [21, 22],
      columns: [{ label: 'Topic' }, { label: 'Includes', recall: true }],
      rows: [
        ['Professionalism and Good x Practices', 'Good Pharmacy, Manufacturing, Clinical, Storage, Distribution, Compounding, Regulatory and Pharmacovigilance Practices'],
        ['Patient safety and quality risk management', 'Rational use of medicines; antimicrobial resistance and stewardship; immunization techniques, safe vaccine administration, AEFI'],
        ['Disaster risk reduction and management', ''],
        ['Leadership and management', 'Including non-technical (soft) skills'],
        ['Interprofessional education (IPE)', 'An effective approach to collaboration'],
        ['Counterfeit medicines and SSFFC', 'Substandard, Spurious, Falsely labeled, Falsified and Counterfeit medical products'],
        ['Pharmaceutical promotion and ethics', ''],
        ['PhilPSP', ''],
        ['Pharmaceutical supply chain management', '']
      ]
    },
    {
      type: 'hook',
      items: ['SSFFC letters in order: <b>S</b>ubstandard, <b>S</b>purious, <b>F</b>alsely labeled, <b>F</b>alsified, <b>C</b>ounterfeit.']
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'HTA, Health Policy &amp; Pharmacoeconomics and Cosmetics Product Development are <b>pharmacy practice</b> (A) courses; Drug Discovery and Development is a <b>pharmacy science</b> (B) course.', page: [18, 20] },
        { html: 'Public health and <b>regulatory</b> pharmacy are one internship area.', page: 19 }
      ]
    }
  ],
  full: [
    {
      id: 'practice',
      title: 'A. Pharmacy practice',
      page: [17, 18],
      groups: [['Courses', [['Dispensing I & II; Clinical Pharmacy and Pharmacotherapeutics; Administration, Management and Leadership; Marketing and Entrepreneurship; Legal Pharmacy and Ethics.', 17], ['Manufacturing & QA; Cosmetics Product Development; Hospital Pharmacy; HTA, Health Policy & Pharmacoeconomics; Social & Administrative Pharmacy; Public Health Pharmacy & Pharmacoepidemiology.', 18]]]]
    },
    {
      id: 'internship',
      title: 'Internship and pharmacy science',
      page: [19, 20],
      groups: [
        ['Internship', [['Supervised pharmacy practice experience in public health and regulatory, hospital, industrial, community and institutional pharmacy.', 19]]],
        ['B. Pharmacy science', [['Drug discovery and development; biological sciences; microbiology and parasitology; toxicology; pharmacology; pharmaceutical chemistry.', 20]]]
      ]
    },
    {
      id: 'integrate',
      title: 'Topics for integration',
      page: [21, 22],
      groups: [['Topics', [['Good x Practices; patient safety and quality risk management; disaster risk reduction and management.', 21], ['Leadership and management; IPE; counterfeit medicines and SSFFC; promotion and ethics; PhilPSP; supply chain management.', 22]]]]
    }
  ],
  summary: [
    'Scope A, pharmacy practice: dispensing, clinical pharmacy, administration, marketing, legal and ethics, manufacturing and QA, cosmetics, hospital, HTA, social and administrative, public health.',
    'Scope B, pharmacy science: drug discovery, biological sciences, microbiology, toxicology, pharmacology, pharmaceutical chemistry.',
    'Internship areas: public health and regulatory, hospital, industrial, community, institutional.',
    'Integration topics include Good x Practices, patient safety, DRRM, IPE, SSFFC, PhilPSP, supply chain.'
  ],
  rapid: [
    ['Five internship areas', 'Public health and regulatory, hospital, industrial, community, institutional', 19],
    ['SSFFC', 'Substandard, Spurious, Falsely labeled, Falsified and Counterfeit medical products', 22],
    ['Two parts of the program scope', 'A. Pharmacy practice; B. Pharmacy science', [17, 20]],
    ['IPE', 'Interprofessional education: an effective approach in collaboration', 22]
  ],
  questions: [
    ['per3-cu-intern', 'r', 19, 'Which is one of the five internship areas of the BS Pharmacy program?', ['Institutional pharmacy', 'Listed on the slide (page 19).'], ['Veterinary pharmacy', 'Not listed (page 19).'], ['Nuclear pharmacy', 'Not listed; nuclear is a BPS specialty (page 35).'], ['Academic pharmacy', 'Not an internship area on the slide (page 19).']],
    ['per3-cu-reg', 'r', 19, 'In the internship areas, regulatory pharmacy is paired with:', ['Public health pharmacy', 'Listed as “Public Health and Regulatory Pharmacy” (page 19).'], ['Hospital pharmacy', 'Hospital is a separate area (page 19).'], ['Community pharmacy', 'Community is a separate area (page 19).'], ['Industrial pharmacy', 'Industrial is a separate area (page 19).']],
    ['per3-cu-sci', 'r', 20, 'Which course is under B. Pharmacy Science?', ['Drug Discovery and Development', 'Listed on the slide (page 20).'], ['Dispensing I & II', 'That is pharmacy practice (page 17).'], ['Legal Pharmacy and Ethics', 'That is pharmacy practice (page 17).'], ['Hospital Pharmacy', 'That is pharmacy practice (page 18).']],
    ['per3-cu-prac', 'r', 18, 'Health Technology Assessment, Health Policy & Pharmacoeconomics is a course under:', ['A. Pharmacy Practice', 'Listed on the slide (page 18).'], ['B. Pharmacy Science', 'It is a pharmacy practice course (page 18).'], ['General education', 'It is a pharmacy practice course (page 18).'], ['Internship only', 'It is a pharmacy practice course (page 18).']],
    ['per3-cu-ssffc', 'r', 22, 'SSFFC stands for:', ['Substandard, Spurious, Falsely labeled, Falsified and Counterfeit medical products', 'Stated on the slide (page 22).'], ['Safe, Sterile, Fresh, Fit and Clean products', 'Not on the slide (page 22).'], ['Standard Supply For Filipino Consumers', 'Not on the slide (page 22).'], ['Specialty Services For Family Care', 'Not on the slide (page 22).']],
    ['per3-cu-goodx', 'r', 21, 'Which is listed among the “Good x Practices” for integration?', ['Good Pharmacovigilance Practices', 'Listed on the slide (page 21).'], ['Good Marketing Practices', 'Not listed (page 21).'], ['Good Teaching Practices', 'Not listed (page 21).'], ['Good Pricing Practices', 'Not listed (page 21).']],
    ['per3-cu-safety', 'r', 21, 'Antimicrobial resistance and antimicrobial stewardship are integrated under:', ['Patient safety and quality risk management', 'Stated on the slide (page 21).'], ['Disaster risk reduction and management', 'Not where the slide puts them (page 21).'], ['Pharmaceutical promotion and ethics', 'Not where the slide puts them (page 22).'], ['Supply chain management', 'Not where the slide puts them (page 22).']],
    ['per3-cu-ipe', 'r', 22, 'Interprofessional Education (IPE) is described on the slide as:', ['An effective approach in collaboration', 'Stated on the slide (page 22).'], ['A licensure exam subject', 'Not on the slide (page 22).'], ['A type of internship area', 'Not on the slide (page 22).'], ['A CPD requirement', 'Not on the slide (page 22).']]
  ]
};
