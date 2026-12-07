/* 3.3 Exercise 19: taxonomy of medically important local plants. Source: lab discussion slides 260–263
 * (objectives 260, plant diversity tree 261, angiosperm class tree 262, Linnaean ladder 263); plant names from earlier
 * slides and the reviewer notes. The slides give no medicinal uses. */

export default {
  slug: 'taxonomy',
  number: '3.3',
  title: 'Exercise 19: Taxonomy of local plants',
  pages: [260, 263],
  intro: { html: 'The <b>Linnaean categories</b> run from the broadest group to the narrowest: <b>kingdom, phylum, class, order, family, genus, species</b>. The plant tree adds the key feature that defines each group: cuticle and stomata, then xylem and phloem, then pollen and seeds, then flowers and fruits.', page: [261, 263] },
  quick: [
    {
      type: 'table',
      id: 'ladder',
      title: 'The Linnaean ladder: the rose',
      page: 263,
      columns: [{ label: 'Category' }, { label: 'Taxon', recall: true }, { label: 'About how many species' }],
      rows: [
        ['Kingdom', 'Plantae (plants)', '280,000'],
        ['Phylum', 'Angiospermae (flowering plants)', '250,000'],
        ['Class', 'Dicotyledonae (dicots)', '235,000'],
        ['Order', 'Rosales (roses and their allies)', '18,000'],
        ['Family', 'Rosaceae (rose family)', '3,500'],
        ['Genus', 'Rosa', '500'],
        ['Species', 'Rosa gallica (moss rose)', '—']
      ]
    },
    {
      type: 'table',
      id: 'plant-groups',
      title: 'Plant diversity: the groups and what defines them',
      page: 261,
      columns: [{ label: 'Group' }, { label: 'Defining feature', recall: true }, { label: 'Members on the tree', recall: true }],
      rows: [
        ['Land plants', 'Cuticle and stomata', 'All the groups below'],
        ['Bryophytes', 'Land plants without xylem and phloem', 'Mosses, hornworts, liverworts'],
        ['Seedless vascular plants', 'Xylem and phloem, no pollen and seeds', 'True ferns, horsetails, whisk ferns, club mosses'],
        ['Gymnosperms (seed plants)', 'Pollen and seeds', 'Gnetophytes, conifers, ginkgos, cycads'],
        ['Angiosperms (flowering plants)', 'Flowers and fruits', 'See the class tree']
      ]
    },
    {
      type: 'table',
      id: 'classes',
      title: 'Branches of the flowering plants',
      page: 262,
      columns: [{ label: 'Branch' }, { label: 'Members', recall: true }],
      rows: [
        ['Eudicots', '—'],
        ['Monocots', '—'],
        ['Basal angiosperms', 'Magnolias and relatives, star anise and relatives, water lilies and relatives, Amborella']
      ]
    },
    {
      type: 'table',
      id: 'local-names',
      title: 'Local plants met in the lab: common and scientific names',
      page: 260,
      columns: [{ label: 'Common name' }, { label: 'Scientific name', recall: true }, { label: 'Where it appears' }],
      rows: [
        ['Tawa-tawa', 'Euphorbia hirta', 'Root systems (slide 8)'],
        ['Gumamela', 'Hibiscus rosa-sinensis', 'Model flower (slide 43)'],
        ['Guava', 'Psidium guajava', 'Inferior ovary (slide 100)'],
        ['Banaba', 'Lagerstroemia speciosa', 'Half-inferior ovary; capsule (slides 112, 252)'],
        ['Katyobong', 'Datura metel (Datura alba in Exercise 14)', 'Pistil (slide 119)'],
        ['Kapal-kapal', 'Calotropis gigantea', 'Apocarpous pistil; gynandrous stamens (slides 120, 148)'],
        ['Castor oil plant', 'Ricinus communis', 'Monoecious plant (slide 154)'],
        ['Sinaw-sinaw', 'Peperomia pellucida', 'Spike (slide 171)'],
        ['Santan', 'Ixora finlaysoniana', 'Cyme (slide 172)'],
        ['Anis', 'Foeniculum vulgare', 'Umbel (slide 172)'],
        ['Malunggay', 'Moringa oleifera', 'Panicle (slide 180); tripinnate leaf (Reviewer p. 9)'],
        ['Kumintang', 'Catharanthus roseus', 'Oval leaf (Reviewer p. 11)'],
        ['Panyawan or makabuhay', 'Tinospora crispa', 'Cordate leaf (Reviewer p. 12)']
      ]
    },
    {
      type: 'hook',
      items: ['Kingdom to species: <b>K</b>ing <b>P</b>hilip <b>C</b>ame <b>O</b>ver <b>F</b>or <b>G</b>reen <b>S</b>oup.', 'Plant tree in four steps: <b>skin</b> (cuticle, stomata), <b>pipes</b> (xylem, phloem), <b>seeds</b> (pollen, seeds), <b>flowers</b> (flowers, fruits).']
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'The first word of a scientific name is the <b>genus</b>: Rosa in Rosa gallica.', page: 263 },
        { html: 'Species numbers shrink at each step down the ladder: about 280,000 plants, 500 in the genus Rosa.', page: 263 },
        { html: 'Star anise sits with the <b>basal angiosperms</b>, not with the monocots or eudicots.', page: 262 }
      ]
    },
    {
      type: 'booknote',
      html: 'The exercise objectives ask you to identify and describe local <b>medicinal</b> plants of Cebu, but the slides and reviewer notes give <b>no medicinal uses</b>, and the lecture has no taxonomy deck. This page gives only the names and the classification the slides show. Check your own lab manual for the uses.',
      page: 260
    }
  ],
  full: [
    {
      id: 'objectives',
      title: 'Objectives',
      page: 260,
      groups: [
        ['Exercise 19', [['Classify some plants of the local flora of Cebu by the Linnaean hierarchical categories; identify and describe species of local medicinal plants.', 260]]]
      ]
    },
    {
      id: 'trees',
      title: 'Plant diversity and the hierarchy',
      page: [261, 263],
      groups: [
        ['Phylum: plant diversity', [['Land plants: cuticle and stomata. Vascular plants: xylem and phloem. Seed plants: pollen and seeds. Flowering plants: flowers and fruits.', 261], ['Bryophytes: mosses, hornworts, liverworts. Seedless vascular plants: true ferns, horsetails, whisk ferns, club mosses. Gymnosperms: gnetophytes, conifers, ginkgos, cycads. Angiosperms.', 261]]],
        ['Class', [['Flowers and fruits lead to eudicots, monocots, and the basal angiosperms: magnolias, star anise, water lilies and their relatives, and Amborella.', 262]]],
        ['Linnaean ladder', [['Kingdom Plantae (about 280,000 species); phylum Angiospermae (250,000); class Dicotyledonae (235,000); order Rosales (18,000); family Rosaceae (3,500); genus Rosa (500); species Rosa gallica, moss rose.', 263]]]
      ]
    }
  ],
  summary: [
    'Kingdom, phylum, class, order, family, genus, species. Rose: Plantae, Angiospermae, Dicotyledonae, Rosales, Rosaceae, Rosa, Rosa gallica.',
    'Land plants: cuticle and stomata. Vascular: xylem and phloem. Seed plants: pollen and seeds. Flowering plants: flowers and fruits.',
    'Bryophytes: mosses, hornworts, liverworts. Seedless vascular: ferns, horsetails, whisk ferns, club mosses. Gymnosperms: gnetophytes, conifers, ginkgos, cycads.'
  ],
  rapid: [
    ['Broadest Linnaean category', 'kingdom', 263],
    ['Family of the rose', 'Rosaceae', 263],
    ['Order of the rose', 'Rosales', 263],
    ['Feature that defines land plants', 'cuticle and stomata', 261],
    ['Feature that defines vascular plants', 'xylem and phloem', 261],
    ['Feature that defines seed plants', 'pollen and seeds', 261],
    ['Mosses, hornworts and liverworts', 'bryophytes', 261]
  ],
  questions: [
    ['blab3-tx-order', 'r', 263, 'Which list gives the Linnaean categories from broadest to narrowest?', ['Kingdom, phylum, class, order, family, genus, species', 'The ladder on the hierarchy slide (slide 263).'], ['Kingdom, class, phylum, family, order, species, genus', 'Phylum comes before class, and order before family (slide 263).'], ['Species, genus, family, order, class, phylum, kingdom', 'That runs narrowest to broadest (slide 263).'], ['Kingdom, phylum, order, class, genus, family, species', 'Class comes before order, and family before genus (slide 263).']],
    ['blab3-tx-family', 'r', 263, 'The rose, Rosa gallica, belongs to which family?', ['Rosaceae', 'Family Rosaceae, the rose family (slide 263).'], ['Rosales', 'Rosales is the order (slide 263).'], ['Dicotyledonae', 'Dicotyledonae is the class (slide 263).'], ['Angiospermae', 'Angiospermae is the phylum (slide 263).']],
    ['blab3-tx-seed', 'r', 261, 'On the plant diversity tree, seed plants are defined by:', ['Pollen and seeds', 'Seed plants: pollen and seeds (slide 261).'], ['Cuticle and stomata', 'Those define land plants (slide 261).'], ['Xylem and phloem', 'Those define vascular plants (slide 261).'], ['Flowers and fruits', 'Those define flowering plants (slide 261).']],
    ['blab3-tx-gymno', 'r', 261, 'Which group is made up of gnetophytes, conifers, ginkgos and cycads?', ['Gymnosperms', 'Stated on the plant diversity tree (slide 261).'], ['Bryophytes', 'Bryophytes are mosses, hornworts and liverworts (slide 261).'], ['Seedless vascular plants', 'Those are ferns, horsetails, whisk ferns and club mosses (slide 261).'], ['Basal angiosperms', 'Those are magnolias, star anise, water lilies and Amborella (slide 262).']],
    ['blab3-tx-bryo', 'r', 261, 'Mosses, hornworts and liverworts make up the:', ['Bryophytes', 'Stated on the plant diversity tree (slide 261).'], ['Seedless vascular plants', 'Those are ferns, horsetails, whisk ferns and club mosses (slide 261).'], ['Gymnosperms', 'Those are gnetophytes, conifers, ginkgos and cycads (slide 261).'], ['Basal angiosperms', 'Those are magnolias, star anise, water lilies and Amborella (slide 262).']],
    ['blab3-tx-u-count', 'u', 263, 'Moving down the ladder from kingdom Plantae to genus Rosa, the number of species in each group:', ['Falls, from about 280,000 to about 500', 'Species counts on the ladder (slide 263).'], ['Rises, from about 500 to about 280,000', 'The counts fall going down (slide 263).'], ['Stays the same at each level', 'Each level has a smaller count (slide 263).'], ['Is largest at the family level', 'The kingdom has the most (slide 263).']],
    ['blab3-tx-u-fern', 'u', 261, 'True ferns are placed with the seedless vascular plants because they have:', ['Xylem and phloem but no pollen and seeds', 'Vascular plants: xylem and phloem; seed plants add pollen and seeds (slide 261).'], ['Pollen and seeds but no flowers', 'That describes gymnosperms (slide 261).'], ['Flowers and fruits', 'Those define the angiosperms (slide 261).'], ['Cuticle and stomata only, with no xylem', 'That describes the bryophytes (slide 261).']],
    ['blab3-tx-ap-genus', 'ap', 263, 'In the name Hibiscus rosa-sinensis, which word names the genus?', ['Hibiscus', 'The first word is the genus, as Rosa in Rosa gallica (slides 43, 263).'], ['rosa-sinensis', 'The genus is the first word (slide 263).'], ['Rosa', 'Rosa is the genus of the rose (slide 263).'], ['Gumamela', 'Gumamela is the common name (slide 43).']],
    ['blab3-tx-ap-place', 'ap', 261, 'A plant has a cuticle, stomata, xylem and phloem, but makes no pollen or seeds. Where does it belong on the diversity tree?', ['Seedless vascular plants, with the true ferns', 'Xylem and phloem without pollen and seeds (slide 261).'], ['Bryophytes, with the mosses', 'Bryophytes branch off before xylem and phloem (slide 261).'], ['Gymnosperms, with the conifers', 'Gymnosperms have pollen and seeds (slide 261).'], ['Angiosperms', 'Angiosperms have flowers and fruits (slide 261).']],
    ['blab3-tx-ap-order', 'ap', 263, 'A plant is placed in the genus Rosa. According to the ladder, its order is:', ['Rosales', 'Genus Rosa sits in family Rosaceae, order Rosales (slide 263).'], ['Rosaceae', 'Rosaceae is the family (slide 263).'], ['Dicotyledonae', 'Dicotyledonae is the class (slide 263).'], ['Plantae', 'Plantae is the kingdom (slide 263).']],
    ['blab3-tx-an-conifer', 'an', 261, 'A conifer and a gumamela are compared on the diversity tree. Which statement is correct?', ['Both have pollen and seeds; only gumamela, an angiosperm, has flowers and fruits', 'Seed plants: pollen and seeds; flowering plants add flowers and fruits (slide 261).'], ['Only the conifer has xylem and phloem', 'Both are vascular seed plants (slide 261).'], ['The conifer has flowers but no seeds', 'Conifers are gymnosperms with pollen and seeds (slide 261).'], ['Gumamela is a bryophyte', 'Gumamela is a flowering plant (slides 43, 261).']],
    ['blab3-tx-an-moss', 'an', 261, 'What separates a moss from a true fern on the plant diversity tree?', ['The fern has xylem and phloem; the moss, a bryophyte, does not', 'Bryophytes branch before xylem and phloem appear (slide 261).'], ['The moss has pollen and seeds; the fern does not', 'Neither group has pollen and seeds (slide 261).'], ['The fern lacks cuticle and stomata', 'Cuticle and stomata define all land plants (slide 261).'], ['The moss has flowers and fruits', 'Flowers and fruits define angiosperms (slide 261).']],
    ['blab3-tx-an-basal', 'an', 262, 'Star anise and water lilies are flowering plants, yet they are placed with neither the monocots nor the eudicots. They belong to the:', ['Basal angiosperms', 'Magnolias, star anise, water lilies and Amborella are basal angiosperms (slide 262).'], ['Gymnosperms', 'Gymnosperms lack flowers and fruits (slide 261).'], ['Seedless vascular plants', 'Those have no seeds (slide 261).'], ['Bryophytes', 'Bryophytes have no xylem and phloem (slide 261).']]
  ]
};
