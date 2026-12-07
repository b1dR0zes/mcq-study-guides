/* 1.3 Exercise 12: the anatomy of the stem and distribution of secretory cells. Source: lab discussion slides 26–40
 * (corn 27–29, young sunflower 30–33, old Annona 34, monocot/dicot table 15 and 36, Pinus 37–38, Hevea 39–40);
 * reviewer notes pp. 3–4 (secretory cells) and p. 6 (cork). */

export default {
  slug: 'stem-anatomy',
  number: '1.3',
  title: 'Exercise 12: Stem anatomy and secretory cells',
  pages: [26, 40],
  intro: { html: 'Three stems to label: <b>corn</b> (monocot, scattered bundles), the <b>young sunflower</b> stem (dicot, bundles in a ring with vascular cambium) and the <b>old Annona</b> stem (bark and wood). Then two secretory structures: <b>resin canals</b> in Pinus and <b>latex tubes</b> in the rubber tree.', page: [27, 40] },
  quick: [
    {
      type: 'diagram',
      id: 'md-stems',
      art: 'stemcs',
      title: 'Dicot and monocot stems in cross-section',
      page: [15, 36],
      caption: 'Simplified drawing.',
      labels: {
        eu: '<b>Dicot stem</b> (young sunflower)',
        ring: 'Vascular bundles <b>arranged in a circle</b>',
        pith: '<b>Pith</b>: present, larger',
        cortex: '<b>Cortex</b>: thin, because the bundles lie at the periphery',
        mono: '<b>Monocot stem</b> (corn, Zea mays)',
        sc: 'Vascular bundles <b>scattered</b>'
      }
    },
    {
      type: 'table',
      id: 'stem-labels',
      title: 'Labels to give on each stem slide',
      page: [27, 34],
      columns: [{ label: 'Slide' }, { label: 'Labels', recall: true }],
      rows: [
        ['Corn stem xs (Zea mays), monocot', 'Epidermis; collenchyma cells; cortex/ground tissue of parenchyma cells; vascular bundle with phloem and xylem; sclerenchyma fiber'],
        ['Young dicot stem xs, sunflower (Helianthus annuus)', 'Epidermis (epidermal cells, guard cells, trichomes); cortex/ground tissue (sclerenchyma cells, parenchyma cells); stele: phloem, vascular cambium, xylem; pith (parenchyma cells)'],
        ['Old dicot stem xs (Annona squamosa)', 'Bark: cork, cork cambium, cortex, primary phloem, secondary phloem. Wood: vascular cambium, secondary xylem, primary xylem, parenchyma cells, pith']
      ]
    },
    {
      type: 'table',
      id: 'stem-compare',
      title: 'Monocot stem or dicot stem?',
      page: 15,
      columns: [{ label: 'Feature' }, { label: 'Monocot', recall: true }, { label: 'Dicot', recall: true }],
      rows: [
        ['Vascular bundles', 'Scattered', 'Arranged in a circle'],
        ['Cortex', 'Present, larger (all throughout)', 'Present, thin, because the bundles lie at the periphery'],
        ['Woody or herbaceous', 'Herbaceous', 'Either'],
        ['Secondary growth', 'No', 'Yes (shrubs and trees) or no (herbaceous)'],
        ['Floral parts', 'In 3s', 'In 4s or 5s']
      ]
    },
    {
      type: 'table',
      id: 'secretory',
      title: 'Secretory cells and structures',
      page: [37, 40],
      columns: [{ label: 'Structure' }, { label: 'What it is', recall: true }, { label: 'Slide to know', recall: true }],
      rows: [
        ['Resin canals (ducts)', 'Elongated, tube-like intercellular spaces in old stems, surrounded by epithelial cells that secrete resin (Reviewer p. 4)', 'Pinus stem, LS and XS'],
        ['Latex tubes (laticifers)', 'Elongated secretory cells in leaves and/or stems of plants that produce latex and rubber as secondary metabolites (Reviewer p. 4)', 'Stem LS of the rubber tree, Hevea brasiliensis'],
        ['Secretory ducts', 'Oil glands of epithelial cells; they break down at maturity and produce the lumen (Reviewer p. 4)', '—'],
        ['Glandular trichomes', 'Synthesize, store and secrete secondary metabolites (Reviewer p. 3)', '—'],
        ['Idioblasts', 'Isolated cells that differ from neighbouring tissues: excretory, tracheoid, sclerenchymatous, crystals (druses), styloids and raphides (Reviewer pp. 3–4)', '—']
      ]
    },
    {
      type: 'hook',
      items: ['<b>B</b>ark is the <b>B</b>ig outer wrap: cork, cork cambium, cortex, both phloems. Everything from the vascular cambium inward is wood.', '<b>P</b>inus = <b>P</b>itch (resin). <b>H</b>evea = <b>H</b>ose of latex.']
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'The <b>vascular cambium</b> sits between phloem and xylem in the young sunflower stem. The <b>cork cambium</b> is in the bark of the old stem.', page: [31, 34] },
        { html: 'Secondary phloem belongs to the <b>bark</b>; secondary xylem belongs to the <b>wood</b>.', page: 34 },
        { html: 'Corn is herbaceous with <b>no secondary growth</b>, so it forms no bark.', page: 15 }
      ]
    },
    {
      type: 'booknote',
      html: 'The monocot stem’s pith is unclear in the slides. The table on slide 15 gives it as absent, but the comparison tables on slides 18–19 say “cortex all over” and fill the pith cell for monocots. Do not rely on monocot stem pith as a test feature; use the scattered bundles.',
      page: 15
    }
  ],
  full: [
    {
      id: 'monocot',
      title: 'Monocot stem: corn',
      page: [26, 29],
      groups: [
        ['Objectives', [['Describe the anatomy of the dicot and monocot stem; identify modified cells, glands, tubes or ducts associated with the stem tissues; describe the functions of the stem tissues and modified cells.', 26]]],
        ['Corn stem xs (Zea mays)', [['Epidermis; collenchyma cells; cortex or ground tissue of parenchyma cells.', 28], ['Vascular bundles of phloem and xylem, scattered; the legend also shows sclerenchyma fiber and parenchyma.', 27]]]
      ]
    },
    {
      id: 'dicot',
      title: 'Dicot stems: young and old',
      page: [30, 36],
      groups: [
        ['Young dicot stem: sunflower (Helianthus annuus)', [['Epidermis: epidermal cells, guard cells, trichomes.', 31], ['Cortex or ground tissue: sclerenchyma cells and parenchyma cells.', 31], ['Stele: phloem, vascular cambium, xylem. Pith: parenchyma cells.', 31]]],
        ['Old dicot stem: Annona squamosa', [['Bark: cork, cork cambium, cortex, primary phloem, secondary phloem.', 34], ['Wood: vascular cambium, secondary xylem, primary xylem, parenchyma cells, pith.', 34], ['Cork tissue is the protective tissue of old stems: dead, suberized cells.', 'rev:6']]],
        ['Monocot or dicot', [['Monocot: bundles scattered, herbaceous, no secondary growth, floral parts in 3s.', 15], ['Dicot: bundles in a circle, cortex thin with bundles at the periphery, woody or herbaceous, secondary growth in shrubs and trees, floral parts in 4s or 5s.', 15]]]
      ]
    },
    {
      id: 'secretory-notes',
      title: 'Secretory cells',
      page: [37, 40],
      groups: [
        ['On the slides', [['Resin canals: Pinus stem, LS and XS.', 37], ['Latex tubes: LS of the stem of the rubber tree (Hevea brasiliensis).', 39]]],
        ['From the reviewer notes', [['Resin canals: elongated, tube-like intercellular spaces in old stems, surrounded by epithelial cells that secrete resin into the canals.', 'rev:4'], ['Laticifer: elongated secretory cell in the leaves and/or stems of plants that produce latex and rubber as secondary metabolites.', 'rev:4'], ['Secretory ducts: oil glands of epithelial cells that break down at maturity and produce the lumen.', 'rev:4'], ['Idioblasts: isolated cells that differ from neighbouring tissues. Excretory (store oil, lipids, tannins, mucilage, minerals), tracheoid (resemble tracheids), sclerenchymatous, crystals (druses), styloids and raphides.', 'rev:3-4'], ['Glandular trichomes synthesize, store and secrete secondary metabolites; non-glandular ones protect.', 'rev:3']]]
      ]
    }
  ],
  summary: [
    'Corn (monocot): epidermis, collenchyma, parenchyma ground tissue, scattered bundles of phloem and xylem.',
    'Young sunflower (dicot): epidermis, cortex, stele (phloem, vascular cambium, xylem), pith. Old Annona: bark (cork, cork cambium, cortex, primary and secondary phloem) and wood (vascular cambium, secondary and primary xylem, pith).',
    'Resin canals: Pinus stem. Latex tubes: rubber tree (Hevea brasiliensis).'
  ],
  rapid: [
    ['Monocot stem on the slides', 'corn, Zea mays', 27],
    ['Young dicot stem on the slides', 'sunflower, Helianthus annuus', 30],
    ['Old dicot stem on the slides', 'Annona squamosa', 34],
    ['Layer between phloem and xylem in the young dicot stem', 'vascular cambium', 31],
    ['Stem slide showing resin canals', 'Pinus', 37],
    ['Stem slide showing latex tubes', 'rubber tree, Hevea brasiliensis', 39],
    ['Bundle arrangement in the monocot stem', 'scattered', 15]
  ],
  questions: [
    ['blab1-sa-corn', 'r', 28, 'In the corn (Zea mays) stem cross-section, each vascular bundle contains:', ['Phloem and xylem', 'The labelled corn slide shows phloem and xylem in the bundle (slide 28).'], ['Cork and cork cambium', 'Those are in the bark of the old dicot stem (slide 34).'], ['Vascular cambium only', 'The vascular cambium is labelled in the sunflower stem (slide 31).'], ['Resin canals', 'Resin canals are shown in the Pinus stem (slide 37).']],
    ['blab1-sa-pinus', 'r', 37, 'Resin canals are shown in the stem of:', ['Pinus', 'Resin canals, LS and XS of the Pinus stem (slides 37–38).'], ['Hevea brasiliensis', 'The rubber tree shows latex tubes (slide 39).'], ['Zea mays', 'The corn slide shows scattered bundles (slide 28).'], ['Annona squamosa', 'Annona is the old dicot stem (slide 34).']],
    ['blab1-sa-hevea', 'r', 39, 'Latex tubes are shown in the longitudinal section of the stem of:', ['The rubber tree, Hevea brasiliensis', 'Stated on the latex tube slides (slides 39–40).'], ['Pinus', 'Pinus shows resin canals (slide 37).'], ['Sunflower, Helianthus annuus', 'Sunflower is the young dicot stem (slide 30).'], ['Corn, Zea mays', 'Corn is the monocot stem (slide 27).']],
    ['blab1-sa-epi', 'r', 31, 'In the young sunflower stem, the epidermis is labelled with:', ['Epidermal cells, guard cells and trichomes', 'Stated on the sunflower slide (slide 31).'], ['Cork and cork cambium', 'Those form the bark of the old stem (slide 34).'], ['Sclerenchyma and parenchyma cells', 'Those are the cortex labels (slide 31).'], ['Vascular cambium and xylem', 'Those are in the stele (slide 31).']],
    ['blab1-sa-cortex', 'u', 15, 'The cortex of a dicot stem is thin because:', ['The vascular bundles lie at the periphery', 'Stated in the monocot and dicot table (slide 15).'], ['The stem has no secondary growth', 'Dicot stems may have secondary growth (slide 15).'], ['The bundles are scattered through the ground tissue', 'Scattered bundles are monocot (slide 15).'], ['The pith is absent', 'The dicot stem has a pith (slide 15).']],
    ['blab1-sa-latex', 'u', 'rev:4', 'A laticifer is best described as:', ['An elongated secretory cell of plants that produce latex and rubber as secondary metabolites', 'Stated in the secretory cell notes (Reviewer p. 4).'], ['An intercellular space lined by epithelial cells that secrete resin', 'That is a resin canal (Reviewer p. 4).'], ['An isolated cell that resembles a tracheid', 'That is a tracheoid idioblast (Reviewer p. 3).'], ['An oil gland that breaks down to form a lumen', 'That is a secretory duct (Reviewer p. 4).']],
    ['blab1-sa-resin', 'u', 'rev:4', 'Resin reaches the resin canal because:', ['Epithelial cells around the canal secrete resin into it', 'Resin canals are surrounded by epithelial cells that secrete resin into the canals (Reviewer p. 4).'], ['Latex tubes empty into it', 'Latex tubes are a different structure (Reviewer p. 4).'], ['The vascular cambium produces it', 'The notes credit the epithelial cells (Reviewer p. 4).'], ['Tracheoid idioblasts conduct it', 'Tracheoids resemble water-conducting cells (Reviewer p. 3).']],
    ['blab1-sa-idio', 'u', 'rev:3', 'An idioblast is a cell that:', ['Is isolated and differs from the neighbouring tissue', 'Stated in the secretory cell notes (Reviewer p. 3).'], ['Forms the outer bark of old stems', 'That is cork (Reviewer p. 6).'], ['Lines the resin canal', 'Epithelial cells line resin canals (Reviewer p. 4).'], ['Conducts sugar through sieve elements', 'That is phloem, a complex tissue (Reviewer p. 7).']],
    ['blab1-sa-ap-scatter', 'ap', 15, 'A stem cross-section shows vascular bundles scattered through the ground tissue. The specimen is most likely:', ['A corn (Zea mays) stem', 'Scattered bundles mark the monocot stem; corn is the slide example (slides 15, 27).'], ['A young sunflower stem', 'Sunflower bundles are in a circle (slide 15).'], ['An old Annona squamosa stem', 'Annona shows bark and wood (slide 34).'], ['A buttercup root', 'The buttercup root has a central stele (slide 14).']],
    ['blab1-sa-ap-old', 'ap', 34, 'A stem cross-section shows cork on the outside, a cork cambium, and a wide band of secondary xylem. It is most likely:', ['An old dicot stem such as Annona squamosa', 'Bark and wood with secondary xylem mark the old dicot stem (slide 34).'], ['A young sunflower stem', 'The young stem has an epidermis, not cork (slide 31).'], ['A corn stem', 'Corn has no secondary growth (slide 15).'], ['A monocot root', 'The monocot root has a ring of vascular tissue and a small pith (slide 16).']],
    ['blab1-sa-ev-label', 'ev', 31, 'A student labels the layer between the phloem and the xylem of a young sunflower stem as the “cork cambium”. The best judgment is:', ['Incorrect: that layer is the vascular cambium; the cork cambium is in the bark of old stems', 'Vascular cambium in the young stele; cork cambium in the bark (slides 31, 34).'], ['Correct: the cork cambium lies between phloem and xylem', 'The slide labels it the vascular cambium (slide 31).'], ['Incorrect: that layer is the endodermis', 'The endodermis is labelled in the root (slide 14).'], ['Incorrect: that layer is the pith', 'The pith is at the centre (slide 31).']],
    ['blab1-sa-ev-slide', 'ev', 39, 'You must show the class a structure that carries latex in a stem. Which prepared slide is the best choice?', ['LS of the stem of the rubber tree, Hevea brasiliensis', 'Latex tubes are shown there (slides 39–40).'], ['XS of the Pinus stem', 'That shows resin canals (slide 38).'], ['XS of the corn stem', 'That shows scattered vascular bundles (slide 28).'], ['XS of the young sunflower stem', 'That shows epidermis, cortex, stele and pith (slide 31).']],
    ['blab1-sa-ev-corn', 'ev', 15, 'A classmate says a corn stem will build bark with cork and a cork cambium as it ages. The best evaluation is:', ['Not supported: monocot stems are herbaceous with no secondary growth; bark is seen in old dicot stems such as Annona', 'Monocot: no secondary growth; bark is in the old dicot stem (slides 15, 34).'], ['Supported: every stem forms bark with age', 'Monocot stems have no secondary growth (slide 15).'], ['Supported: corn is a woody monocot', 'The monocot stem is herbaceous (slide 15).'], ['Not supported: corn forms cork, but no cork cambium', 'No bark tissue is shown for corn (slides 15, 28).']],
    ['blab1-sa-ev-bark', 'ev', 34, 'Two students sort the tissues of an old Annona squamosa stem. Student A puts the secondary phloem in the bark. Student B puts it in the wood. Who is right?', ['Student A: secondary phloem is part of the bark', 'Bark: cork, cork cambium, cortex, primary and secondary phloem (slide 34).'], ['Student B: secondary phloem is part of the wood', 'The wood holds the secondary xylem, not phloem (slide 34).'], ['Student B, because the phloem lies inside the vascular cambium', 'Phloem is listed in the bark, outside the wood (slide 34).'], ['Student A, but only because the old stem has lost its cortex', 'The cortex is still listed in the bark (slide 34).']]
  ]
};
