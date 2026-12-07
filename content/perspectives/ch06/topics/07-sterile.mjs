/* 6.7 Sterile dosage forms. Source: Activity 3 study guide (group activity, condensed from Ansel), page 4 (group five) and page 5 (rapid recall). */
import { PICON as ICON } from '../../../../lib/figures-persp.mjs';

export default {
  slug: 'sterile',
  number: '6.7',
  title: 'Sterile dosage forms',
  pages: 'guide:4',
  intro: { html: 'These must be <b>sterile</b>: free of all living microorganisms. Injections must also be <b>pyrogen-free</b>.', page: 'guide:4' },
  quick: [
    {
      type: 'table',
      id: 'forms',
      title: 'Definitions and examples',
      page: 'guide:4',
      columns: [{ label: 'Dosage form' }, { label: 'Definition', recall: true }, { label: 'Commercial examples' }],
      rows: [
        ['Parenterals', 'Sterile preparations given by <b>injection</b> through the skin or mucous membrane (para + enteron = “beside the intestine”, bypassing the GI tract). Routes: IV, IM, SC, ID, intrathecal. Large-volume parenteral > 100 mL', 'Humulin (insulin), Rocephin (ceftriaxone for injection), PNSS / D5LR IV fluids, Depo-Provera, Intralipid'],
        ['Biologics', 'Products <b>derived from living organisms</b> or their products, used to prevent, treat or diagnose disease', 'BCG vaccine, Engerix-B, Verorab (rabies vaccine), tetanus toxoid, HRIG / equine rabies immune globulin, albumin'],
        ['Special solutions and suspensions', 'Sterile solutions or suspensions for special sites or uses: <b>eye, irrigation</b> of body tissues, <b>dialysis</b>, contact lens care', 'Tobrex eye drops, Pred Forte (ophthalmic suspension), Systane, Dianeal (peritoneal dialysis), sterile NaCl irrigation, Renu']
      ]
    },
    {
      type: 'table',
      id: 'immunity',
      title: 'Biologics and immunity',
      page: 'guide:4',
      columns: [{ label: 'Biologic' }, { label: 'Immunity', recall: true }],
      rows: [
        ['Vaccines and toxoids', 'Active: the body makes its own antibodies'],
        ['Antitoxins, antisera and immune globulins', 'Passive: ready-made antibodies are given'],
        ['Blood products; allergenic extracts', 'Also listed as biologics']
      ]
    },
    {
      type: 'figureGrid',
      id: 'icons',
      title: 'Group five',
      page: 'guide:4',
      cols: 3,
      items: [
        { svg: ICON.syringe, label: 'Parenterals', value: 'IV, IM, SC, ID, intrathecal' },
        { svg: ICON.vial, label: 'Biologics', value: 'Vaccines, toxoids, antitoxins, immune globulins' },
        { svg: ICON.drop, label: 'Special solutions', value: 'Eye, irrigation, dialysis, contact lens' }
      ],
      caption: 'Simplified icons.'
    },
    {
      type: 'hook',
      items: ['Active = “you <b>M</b>ake it”, passive = “you’re <b>G</b>iven it”. Vaccines and toxoids make your body produce antibodies; antitoxins and immune globulins hand you ready-made ones.']
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: '<b>Toxoid</b> = inactivated toxin (active immunity). <b>Antitoxin</b> = antibodies against a toxin (passive).', page: 'guide:4' },
        { html: 'Eye drops are sterile too, which is why they are grouped with parenterals.', page: 'guide:4' }
      ]
    }
  ],
  full: [
    {
      id: 'notes',
      title: 'Group five notes',
      page: 'guide:4',
      groups: [
        ['Parenterals', [['Sterile, injected through skin or mucous membrane; “beside the intestine”, bypassing the GI tract. IV, IM, SC, ID, intrathecal. Large-volume parenteral > 100 mL. Injections must be pyrogen-free.', 'guide:4']]],
        ['Biologics', [['From living organisms or their products; prevent, treat or diagnose disease. Vaccines and toxoids (active); antitoxins, antisera, immune globulins (passive); blood products; allergenic extracts.', 'guide:4']]],
        ['Special solutions and suspensions', [['Ophthalmic solutions and suspensions, irrigation solutions, dialysis solutions, contact lens solutions.', 'guide:4']]]
      ]
    }
  ],
  summary: [
    'Sterile = free of all living microorganisms; injections also pyrogen-free.',
    'Parenterals bypass the GI tract (IV, IM, SC, ID, intrathecal); LVP > 100 mL.',
    'Biologics: vaccines/toxoids = active immunity; antitoxins/immune globulins = passive. Special solutions: eye, irrigation, dialysis, contact lens.'
  ],
  rapid: [
    ['Sterile, injected, bypasses the GI tract', 'Parenterals', 'guide:5'],
    ['Derived from living organisms (vaccines, sera)', 'Biologics', 'guide:5'],
    ['Sterile eye, irrigation, dialysis products', 'Special solutions and suspensions', 'guide:5'],
    ['PNSS / D5LR', 'Parenteral (LVP)', 'guide:5'],
    ['BCG vaccine', 'Biologic', 'guide:5'],
    ['Tobrex eye drops', 'Ophthalmic solution', 'guide:5'],
    ['Volume of a large-volume parenteral', 'More than 100 mL', 'guide:4']
  ],
  questions: [
    ['per6-st-par', 'r', 'guide:4', 'Sterile preparations given by injection through the skin or mucous membrane, bypassing the GI tract, are:', ['Parenterals', 'Defined in group five (Activity 3 guide p. 4).'], ['Biologics', 'Biologics are defined by their living source (Activity 3 guide p. 4).'], ['Inserts', 'Inserts are placed in body cavities (Activity 3 guide p. 2).'], ['Suppositories', 'Suppositories melt in body orifices (Activity 3 guide p. 2).']],
    ['per6-st-pyro', 'r', 'guide:4', 'Besides being sterile, injections must also be:', ['Pyrogen-free', 'Stated for group five (Activity 3 guide p. 4).'], ['Sugar-free', 'The guide says pyrogen-free (Activity 3 guide p. 4).'], ['Alcohol-based', 'The guide says pyrogen-free (Activity 3 guide p. 4).'], ['Opaque', 'The guide says pyrogen-free (Activity 3 guide p. 4).']],
    ['per6-st-lvp', 'r', 'guide:4', 'A large-volume parenteral holds more than:', ['100 mL', 'Stated in group five (Activity 3 guide p. 4).'], ['10 mL', 'The guide gives > 100 mL (Activity 3 guide p. 4).'], ['50 mL', 'The guide gives > 100 mL (Activity 3 guide p. 4).'], ['1 L', 'The guide gives > 100 mL (Activity 3 guide p. 4).']],
    ['per6-st-bio', 'r', 'guide:4', 'Products derived from living organisms or their products, used to prevent, treat or diagnose disease, are:', ['Biologics', 'Defined in group five (Activity 3 guide p. 4).'], ['Radiopharmaceuticals', 'Radiopharmaceuticals contain a radionuclide (Activity 3 guide p. 4).'], ['Special solutions', 'Special solutions are for the eye, irrigation, dialysis (Activity 3 guide p. 4).'], ['Parenterals', 'Parenterals are defined by injection (Activity 3 guide p. 4).']],
    ['per6-st-toxoid', 'r', 'guide:4', 'Tetanus toxoid gives which type of immunity?', ['Active', 'Vaccines and toxoids give active immunity (Activity 3 guide p. 4).'], ['Passive', 'Antitoxins and immune globulins give passive immunity (Activity 3 guide p. 4).'], ['None; it is a diagnostic', 'Toxoids give active immunity (Activity 3 guide p. 4).'], ['Both active and passive at once', 'Toxoids give active immunity (Activity 3 guide p. 4).']],
    ['per6-st-antitox', 'r', 'guide:4', 'An antitoxin is:', ['Antibodies against a toxin, giving passive immunity', 'Stated in the watch-out box (Activity 3 guide p. 4).'], ['An inactivated toxin, giving active immunity', 'That is a toxoid (Activity 3 guide p. 4).'], ['A live vaccine', 'Antitoxins are ready-made antibodies (Activity 3 guide p. 4).'], ['A radionuclide', 'Radionuclides are in radiopharmaceuticals (Activity 3 guide p. 4).']],
    ['per6-st-hrig', 'r', 'guide:4', 'Rabies immune globulin (HRIG) provides:', ['Passive immunity', 'Immune globulins give passive immunity (Activity 3 guide p. 4).'], ['Active immunity', 'Vaccines and toxoids give active immunity (Activity 3 guide p. 4).'], ['A dialysis solution', 'Dianeal is the dialysis example (Activity 3 guide p. 4).'], ['A radiolabel for imaging', 'Imaging agents are radiopharmaceuticals (Activity 3 guide p. 4).']],
    ['per6-st-dianeal', 'r', 'guide:4', 'Dianeal, used for peritoneal dialysis, belongs to which group?', ['Special solutions and suspensions', 'Listed there (Activity 3 guide p. 4).'], ['Parenterals', 'PNSS and D5LR are the IV fluid examples (Activity 3 guide p. 4).'], ['Biologics', 'Biologics come from living organisms (Activity 3 guide p. 4).'], ['Dispersed systems', 'Dispersed systems are liquids (Activity 3 guide p. 3).']]
  ]
};
