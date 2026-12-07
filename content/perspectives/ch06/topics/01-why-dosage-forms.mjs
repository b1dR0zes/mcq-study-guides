/* 6.1 Drugs and why dosage forms. Source: Canvas Module 6 welcome page (RA 10918 definition of drugs; Ansel 10th ed. reasons for dosage forms; IPSF 2019 on pharmacists as medicine experts). */
import { PICON as ICON } from '../../../../lib/figures-persp.mjs';

export default {
  slug: 'why-dosage-forms',
  number: '6.1',
  title: 'Drugs and why dosage forms',
  pages: 'mod:6',
  intro: { html: 'Besides delivering an accurate dose safely and conveniently, dosage forms <b>protect</b> the drug, <b>mask</b> taste, <b>control</b> its release and <b>place</b> it where it must act. Pharmacists are the medicine experts, the most knowledgeable in drug delivery systems and dosage forms.', page: 'mod:6' },
  quick: [
    {
      type: 'figureGrid',
      id: 'reasons',
      title: 'Why drugs are made into dosage forms (Ansel, 10th ed.)',
      page: 'mod:6',
      cols: 3,
      items: [
        { svg: ICON.shield, label: 'Protect from oxygen or humidity', value: 'Coated tablets, sealed ampuls' },
        { svg: ICON.tablet, label: 'Protect from gastric acid', value: 'Enteric-coated tablets' },
        { svg: ICON.capsule, label: 'Conceal taste or odor', value: 'Capsules, coated tablets, flavored syrups' },
        { svg: ICON.bottle, label: 'Provide liquid preparations', value: 'Suspensions (dispersions) or solutions (clear)' },
        { svg: ICON.chart, label: 'Rate-controlled action', value: 'Controlled-release tablets, capsules, suspensions' },
        { svg: ICON.tube, label: 'Topical action', value: 'Ointments, creams, transdermal patches; eye, ear, nasal preparations' },
        { svg: ICON.supp, label: 'Insert into a body orifice', value: 'Rectal or vaginal suppositories' },
        { svg: ICON.syringe, label: 'Directly into bloodstream or tissues', value: 'Injections' },
        { svg: ICON.drop, label: 'Inhalation therapy', value: 'Inhalants and inhalation aerosols' }
      ],
      caption: 'Simplified icons. Each reason is followed by the examples given on the welcome page.'
    },
    {
      type: 'table',
      id: 'drug-def',
      title: 'What RA 10918 includes as drugs',
      page: 'mod:6',
      columns: [{ label: 'No.' }, { label: 'Included', recall: true }],
      rows: [
        ['(1)', 'Articles in official compendia: USP/NF, Homeopathic Pharmacopeia of the USA, Philippine Pharmacopeia, Philippine National Drug Formulary, British, European and Japanese Pharmacopoeias, and supplements'],
        ['(2)', 'Articles for diagnosis, cure, mitigation, treatment or prevention of disease of man or animals'],
        ['(3)', 'Articles, other than food, meant to affect the structure or any function of the body'],
        ['(4)', 'Components of (1)–(3), not including devices or their components, parts and accessories'],
        ['(5)', 'Herbal or traditional drugs as defined in RA 9502']
      ]
    },
    {
      type: 'hook',
      items: ['Nine reasons as three verbs: <b>Protect</b> (oxygen/humidity, acid, taste), <b>Pace</b> (liquid form, controlled release), <b>Place</b> (topical, orifice, bloodstream, lungs).']
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Enteric coating protects against <b>gastric acid</b>; plain coating and sealed ampuls protect against <b>oxygen or humidity</b>.', page: 'mod:6' },
        { html: 'Suspensions are <b>dispersions</b>; solutions are <b>clear</b> preparations.', page: 'mod:6' },
        { html: 'Drugs exclude food and do not include devices or their parts.', page: 'mod:6' }
      ]
    }
  ],
  full: [
    {
      id: 'welcome',
      title: 'Module 6 welcome page',
      page: 'mod:6',
      groups: [
        ['Drugs', [['RA 10918: chemical compounds or biological substances, other than food, for treatment, prevention or diagnosis of disease in humans or animals, with five inclusions (compendia articles; disease articles; structure/function articles; components, not devices; herbal or traditional drugs under RA 9502).', 'mod:6']]],
        ['Dosage forms', [['Ansel’s Pharmaceutical Dosage Forms and Drug Delivery Systems, 10th edition (Allen and Ansel): besides safe, convenient, accurate dosing, nine further reasons.', 'mod:6']]],
        ['Pharmacists', [['IPSF 2019: as medicine experts, pharmacists deliver effective, safe, quality medicines and services; competency and up-to-date knowledge let them tailor advice to patients.', 'mod:6']]]
      ]
    }
  ],
  summary: [
    'Drugs (RA 10918): chemical or biological substances, other than food, for treating, preventing or diagnosing disease in humans or animals; includes herbal drugs under RA 9502.',
    'Dosage forms deliver accurate doses safely and also protect the drug, mask taste, control release and target a site.',
    'Pharmacists are the most knowledgeable in drug delivery systems and dosage forms.'
  ],
  rapid: [
    ['Dosage form that protects a drug from gastric acid', 'Enteric-coated tablets', 'mod:6'],
    ['Dosage forms that place a drug directly in the bloodstream or tissues', 'Injections', 'mod:6'],
    ['Law that defines herbal or traditional drugs', 'RA 9502', 'mod:6'],
    ['Reference cited for why drugs are made into dosage forms', 'Ansel’s Pharmaceutical Dosage Forms and Drug Delivery Systems, 10th edition', 'mod:6']
  ],
  questions: [
    ['per6-wd-enteric', 'r', 'mod:6', 'Enteric-coated tablets protect the drug substance from:', ['The destructive influence of gastric acid', 'Stated on the welcome page (Canvas Module 6).'], ['Atmospheric oxygen', 'Coated tablets and sealed ampuls are the example for oxygen or humidity (Canvas Module 6).'], ['Light', 'Not on the welcome page (Canvas Module 6).'], ['Bacteria in the mouth', 'Not on the welcome page (Canvas Module 6).']],
    ['per6-wd-taste', 'r', 'mod:6', 'Capsules, coated tablets and flavored syrups are examples of dosage forms that:', ['Conceal the bitter, salty or offensive taste or odor of a drug', 'Stated on the welcome page (Canvas Module 6).'], ['Place the drug directly in the bloodstream', 'That is injections (Canvas Module 6).'], ['Provide inhalation therapy', 'That is inhalants and inhalation aerosols (Canvas Module 6).'], ['Allow insertion into a body orifice', 'That is suppositories (Canvas Module 6).']],
    ['per6-wd-supp', 'r', 'mod:6', 'Rectal or vaginal suppositories provide for:', ['Insertion of a drug into one of the body’s orifices', 'Stated on the welcome page (Canvas Module 6).'], ['Rate-controlled drug action', 'That is controlled-release forms (Canvas Module 6).'], ['Inhalation therapy', 'That is inhalants (Canvas Module 6).'], ['Protection from humidity', 'That is coated tablets and sealed ampuls (Canvas Module 6).']],
    ['per6-wd-inj', 'r', 'mod:6', 'Which dosage form places a drug directly in the bloodstream or body tissues?', ['Injections', 'Stated on the welcome page (Canvas Module 6).'], ['Transdermal patches', 'Patches are for topical sites (Canvas Module 6).'], ['Flavored syrups', 'Syrups conceal taste (Canvas Module 6).'], ['Inhalation aerosols', 'Aerosols are for inhalation therapy (Canvas Module 6).']],
    ['per6-wd-susp', 'r', 'mod:6', 'According to the welcome page, suspensions are liquid preparations given as:', ['Dispersions', 'Stated on the welcome page (Canvas Module 6).'], ['Clear preparations', 'Clear preparations are solutions (Canvas Module 6).'], ['Solid inserts', 'Not on the welcome page (Canvas Module 6).'], ['Gases', 'Not on the welcome page (Canvas Module 6).']],
    ['per6-wd-food', 'r', 'mod:6', 'Under RA 10918, drugs are chemical compounds or biological substances, other than:', ['Food', 'Stated in the definition (Canvas Module 6).'], ['Herbal products', 'Herbal or traditional drugs under RA 9502 are included (Canvas Module 6).'], ['Animal medicines', 'Drugs for humans or animals are included (Canvas Module 6).'], ['Compendial articles', 'Compendial articles are included (Canvas Module 6).']],
    ['per6-wd-dev', 'r', 'mod:6', 'Which is NOT included in the RA 10918 definition of drugs?', ['Devices or their components, parts and accessories', 'Excluded in clause (4) (Canvas Module 6).'], ['Herbal or traditional drugs under RA 9502', 'Included as clause (5) (Canvas Module 6).'], ['Articles in the Philippine Pharmacopeia', 'Included as clause (1) (Canvas Module 6).'], ['Articles meant to affect a body function, other than food', 'Included as clause (3) (Canvas Module 6).']],
    ['per6-wd-cr', 'r', 'mod:6', 'Various controlled-release tablets, capsules and suspensions are made to provide:', ['Rate-controlled drug action', 'Stated on the welcome page (Canvas Module 6).'], ['Protection from gastric acid', 'That is enteric-coated tablets (Canvas Module 6).'], ['Topical action', 'That is ointments, creams and patches (Canvas Module 6).'], ['Clear liquid preparations', 'That is solutions (Canvas Module 6).']],
    ['per6-wd-top', 'r', 'mod:6', 'Ointments, creams, transdermal patches and ophthalmic, ear and nasal preparations provide:', ['Optimal drug action from topical administration sites', 'Stated on the welcome page (Canvas Module 6).'], ['Placement directly in the bloodstream', 'That is injections (Canvas Module 6).'], ['Concealed taste', 'That is capsules, coated tablets and syrups (Canvas Module 6).'], ['Insertion into a body orifice', 'That is suppositories (Canvas Module 6).']]
  ]
};
