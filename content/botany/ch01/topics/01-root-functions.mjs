/* 1.1 What roots do. Source: Roots slides 5–6. */
export default {
  slug: 'root-functions',
  number: '1.1',
  title: 'What roots do',
  pages: [5, 6],
  intro: { html: 'Roots have two primary functions, <b>anchorage</b> and <b>absorption</b>. They also <b>store</b> food and <b>conduct</b> materials through their xylem and phloem.', page: 5 },
  quick: [
    {
      type: 'diagram',
      id: 'root-jobs',
      art: 'rootjobs',
      title: 'Four jobs of a root',
      page: [5, 6],
      caption: 'Simplified drawing of a taproot plant. Blue arrow: conduction up the root.',
      labels: {
        anchor: '<b>Anchorage</b>: holds the plant firmly in the soil',
        absorb: '<b>Absorption</b>: root hairs add surface area',
        store: '<b>Storage</b>: food kept for dormancy or scarcity',
        conduct: '<b>Conduction</b>: xylem and phloem carry materials'
      }
    },
    {
      type: 'table',
      id: 'functions-table',
      title: 'Primary and other functions',
      page: [5, 6],
      columns: [{ label: 'Function' }, { label: 'Group' }, { label: 'What the slide says', recall: true }],
      rows: [
        ['Anchorage', 'Primary', 'Anchors the plant firmly in the soil, giving stability against external forces'],
        ['Absorption', 'Primary', 'Root hairs, tiny extensions of root epidermal cells, greatly increase the surface area for absorption'],
        ['Storage', 'Also listed (slide 6)', 'Roots store nutrients that the plant uses during dormancy or when resources are scarce'],
        ['Conduction', 'Also listed (slide 6)', 'Carried out by the root’s vascular tissue, the xylem and phloem']
      ]
    },
    {
      type: 'hook',
      items: ['<b>A</b>nchor and <b>A</b>bsorb are the two primary “A” jobs; <b>S</b>tore and <b>C</b>onduct come next.']
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Only <b>anchorage</b> and <b>absorption</b> are labelled “Primary functions”. Storage and conduction are on the next slide.', page: [5, 6] },
        { html: 'Root hairs are extensions of <b>epidermal</b> cells, not separate roots.', page: 5 }
      ]
    }
  ],
  full: [
    {
      id: 'primary-functions',
      title: 'Primary functions',
      page: 5,
      groups: [
        ['Anchorage', ['Anchors the plant firmly in the soil, providing stability against external forces.']],
        ['Absorption', ['Done by root hairs: tiny extensions of root epidermal cells that greatly increase the root’s surface area for absorption.']]
      ]
    },
    {
      id: 'other-functions',
      title: 'Storage and conduction',
      page: 6,
      groups: [
        ['Storage', ['Roots serve as storage organs for nutrients that the plant can use during periods of dormancy or when resources are scarce.']],
        ['Conduction', ['Carried out by the vascular tissue in the root, specifically the xylem and phloem.']]
      ]
    }
  ],
  summary: [
    'Primary functions: anchorage (stability in the soil) and absorption (root hairs raise surface area).',
    'Roots also store nutrients for dormancy or scarcity and conduct materials through xylem and phloem.'
  ],
  rapid: [
    ['Two primary functions of roots', 'anchorage and absorption', 5],
    ['Structures that greatly increase absorptive surface area', 'root hairs', 5],
    ['When stored root nutrients are used', 'during dormancy or when resources are scarce', 6],
    ['Root tissues that carry out conduction', 'xylem and phloem (vascular tissue)', 6]
  ],
  questions: [
    ['bot1-fn-primary', 'r', 5, 'Which two are the primary functions of roots?', ['Anchorage and absorption', 'Both are listed as primary functions (slide 5).'], ['Storage and conduction', 'These appear on the next slide, not as the primary pair (slide 6).'], ['Photosynthesis and support', 'Neither is listed as a root function (slide 5).'], ['Reproduction and storage', 'The primary pair is anchorage and absorption (slide 5).']],
    ['bot1-fn-anchor', 'r', 5, 'What does anchorage give the plant?', ['Stability against external forces', 'Roots anchor the plant firmly in the soil (slide 5).'], ['More surface area for absorption', 'That is the job of root hairs (slide 5).'], ['Food during dormancy', 'That is storage (slide 6).'], ['Transport of sugars', 'That is conduction by phloem (slide 6).']],
    ['bot1-fn-hairs', 'r', 5, 'What are root hairs?', ['Tiny extensions of root epidermal cells', 'This is the slide’s definition (slide 5).'], ['Thin roots growing from the stem base', 'That describes fibrous roots (slide 8).'], ['Branches of the xylem', 'Root hairs come from epidermal cells (slide 5).'], ['Cells of the root cap', 'Root hairs come from epidermal cells (slide 5).']],
    ['bot1-fn-storage', 'r', 6, 'When does a plant use nutrients stored in its roots?', ['During dormancy or when resources are scarce', 'This is the slide’s reason for storage (slide 6).'], ['Only during flowering', 'The slide names dormancy and scarcity (slide 6).'], ['Only at night', 'The slide names dormancy and scarcity (slide 6).'], ['Only while the root is elongating', 'The slide names dormancy and scarcity (slide 6).']],
    ['bot1-fn-conduct', 'r', 6, 'Which tissues carry out conduction in the root?', ['Xylem and phloem', 'Conduction is done by the vascular tissue (slide 6).'], ['Epidermis and cortex', 'Conduction is done by the vascular tissue (slide 6).'], ['Root cap and columella', 'The cap protects and senses gravity (slide 18).'], ['Root hairs only', 'Root hairs absorb; xylem and phloem conduct (slides 5–6).']],
    ['bot1-h-hairs', 'ap', 5, 'During transplanting, most of a seedling’s root hairs are torn off. Which root function is hurt most right away?', ['Absorption', 'Root hairs greatly increase the surface area for absorption (slide 5).'], ['Anchorage', 'Anchorage is the job of the root system as a whole (slide 5).'], ['Storage', 'Storage is in the root’s tissues, not its hairs (slide 6).'], ['Conduction', 'Conduction is by the xylem and phloem (slide 6).']]
  ]
};
