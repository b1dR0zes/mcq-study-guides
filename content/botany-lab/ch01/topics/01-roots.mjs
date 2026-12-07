/* 1.1 Exercise 10: the morphology and anatomy of roots. Source: lab discussion slides 7–19
 * (root systems 8–12, buttercup root 14, monocot/dicot tables 15–19); reviewer notes pp. 6–7 for root hairs. */
import { ICON } from '../../../../lib/figures-bot.mjs';

export default {
  slug: 'roots',
  number: '1.1',
  title: 'Exercise 10: Roots',
  pages: [7, 19],
  intro: { html: 'Two root systems: <b>fibrous</b> in monocots (onion) and <b>tap</b> in dicots. Inside, the dicot root has a <b>cross-shaped</b> vascular core and <b>no pith</b>; the monocot root has a <b>ring</b> of vascular tissue around a <b>small pith</b>.', page: [9, 16] },
  quick: [
    {
      type: 'figureGrid',
      id: 'root-systems',
      title: 'The two root systems',
      page: [8, 12],
      items: [
        { svg: ICON.fibrous, label: 'Fibrous root system', value: 'Monocot; e.g. onion (Allium cepa)' },
        { svg: ICON.taproot, label: 'Tap root system', value: 'Dicot; a primary root with lateral roots' }
      ],
      caption: 'Simplified drawings. The slides show onion (Allium cepa) and tawa-tawa (Euphorbia hirta), labelled with primary and lateral roots.'
    },
    {
      type: 'diagram',
      id: 'buttercup-root',
      art: 'rootcs',
      title: 'Dicot root cross-section: buttercup (Ranunculus sp.)',
      page: 14,
      caption: 'Simplified drawing. Labels follow the buttercup slide; root hairs are from the reviewer notes.',
      labels: {
        hair: '<b>Root hair</b>: outgrowth of the root epidermis',
        epi: '<b>Epidermis</b>',
        cortex: '<b>Cortex</b> (ground tissue): parenchyma cells',
        endo: '<b>Endodermis</b> with the <b>Casparian strip</b>',
        peri: '<b>Pericycle</b>',
        xylem: '<b>Xylem</b>: vessel elements, tracheids',
        phloem: '<b>Phloem</b>: sieve tube elements, companion cells'
      }
    },
    {
      type: 'table',
      id: 'root-layers',
      title: 'Labels to give on each root slide',
      page: [10, 14],
      columns: [{ label: 'Slide' }, { label: 'Labels', recall: true }],
      rows: [
        ['Monocot root xs', 'Epidermis, cortex, endodermis, pericycle, xylem, phloem, pith'],
        ['Dicot root xs', 'Root cortex, endodermis, pericycle, phloem, xylem'],
        ['Buttercup root (Ranunculus sp.)', 'Epidermis; cortex/ground tissue (parenchyma cells); endodermis with Casparian strip; pericycle; stele or vascular cylinder: xylem (vessel elements, tracheids) and phloem (sieve tube elements, companion cells)']
      ]
    },
    {
      type: 'table',
      id: 'root-compare',
      title: 'Monocot root or dicot root?',
      page: [16, 19],
      columns: [{ label: 'Feature' }, { label: 'Monocot root', recall: true }, { label: 'Dicot root', recall: true }],
      rows: [
        ['Root system', 'Fibrous', 'Tap'],
        ['Shape of vascular tissue', 'Ring (arranged in a circle)', 'Cross-shaped'],
        ['Endodermis', 'Present', 'Present'],
        ['Pith', 'Present, small', 'Absent'],
        ['Cortex', 'Present, thick', 'Present, thicker']
      ]
    },
    {
      type: 'table',
      id: 'md-other',
      title: 'Other monocot and dicot clues on the same table',
      page: 16,
      columns: [{ label: 'Feature' }, { label: 'Monocot', recall: true }, { label: 'Dicot', recall: true }],
      rows: [
        ['Cotyledons in the seed', '1', '2'],
        ['Leaf venation', 'Parallel', 'Netted'],
        ['Leaf type by mesophyll', 'Isobilateral', 'Dorsiventral']
      ]
    },
    {
      type: 'hook',
      items: ['Dicot root: <b>X marks the spot</b>. The xylem is a cross, and there is no room left for a pith.']
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Both monocot and dicot roots have an <b>endodermis</b>. Pith is the difference: small in the monocot root, <b>absent</b> in the dicot root.', page: 16 },
        { html: 'Dicot <b>root</b> = cross-shaped vascular core. Dicot <b>stem</b> = bundles in a ring. Do not mix them up.', page: 18 },
        { html: 'The Casparian strip belongs to the <b>endodermis</b>, not the pericycle.', page: 14 }
      ]
    },
    {
      type: 'booknote',
      html: 'Slide 14 also prints “epidermal cells, guard cells, trichomes” beside the buttercup root. That is the label of the young sunflower stem’s epidermis (slide 31). Learn the root by its own layers: epidermis, cortex, endodermis, pericycle, stele.',
      page: 14
    }
  ],
  full: [
    {
      id: 'systems',
      title: 'Root systems',
      page: [7, 12],
      groups: [
        ['Objectives', [['Identify the morphological variations of the monocot and eudicot roots, and describe the inner tissues comprising the root.', 7]]],
        ['Two systems', [['Fibrous root system: monocot. Example: onion (Allium cepa).', 9], ['Tap root system: dicot.', 12], ['The slides label primary roots and lateral roots on onion and tawa-tawa (Euphorbia hirta).', 8]]],
        ['Root hairs', [['Root hairs are specialized outgrowths of the root epidermis.', 'rev:6']]]
      ]
    },
    {
      id: 'anatomy',
      title: 'Inside the root',
      page: [10, 19],
      groups: [
        ['Buttercup root (Ranunculus sp.)', [['Epidermis; cortex or ground tissue of parenchyma cells.', 14], ['Endodermis with the Casparian strip, then the pericycle.', 14], ['Stele (vascular cylinder): xylem of vessel elements and tracheids; phloem of sieve tube elements and companion cells.', 14]]],
        ['Monocot root', [['Labels: epidermis, cortex, endodermis, pericycle, xylem, phloem, pith.', 10], ['Vascular tissue in a ring around a small pith; cortex thick.', 16]]],
        ['Dicot root', [['Vascular tissue cross-shaped; no pith; cortex thicker.', 16], ['Endodermis present, as in the monocot root.', 16]]]
      ]
    }
  ],
  summary: [
    'Fibrous root system = monocot (onion, Allium cepa). Tap root system = dicot.',
    'Buttercup root: epidermis, cortex (parenchyma), endodermis with Casparian strip, pericycle, stele (xylem: vessel elements, tracheids; phloem: sieve tube elements, companion cells).',
    'Monocot root: ring of vascular tissue, small pith. Dicot root: cross-shaped, no pith. Both have an endodermis.'
  ],
  rapid: [
    ['Root system of onion', 'fibrous (monocot)', 9],
    ['Root system of dicots', 'tap root system', 12],
    ['Layer with the Casparian strip', 'endodermis', 14],
    ['Cells of root xylem', 'vessel elements, tracheids', 14],
    ['Cells of root phloem', 'sieve tube elements, companion cells', 14],
    ['Shape of the dicot root’s vascular tissue', 'cross-shaped', 16],
    ['Pith of the dicot root', 'absent', 16],
    ['Pith of the monocot root', 'present, small', 16]
  ],
  questions: [
    ['blab1-rt-onion', 'r', 9, 'Onion (Allium cepa) has which type of root system?', ['Fibrous root system', 'The fibrous root system is the monocot type, shown with onion (slides 8–9).'], ['Tap root system', 'The tap root system is the dicot type (slide 12).'], ['A single primary root with no lateral roots', 'Onion has a fibrous system (slide 9).'], ['Cross-shaped root system', 'Cross-shaped describes the vascular tissue of the dicot root, not a root system (slide 16).']],
    ['blab1-rt-casp', 'r', 14, 'In the buttercup (Ranunculus sp.) root, the Casparian strip is found in the:', ['Endodermis', 'The slide labels the endodermis with the Casparian strip (slide 14).'], ['Pericycle', 'The pericycle lies just inside the endodermis (slide 14).'], ['Epidermis', 'The strip is in the endodermis (slide 14).'], ['Cortex parenchyma', 'The cortex is parenchyma cells; the strip is in the endodermis (slide 14).']],
    ['blab1-rt-xylem', 'r', 14, 'The xylem of the buttercup root is made of:', ['Vessel elements and tracheids', 'Stated on the buttercup slide (slide 14).'], ['Sieve tube elements and companion cells', 'Those make up the phloem (slide 14).'], ['Parenchyma cells only', 'Parenchyma cells make up the cortex (slide 14).'], ['Guard cells and trichomes', 'Those are epidermal structures (slide 31).']],
    ['blab1-rt-phloem', 'r', 14, 'Sieve tube elements and companion cells make up which tissue of the root?', ['Phloem', 'Stated on the buttercup slide (slide 14).'], ['Xylem', 'Root xylem is vessel elements and tracheids (slide 14).'], ['Endodermis', 'The endodermis carries the Casparian strip (slide 14).'], ['Cortex', 'The cortex is parenchyma cells (slide 14).']],
    ['blab1-rt-pith', 'u', 16, 'Which feature best separates a monocot root from a dicot root in cross-section?', ['The monocot root has a small pith; the dicot root has none', 'Pith: monocot root present and small, dicot root absent (slide 16).'], ['Only the monocot root has an endodermis', 'Both roots have an endodermis (slide 16).'], ['Only the dicot root has a cortex', 'Both have a cortex; the dicot cortex is thicker (slide 16).'], ['The dicot root has scattered vascular bundles', 'Scattered bundles describe the monocot stem (slide 15).']],
    ['blab1-rt-endo', 'u', 16, 'How does the endodermis compare in monocot and dicot roots?', ['It is present in both', 'The table marks the endodermis present in both roots (slide 16).'], ['It is present only in the monocot root', 'The dicot root has one too (slide 16).'], ['It is present only in the dicot root', 'The monocot root has one too (slide 16).'], ['It is absent in both and replaced by the pericycle', 'Both roots have an endodermis, with the pericycle inside it (slides 14, 16).']],
    ['blab1-rt-shape', 'u', 18, 'The vascular tissue of a dicot root differs from that of a dicot stem because in the root it is:', ['Cross-shaped, while the stem has bundles in a ring', 'Root: cross-shaped. Stem: ring (slide 18).'], ['In a ring, while the stem has a cross-shaped core', 'It is the other way round (slide 18).'], ['Scattered, while the stem has a ring', 'Scattered bundles belong to the monocot stem (slide 18).'], ['In a ring around a small pith', 'That is the monocot root (slide 16).']],
    ['blab1-rt-hair', 'u', 'rev:6', 'Root hairs are best described as:', ['Specialized outgrowths of the root epidermis', 'Stated in the tissue notes (Reviewer p. 6).'], ['Lateral roots that grow from the pericycle', 'Root hairs come from the epidermis (Reviewer p. 6).'], ['Cells of the endodermis with a Casparian strip', 'The Casparian strip is in the endodermis; root hairs are epidermal (Reviewer p. 6).'], ['Trichomes of the stem epidermis', 'Root hairs are on the root epidermis (Reviewer p. 6).']],
    ['blab1-rt-ap-ring', 'ap', 16, 'A root cross-section shows vascular tissue arranged in a ring around a small central pith. The root most likely belongs to a:', ['Monocot', 'A ring of vascular tissue with a small pith is the monocot root (slide 16).'], ['Dicot, because the vascular tissue is in a ring', 'The dicot root is cross-shaped with no pith (slide 16).'], ['Dicot, because it has an endodermis', 'Both roots have an endodermis (slide 16).'], ['Dicot, because it has a pith', 'The dicot root has no pith (slide 16).']],
    ['blab1-rt-ap-cross', 'ap', 16, 'A root cross-section shows cross-shaped vascular tissue and no pith. The same plant would most likely have:', ['Netted leaf venation and two cotyledons', 'These are dicot features on the same table (slide 16).'], ['Parallel leaf venation and one cotyledon', 'Those are monocot features (slide 16).'], ['A fibrous root system', 'Fibrous roots are monocot (slide 16).'], ['Isobilateral leaves', 'Isobilateral leaves are monocot; dicot leaves are dorsiventral (slide 16).']],
    ['blab1-rt-ap-fib', 'ap', 16, 'A plant has a fibrous root system. Which other feature would you expect it to have?', ['Parallel leaf venation', 'Fibrous roots and parallel venation are both monocot features (slide 16).'], ['Netted leaf venation', 'Netted venation is dicot (slide 16).'], ['Two cotyledons in the seed', 'Monocots have one cotyledon (slide 16).'], ['A root with cross-shaped vascular tissue and no pith', 'That is the dicot root (slide 16).']],
    ['blab1-rt-an-xs', 'an', 16, 'Two root cross-sections are compared. Root A has a cross-shaped xylem and no pith; root B has a ring of vascular tissue and a small pith. Which conclusion is correct?', ['A is a dicot root and B is a monocot root', 'Cross-shaped and no pith = dicot; ring with small pith = monocot (slide 16).'], ['A is a monocot root and B is a dicot root', 'The features are reversed (slide 16).'], ['Both are dicot roots, since both have an endodermis', 'Both monocot and dicot roots have an endodermis, so it does not decide (slide 16).'], ['B is a dicot stem, since its tissue is in a ring', 'Both are roots; a ring with a small pith in a root is monocot (slide 16).']]
  ]
};
