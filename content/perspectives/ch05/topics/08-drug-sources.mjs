/* 5.8 Sources of new drugs and lead compounds. Source: Unit 5 Part 3 pages 11 (sources), 12 (COVID-19 vaccine links), 13–14 (plant sources), 15–16 (animal sources), 17–18 (lead compound), 19 (main reference). */
import { PICON as ICON } from '../../../../lib/figures-persp.mjs';

export default {
  slug: 'drug-sources',
  number: '5.8',
  title: 'Sources of new drugs and lead compounds',
  pages: 'partc:11-19',
  intro: { html: 'New drugs come from <b>natural sources</b> (e.g. plants), <b>laboratory synthesis</b> or <b>biotechnology</b>. Today research is more <b>targeted</b>: directed at an identified physiologic or metabolic process or biomolecular target of a disease.', page: 'partc:11' },
  quick: [
    {
      type: 'figureGrid',
      id: 'sources',
      title: 'Where new drugs come from',
      page: 'partc:11',
      cols: 3,
      items: [
        { svg: ICON.plant, label: 'Natural sources', value: 'e.g. plants' },
        { svg: ICON.flask, label: 'Synthesized in the laboratory', value: '' },
        { svg: ICON.dna, label: 'Biotechnology', value: '' }
      ],
      caption: 'Simplified icons. Some came by accident or serendipity; most from years of largely random synthetic work.'
    },
    {
      type: 'table',
      id: 'plants',
      title: 'Plant sources',
      page: 'partc:13-14',
      columns: [{ label: 'Drug' }, { label: 'Plant', recall: true }, { label: 'Use on the slide', recall: true }],
      rows: [
        ['Reserpine', '<i>Rauwolfia serpentina</i>', 'Tranquilizer and hypotensive agent'],
        ['Vinblastine and vincristine', '<i>Vinca rosea</i>', 'Certain cancers: acute leukemia, Hodgkin disease, lymphocytic lymphoma, others'],
        ['Paclitaxel (Taxol)', 'Pacific yew tree (extract)', 'Ovarian cancer']
      ]
    },
    {
      type: 'table',
      id: 'animals',
      title: 'Animal sources',
      page: 'partc:15-16',
      columns: [{ label: 'Product' }, { label: 'Source', recall: true }],
      rows: [
        ['Thyroid extract, insulin, pituitary hormone', 'Endocrine glands of cattle, sheep and swine'],
        ['Poliomyelitis vaccine', 'Cultures of renal monkey tissue'],
        ['Mumps and influenza vaccines', 'Fluids of chick embryo'],
        ['Rubella (German measles) vaccine', 'Duck embryo'],
        ['Smallpox vaccine', 'Skin of bovine calves inoculated with vaccinia virus']
      ]
    },
    {
      type: 'figureGrid',
      id: 'lead',
      title: 'Lead compound',
      page: 'partc:17-18',
      cols: 2,
      items: [
        { svg: ICON.atom, label: 'What it is', value: 'A prototype compound with a fundamental desired biologic or pharmacologic activity, but maybe not all desired features (potency, absorbability, solubility, low toxicity)' },
        { svg: ICON.flask, label: 'What the chemist does', value: 'Modifies its structure to gain the desired features and reduce the undesired ones' }
      ],
      caption: 'Simplified icons.'
    },
    {
      type: 'hook',
      items: ['Embryos: <b>chick</b> for mumps and flu (“chicks flu”), <b>duck</b> for rubella; <b>monkey</b> kidney for polio; <b>calf</b> skin for smallpox.']
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Rubella uses <b>duck</b> embryo; mumps and influenza use <b>chick</b> embryo.', page: 'partc:16' },
        { html: 'Paclitaxel is from the Pacific yew; vinblastine and vincristine are from <i>Vinca rosea</i>.', page: 'partc:13-14' }
      ]
    }
  ],
  full: [
    {
      id: 'origins',
      title: 'Sources',
      page: 'partc:11-12',
      groups: [
        ['Sources', [['Natural sources, laboratory synthesis, biotechnology; accident, serendipity, or years of synthetic work; now more targeted research.', 'partc:11']]],
        ['Example', [['COVID-19 vaccine (links to news and the Pfizer-BioNTech Phase 3 release).', 'partc:12']]]
      ]
    },
    {
      id: 'natural',
      title: 'Plant and animal sources',
      page: 'partc:13-16',
      groups: [
        ['Plants', [['Reserpine from <i>Rauwolfia serpentina</i>; vinblastine and vincristine from <i>Vinca rosea</i>.', 'partc:13'], ['Paclitaxel (Taxol) from the Pacific yew, for ovarian cancer.', 'partc:14']]],
        ['Animals', [['Hormones from endocrine glands of cattle, sheep and swine.', 'partc:15'], ['Serums, antitoxins and vaccines: polio (monkey renal tissue), mumps and influenza (chick embryo), rubella (duck embryo), smallpox (bovine calf skin, vaccinia virus).', 'partc:16']]]
      ]
    },
    {
      id: 'lead-notes',
      title: 'Lead compounds',
      page: 'partc:17-19',
      groups: [['Lead compound', [['Prototype with the desired activity; may lack potency, absorbability, solubility or low toxicity.', 'partc:17'], ['The medicinal chemist modifies the structure.', 'partc:18'], ['Main reference: Ansel’s Pharmaceutical Dosage Forms and Drug Delivery Systems, 10th edition.', 'partc:19']]]]
    }
  ],
  summary: [
    'Sources: natural (plants), laboratory synthesis, biotechnology; research now targeted.',
    'Plants: reserpine (Rauwolfia serpentina), vinblastine and vincristine (Vinca rosea), paclitaxel (Pacific yew).',
    'Animals: hormones (cattle, sheep, swine glands); polio (monkey kidney), mumps and flu (chick embryo), rubella (duck embryo), smallpox (calf skin).',
    'Lead compound: prototype with the desired activity, modified by the medicinal chemist.'
  ],
  rapid: [
    ['Source of reserpine', '<i>Rauwolfia serpentina</i>', 'partc:13'],
    ['Source of vinblastine and vincristine', '<i>Vinca rosea</i>', 'partc:13'],
    ['Source of paclitaxel (Taxol)', 'Pacific yew tree', 'partc:14'],
    ['Medium for rubella vaccine', 'Duck embryo', 'partc:16'],
    ['Lead compound', 'A prototype chemical compound with a fundamental desired biologic or pharmacologic activity', 'partc:17']
  ],
  questions: [
    ['per5-ds-reserp', 'r', 'partc:13', 'Reserpine, a tranquilizer and hypotensive agent, comes from:', ['<i>Rauwolfia serpentina</i>', 'Stated on the slide (Unit 5 Part 3 page 13).'], ['<i>Vinca rosea</i>', 'Vinca rosea gives vinblastine and vincristine (Unit 5 Part 3 page 13).'], ['Pacific yew', 'The Pacific yew gives paclitaxel (Unit 5 Part 3 page 14).'], ['Bovine calves', 'Calves are used for smallpox vaccine (Unit 5 Part 3 page 16).']],
    ['per5-ds-taxol', 'r', 'partc:14', 'Paclitaxel (Taxol), used in ovarian cancer, is prepared from:', ['An extract of the Pacific yew tree', 'Stated on the slide (Unit 5 Part 3 page 14).'], ['<i>Vinca rosea</i>', 'Vinca rosea gives vinblastine and vincristine (Unit 5 Part 3 page 13).'], ['<i>Rauwolfia serpentina</i>', 'That gives reserpine (Unit 5 Part 3 page 13).'], ['Chick embryo fluids', 'Those are for mumps and influenza vaccines (Unit 5 Part 3 page 16).']],
    ['per5-ds-rub', 'r', 'partc:16', 'The rubella (German measles) vaccine is prepared in:', ['Duck embryo', 'Stated on the slide (Unit 5 Part 3 page 16).'], ['Chick embryo fluids', 'Those are for mumps and influenza (Unit 5 Part 3 page 16).'], ['Renal monkey tissue cultures', 'Those are for polio vaccine (Unit 5 Part 3 page 16).'], ['Skin of bovine calves', 'That is for smallpox vaccine (Unit 5 Part 3 page 16).']],
    ['per5-ds-polio', 'r', 'partc:16', 'Poliomyelitis vaccine is prepared in:', ['Cultures of renal monkey tissue', 'Stated on the slide (Unit 5 Part 3 page 16).'], ['Duck embryo', 'That is for rubella (Unit 5 Part 3 page 16).'], ['Chick embryo fluids', 'Those are for mumps and influenza (Unit 5 Part 3 page 16).'], ['Endocrine glands of swine', 'Those give hormones (Unit 5 Part 3 page 15).']],
    ['per5-ds-lead', 'r', 'partc:17', 'A lead compound is:', ['A prototype compound with a fundamental desired biologic or pharmacologic activity', 'Stated on the slide (Unit 5 Part 3 page 17).'], ['The final marketed drug with all desired features', 'A lead may lack potency, solubility or low toxicity (Unit 5 Part 3 page 17).'], ['A drug that contains lead (Pb)', 'Not the slide’s meaning (Unit 5 Part 3 page 17).'], ['The first patient in a Phase 1 trial', 'Not the slide’s meaning (Unit 5 Part 3 page 17).']]
  ]
};
