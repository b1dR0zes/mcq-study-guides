/* 6.5 Semisolids and transdermal systems. Source: Activity 3 study guide (group activity, condensed from Ansel), page 3 (group three) and page 5 (rapid recall).
 * The Canvas Module 6 welcome page lists transdermal patches under topical action; the guide says a TDDS is for systemic effect (source note, no quiz). */
import { PICON as ICON } from '../../../../lib/figures-persp.mjs';

export default {
  slug: 'semisolids',
  number: '6.5',
  title: 'Semisolids and transdermal systems',
  pages: 'guide:3',
  intro: { html: 'Applied to the <b>skin or mucous membranes</b>: ointments, creams and gels. <b>Patches</b> (TDDS) deliver drug through the skin into the blood.', page: 'guide:3' },
  quick: [
    {
      type: 'table',
      id: 'forms',
      title: 'Definitions and examples',
      page: 'guide:3',
      columns: [{ label: 'Dosage form' }, { label: 'Definition', recall: true }, { label: 'Commercial examples' }],
      rows: [
        ['Ointments', '<b>Greasy</b> semisolid preparations for external application to the skin or mucous membranes, medicated or not', 'Vaseline (petrolatum), Bactroban (mupirocin), Terramycin eye ointment, Whitfield’s ointment'],
        ['Creams', 'Semisolids of drug dissolved or dispersed in an <b>emulsion base</b>, usually oil-in-water. Lighter, easier to spread and wash off than ointments (“vanishing creams”)', 'Canesten cream (clotrimazole), Daktarin, Elica (mometasone), hydrocortisone cream'],
        ['Gels', 'Semisolid systems of small or large molecules in an <b>aqueous liquid made jelly-like</b> by a gelling agent (carbomer, CMC, tragacanth). Jellies = gels with more water. Single-phase (clear) vs two-phase (magma, e.g. Milk of Magnesia)', 'Voltaren Emulgel, Benzac AC (benzoyl peroxide), K-Y Jelly, lidocaine jelly'],
        ['Transdermal drug delivery systems (TDDS)', 'Patches that move drug from the skin surface, through its layers, into the <b>systemic circulation</b> at a controlled rate', 'Transderm Scōp (scopolamine, the first TDDS), Nicotinell / Nicorette patch, Duragesic (fentanyl), Nitro-Dur, Evra']
      ]
    },
    {
      type: 'table',
      id: 'bases',
      title: 'Ointment bases (4 types)',
      page: 'guide:3',
      columns: [{ label: 'No.' }, { label: 'Base type', recall: true }],
      rows: [
        ['1', 'Hydrocarbon (oleaginous): petrolatum / white ointment, the greasiest'],
        ['2', 'Absorption'],
        ['3', 'Water-removable'],
        ['4', 'Water-soluble']
      ]
    },
    {
      type: 'flow',
      id: 'tdds-layers',
      title: 'TDDS layers',
      page: 'guide:3',
      steps: [
        { title: 'Backing', text: 'Outer layer' },
        { title: 'Drug reservoir', text: 'Holds the drug' },
        { title: 'Rate-controlling membrane', text: 'Sets the release rate' },
        { title: 'Adhesive', text: 'Sticks to the skin' },
        { title: 'Release liner', text: 'Peeled off before use' }
      ]
    },
    {
      type: 'figureGrid',
      id: 'scale',
      title: 'Grease scale',
      page: 'guide:3',
      cols: 4,
      items: [
        { svg: ICON.tube, label: 'Ointment', value: 'Oily, greasiest' },
        { svg: ICON.tube, label: 'Cream', value: 'Emulsion' },
        { svg: ICON.drop, label: 'Gel', value: 'Watery jelly' },
        { svg: ICON.patch, label: 'Patch', value: 'Skin to blood' }
      ],
      caption: 'Simplified icons.'
    },
    {
      type: 'hook',
      items: ['Grease scale: <b>Ointment > Cream > Gel</b>. Ointment = oily, cream = emulsion, gel = watery jelly. Patch = “skin → blood”.']
    },
    {
      type: 'booknote',
      html: 'The guide says topical semisolids act locally and a TDDS is meant for <b>systemic</b> effect (page 3). The Canvas Module 6 welcome page lists transdermal patches with ointments and creams as giving drug action from <b>topical</b> administration sites.',
      page: 'guide:3'
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: '“Hydrocarbon base” = petrolatum / white ointment, the <b>greasiest</b> base.', page: 'guide:3' },
        { html: 'Transderm Scōp (scopolamine) was the <b>first TDDS</b> (1979).', page: 'guide:5' }
      ]
    }
  ],
  full: [
    {
      id: 'notes',
      title: 'Group three notes',
      page: 'guide:3',
      groups: [
        ['Ointments', [['Greasy semisolids for skin or mucous membranes, medicated or not. Four bases: hydrocarbon (oleaginous), absorption, water-removable, water-soluble.', 'guide:3']]],
        ['Creams', [['Drug in an emulsion base, usually o/w; lighter and easier to spread and wash off (“vanishing creams”).', 'guide:3']]],
        ['Gels', [['Aqueous liquid made jelly-like by carbomer, CMC or tragacanth. Jellies have more water. Single-phase (clear) or two-phase (magma).', 'guide:3']]],
        ['TDDS', [['Patches: skin surface, through its layers, into the systemic circulation at a controlled rate. Layers: backing, drug reservoir, rate-controlling membrane, adhesive, release liner. First TDDS: Transderm Scōp (1979).', 'guide:3']]]
      ]
    }
  ],
  summary: [
    'Ointment = greasy (4 bases; hydrocarbon greasiest). Cream = emulsion base, usually o/w, washable. Gel = aqueous liquid made jelly-like.',
    'TDDS = patch, skin to systemic circulation at a controlled rate; 5 layers from backing to release liner.',
    'First TDDS: Transderm Scōp (scopolamine), 1979.'
  ],
  rapid: [
    ['Greasy semisolid for skin or mucosa', 'Ointments', 'guide:5'],
    ['O/W emulsion semisolid, washable', 'Creams', 'guide:5'],
    ['Aqueous liquid made jelly-like', 'Gels', 'guide:5'],
    ['Patch: skin to systemic circulation', 'TDDS', 'guide:5'],
    ['First TDDS (1979)', 'Transderm Scōp', 'guide:5'],
    ['Vaseline', 'Ointment (hydrocarbon base)', 'guide:5'],
    ['Voltaren Emulgel', 'Gel', 'guide:5'],
    ['Nicotinell patch', 'TDDS', 'guide:5']
  ],
  questions: [
    ['per6-ss-oint', 'r', 'guide:3', 'Greasy semisolid preparations for external application to the skin or mucous membranes are:', ['Ointments', 'Defined in group three (Activity 3 guide p. 3).'], ['Creams', 'Creams use an emulsion base and are lighter (Activity 3 guide p. 3).'], ['Gels', 'Gels are aqueous and jelly-like (Activity 3 guide p. 3).'], ['Lotions', 'Lotions are dispersed systems (Activity 3 guide p. 3).']],
    ['per6-ss-cream', 'r', 'guide:3', 'Creams are usually based on which kind of emulsion?', ['Oil-in-water', 'Stated in group three (Activity 3 guide p. 3).'], ['Water-in-oil', 'The guide says usually oil-in-water (Activity 3 guide p. 3).'], ['No emulsion: a hydrocarbon base', 'Hydrocarbon is an ointment base (Activity 3 guide p. 3).'], ['No emulsion: a gelling agent', 'Gelling agents make gels (Activity 3 guide p. 3).']],
    ['per6-ss-gel', 'r', 'guide:3', 'Carbomer, CMC and tragacanth are used as:', ['Gelling agents', 'Listed for gels (Activity 3 guide p. 3).'], ['Suppository bases', 'Suppository bases are cocoa butter, PEG, glycerinated gelatin (Activity 3 guide p. 2).'], ['Emulsifiers for creams', 'The guide lists them as gelling agents (Activity 3 guide p. 3).'], ['Radionuclides', 'Radionuclides are in radiopharmaceuticals (Activity 3 guide p. 4).']],
    ['per6-ss-greasy', 'r', 'guide:3', 'Which ointment base is the greasiest?', ['Hydrocarbon (oleaginous)', 'Petrolatum / white ointment is the greasiest (Activity 3 guide p. 3).'], ['Water-soluble', 'The guide names hydrocarbon (Activity 3 guide p. 3).'], ['Water-removable', 'The guide names hydrocarbon (Activity 3 guide p. 3).'], ['Absorption', 'The guide names hydrocarbon (Activity 3 guide p. 3).']],
    ['per6-ss-tdds', 'r', 'guide:3', 'Patches that move drug from the skin surface into the systemic circulation at a controlled rate are:', ['Transdermal drug delivery systems', 'Defined in group three (Activity 3 guide p. 3).'], ['Ocular inserts', 'Ocular inserts go into the eye (Activity 3 guide p. 2).'], ['Creams', 'Creams are emulsion semisolids (Activity 3 guide p. 3).'], ['Sticks', 'Sticks are rod-shaped topical solids (Activity 3 guide p. 2).']],
    ['per6-ss-first', 'r', 'guide:5', 'The first transdermal drug delivery system (1979) was:', ['Transderm Scōp (scopolamine)', 'Listed under firsts (Activity 3 guide p. 5).'], ['Duragesic (fentanyl)', 'Duragesic is a TDDS example, not the first (Activity 3 guide p. 3).'], ['Nicotinell', 'Nicotinell is a TDDS example, not the first (Activity 3 guide p. 3).'], ['Humulin', 'Humulin is the first rDNA drug (Activity 3 guide p. 5).']],
    ['per6-ss-layer', 'r', 'guide:3', 'Which TDDS layer is removed before the patch is applied?', ['Release liner', 'The last of the five layers (Activity 3 guide p. 3).'], ['Backing', 'Backing is the outer layer (Activity 3 guide p. 3).'], ['Rate-controlling membrane', 'It controls the release rate (Activity 3 guide p. 3).'], ['Drug reservoir', 'It holds the drug (Activity 3 guide p. 3).']]
  ]
};
