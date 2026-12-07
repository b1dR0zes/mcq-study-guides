/* 4.6 Codes of ethics. Source: Code of Ethics for Pharmacists in the Philippines (PRBP Resolution No. 23 s.2021), the three "PPhA Code of Ethics" images = Code of Ethics pp. 1–3; the "CODE OF ETHICS PPHA" document (ppha:1); Canvas Module 4 pages (FIP Statement of Professional Standards, August 2014). */
import { PICON as ICON } from '../../../../lib/figures-persp.mjs';

export default {
  slug: 'ethics',
  number: '4.6',
  title: 'Codes of ethics',
  pages: 'coe:1-3',
  intro: { html: 'The <b>Code of Ethics for Pharmacists in the Philippines</b> was promulgated by the Board through <b>Resolution No. 23, series of 2021</b>. Article I is the preamble; Article II lists principles in <b>five focus areas</b>, each with an interpretation.', page: 'coe:1' },
  quick: [
    {
      type: 'figureGrid',
      id: 'focus',
      title: 'Article II: five focus areas',
      page: 'coe:1-3',
      big: true,
      cols: 5,
      items: [
        { svg: ICON.person, label: 'Patients and clients', value: '3 principles' },
        { svg: ICON.cert, label: 'The pharmacy profession', value: '4 principles' },
        { svg: ICON.team, label: 'Other health professionals', value: '1 principle' },
        { svg: ICON.store, label: 'Professional business practices', value: '1 principle' },
        { svg: ICON.people, label: 'The society', value: '2 principles' }
      ],
      caption: 'Simplified icons.'
    },
    {
      type: 'table',
      id: 'principles',
      title: 'Principles in brief',
      page: 'coe:1-3',
      columns: [{ label: 'Focus area' }, { label: 'A pharmacist…', recall: true }],
      rows: [
        ['Patients and clients', '1 places the health and well-being of the individual and community at the center; 2 respects patient autonomy and rights and recognizes cultural differences; 3 cares for each individual with competence and compassion'],
        ['The profession', '1 acts with honesty, integrity and professionalism; 2 abides by regulatory, scientific, practice and ethical standards; 3 is committed to lifelong learning; 4 is committed to developing the profession'],
        ['Other health professionals', 'Respects and collaborates with other professionals for optimal outcomes and continuum of care'],
        ['Business practices', 'Conducts the business of pharmacy in an ethical and professional manner'],
        ['Society', '1 joins government and NGOs in forming health policies and programs; 2 advocates equitable distribution of health resources, health promotion, disease prevention and wellness']
      ]
    },
    {
      type: 'table',
      id: 'facts',
      title: 'Resolution facts',
      page: 'coe:3',
      columns: [{ label: 'Item' }, { label: 'Detail', recall: true }],
      rows: [
        ['Issued by', 'Professional Regulatory Board of Pharmacy, Resolution No. 23 (s. 2021)'],
        ['Done', '22 September 2021, City of Manila'],
        ['Published', 'Business Mirror, 30 September 2021; effective immediately'],
        ['Penalty', 'The Board may revoke or suspend the COR for violating the Code, after notice and hearing']
      ]
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Interpretation of society principle 2: make essential medicines available and provide <b>cheaper quality alternatives</b>, educate on rational use.', page: 'coe:3' },
        { html: 'Business principle: respect <b>competitors</b> and their products and services, and keep confidentiality.', page: 'coe:2' },
        { html: 'The separate PPhA Code document has a preamble and <b>8</b> “A pharmacist…” statements.', page: 'ppha:1' }
      ]
    }
  ],
  full: [
    {
      id: 'preamble',
      title: 'Article I Preamble and patients',
      page: 'coe:1',
      groups: [
        ['Preamble', [['Pharmacists promote safe, effective and responsible use of medicines and help patients gain maximum therapeutic benefit. Practice is not limited to direct clinical care: discovery, development, manufacture, supply, education, research, regulation and policy.', 'coe:1']]],
        ['Patients and clients', [['1 Health and well-being of individual and community at the center. Interpretation: help improve self-care, prevent illness, best use of medications; therapeutic relationship for trust.', 'coe:1'], ['2 Autonomy, rights, cultural differences. Interpretation: promote self-care and decision making by personal, gender, cultural and racial differences.', 'coe:1'], ['3 Competence and compassion. Interpretation: provide pharmaceutical care with compassion.', 'coe:1']]]
      ]
    },
    {
      id: 'profession',
      title: 'Profession, health professionals, business',
      page: 'coe:2',
      groups: [
        ['Profession', [['Honesty and integrity (trust, transparency, accountability); abide by standards (faces consequences when not met); lifelong learning (knowledge continuously updated); develop the profession (leadership roles).', 'coe:2']]],
        ['Others', [['Other health professionals: professionalism, diplomacy and tact; recognize each member’s contributions in the continuum of care. Business: act in patients’ best interest, keep confidentiality, respect competitors, use time for legitimate purposes.', 'coe:2']]]
      ]
    },
    {
      id: 'society',
      title: 'Society and sanctions',
      page: 'coe:3',
      groups: [['Society', [['Take part in forming health policies and standards; make essential medicines and cheaper quality alternatives available; public health education on rational use.', 'coe:3'], ['The Board may revoke or suspend the COR for violations, moral turpitude, unprofessionalism, immorality, malpractice, incompetence, gross negligence or imprudence, under RA 10918 and RA 8981.', 'coe:3']]]]
    },
    {
      id: 'other-codes',
      title: 'PPhA Code and FIP standards',
      page: 'mod:4',
      groups: [
        ['PPhA Code', [['Preamble: pharmacists help people protect themselves against diseases, maintain health and make the best use of medications. Eight statements: patient well-being at the center; caring and compassionate; health for all; patient rights and confidentiality; honesty and integrity; respect for colleagues; enhance competence; help form health policies.', 'ppha:1']]],
        ['FIP (August 2014)', [['Pharmacists help people maintain good health, avoid ill health and use medicines responsibly. Practice covers any role using professional skills, paid or not, so the code applies in all settings. Pharmacists need professional autonomy to act in patients’ best interests.', 'mod:4']]]
      ]
    }
  ],
  summary: [
    'Code of Ethics for Pharmacists in the Philippines: PRBP Resolution No. 23 s.2021; published Business Mirror 30 Sept 2021.',
    'Five focus areas: patients and clients (3), profession (4), other health professionals (1), business practices (1), society (2).',
    'Board may revoke or suspend the COR for violations.'
  ],
  rapid: [
    ['Resolution promulgating the Code of Ethics of the Pharmacy Profession', 'PRBP Resolution No. 23, series of 2021', 'coe:1'],
    ['Five focus areas of Article II', 'Patients and clients; the profession; other health professionals; professional business practices; society', 'coe:1-3'],
    ['Focus area with four principles', 'The pharmacy profession', 'coe:2'],
    ['Sanction the Board may impose for violating the Code', 'Revoke or suspend the Certificate of Registration', 'coe:3']
  ],
  questions: [
    ['per4-eth-res', 'r', 'coe:1', 'The Code of Ethics of the Pharmacy Profession was promulgated by:', ['PRBP Resolution No. 23, series of 2021', 'Stated on each page header (Code of Ethics p. 1).'], ['PRBP Resolution No. 88, series of 2025', 'That adopted PhilPSP 2.0 (PhilPSP 2.0 page 1).'], ['RA 10912', 'RA 10912 is the CPD Act (Unit 4 page 2).'], ['FIP in August 2014', 'FIP issued its own Statement of Professional Standards (Canvas Module 4).']],
    ['per4-eth-areas', 'r', 'coe:1', 'Which is NOT a focus area of Article II of the Code of Ethics?', ['Pharmaceutical manufacturers', 'Not a focus area (Code of Ethics pp. 1–3).'], ['The pharmacist’s patients and clients', 'First focus area (Code of Ethics p. 1).'], ['Professional business practices', 'Fourth focus area (Code of Ethics p. 2).'], ['The society', 'Fifth focus area (Code of Ethics p. 3).']],
    ['per4-eth-comp', 'r', 'coe:2', '“A pharmacist respects his/her competitors and their products and services” comes from the interpretation in which focus area?', ['Professional business practices', 'Stated in the interpretation (Code of Ethics p. 2).'], ['Other health professionals', 'That area is about collaboration and tact (Code of Ethics p. 2).'], ['The society', 'That area is about policies and equitable distribution (Code of Ethics p. 3).'], ['Patients and clients', 'That area is about well-being, autonomy and compassion (Code of Ethics p. 1).']],
    ['per4-eth-cheap', 'r', 'coe:3', 'Making essential medicines available and providing cheaper quality alternatives is part of the focus area on:', ['The society', 'Interpretation of society principle 2 (Code of Ethics p. 3).'], ['Professional business practices', 'Business practice is about conducting business ethically (Code of Ethics p. 2).'], ['The pharmacy profession', 'Profession principles are honesty, standards, learning, development (Code of Ethics p. 2).'], ['Other health professionals', 'That is about collaboration (Code of Ethics p. 2).']],
    ['per4-eth-sanc', 'r', 'coe:3', 'For violation of the Code of Ethics, the Board may, after notice and hearing:', ['Revoke or suspend the Certificate of Registration', 'Stated in the resolution (Code of Ethics p. 3).'], ['Impose imprisonment', 'The resolution names revoking or suspending the COR (Code of Ethics p. 3).'], ['Close the pharmacy permanently', 'The resolution names revoking or suspending the COR (Code of Ethics p. 3).'], ['Require a new licensure exam only', 'The resolution names revoking or suspending the COR (Code of Ethics p. 3).']]
  ]
};
