/* 2.3 Exercise 15: floral reproductive taxonomic characters (gynoecium and androecium). Source: lab discussion slides 82–151
 * (ovary position 83, pistil types 84–85, indicators 86–87, placentation 89–91, pistil examples 92–125,
 * stamen number 126–136, cohesion 137–144, adhesion 145–150, pollen 151). */
import { ICON } from '../../../../lib/figures-bot.mjs';

export default {
  slug: 'floral-reproductive',
  number: '2.3',
  title: 'Exercise 15: Pistil and stamens',
  pages: [82, 151],
  intro: { html: 'Describe a pistil three ways: <b>ovary position</b> (superior, half-inferior, inferior), <b>pistil type</b> (simple, syncarpous, apocarpous) and <b>placentation</b> (axile, marginal, parietal, free-central, basal). Describe stamens three ways: <b>number</b>, <b>cohesion</b> (to each other) and <b>adhesion</b> (to other parts).', page: [83, 145] },
  quick: [
    {
      type: 'diagram',
      id: 'ovary-pos',
      art: 'ovarypos',
      title: 'Variation in the position of the ovary',
      page: [83, 112],
      caption: 'Simplified drawing.',
      labels: {
        hypo: '<b>Superior ovary</b> (hypogynous): sepals, petals and stamens attached <b>below</b> the ovary (lily, gumamela)',
        peri: '<b>Half-inferior</b> (perigynous): parts attached to the rim of the receptacle where the ovary is found (banaba)',
        epi: '<b>Inferior ovary</b> (epigynous): parts attached near the <b>top</b> of the ovary (orchid, guava)'
      }
    },
    {
      type: 'figureGrid',
      id: 'pistil-types',
      title: 'Types of pistil',
      page: [84, 124],
      items: [
        { svg: ICON.pMono, label: 'Simple (monocarpous)', value: 'Single ovary: avocado, bean' },
        { svg: ICON.pSyn, label: 'Compound: syncarpous', value: 'Fused carpels: gumamela' },
        { svg: ICON.pApo, label: 'Compound: apocarpous', value: 'Free carpels: guyabano, atis, rose' }
      ],
      caption: 'Simplified drawings.'
    },
    {
      type: 'table',
      id: 'pistil-table',
      title: 'Pistil type, locules and placentation',
      page: 85,
      columns: [{ label: 'Pistil type' }, { label: 'Carpels' }, { label: 'Locules', recall: true }, { label: 'Example', recall: true }, { label: 'Placentation', recall: true }],
      rows: [
        ['Monocarpous', '1 (always)', '1 (often)', 'Pea, okra', 'Marginal, basal'],
        ['Syncarpous, multilocular', '2+ (fused)', '2+ (= carpels)', 'Tomato, hibiscus', 'Axile'],
        ['Syncarpous, unilocular', '2+ (fused)', '1, due to loss of septa', 'Poppy (Papaver)', 'Parietal, free central'],
        ['Apocarpous', '2+ (separate)', 'Rose 5–20; strawberry many; Calotropis 2', 'Strawberry', 'Marginal, basal; each carpel forms its own fruitlet']
      ]
    },
    {
      type: 'table',
      id: 'indicators',
      title: 'Indicators: reading the pistil from locules and stigma',
      page: [86, 87],
      columns: [{ label: 'Locules' }, { label: 'Pistil', recall: true }, { label: 'Stigma and placentation', recall: true }],
      rows: [
        ['1', 'Simple', 'Single stigma; marginal placentation'],
        ['1', 'Syncarpous unilocular', 'Compound stigma (separate or lobed) or style; parietal placentation'],
        ['Many', 'Apocarpous', 'Separate carpels; marginal placentation'],
        ['Many', 'Syncarpous multilocular', 'Compound stigma (separate or lobed) or style; axile placentation']
      ]
    },
    {
      type: 'figureGrid',
      id: 'placentation',
      title: 'Types of placentation',
      page: [89, 125],
      items: [
        { svg: ICON.plAxile, label: 'Axile', value: 'Ovules on the central axis formed by fused carpels: gumamela' },
        { svg: ICON.plMarginal, label: 'Marginal', value: 'Ovules in rows near the margin: legumes, bean' },
        { svg: ICON.plParietal, label: 'Parietal', value: 'Ovules in rows on cohering margins: papaya' },
        { svg: ICON.plFree, label: 'Free-central', value: 'Ovules on the floral axis at the centre: primrose, bell pepper' },
        { svg: ICON.plBasal, label: 'Basal', value: 'A single ovule at the base: sunflower' }
      ],
      caption: 'Simplified drawings.'
    },
    {
      type: 'table',
      id: 'pistil-examples',
      title: 'Pistil morphology of the example plants',
      page: [92, 122],
      columns: [{ label: 'Plant' }, { label: 'Ovary position', recall: true }, { label: 'Pistil', recall: true }, { label: 'Placentation', recall: true }],
      rows: [
        ['Gumamela (Hibiscus rosa-sinensis)', 'Superior (hypogynous)', 'Syncarpous', 'Axile'],
        ['Orchid', 'Inferior (epigynous)', 'Syncarpous: trilocular or unilocular', 'Axile or parietal'],
        ['Guava (Psidium guajava)', 'Inferior (epigynous)', 'Syncarpous', 'Axile'],
        ['Bean (Phaseolus vulgaris)', 'Superior (hypogynous)', 'Simple', 'Marginal'],
        ['Sunflower (Helianthus annuus)', 'Inferior', 'Syncarpous', 'Basal'],
        ['Rose (Rosa sp.)', 'Inferior', 'Apocarpous', 'Basal'],
        ['Banaba (Lagerstroemia speciosa)', 'Half-inferior (perigynous)', 'Syncarpous', 'Axile'],
        ['Female papaya (Carica papaya)', 'Superior (hypogynous)', 'Syncarpous', 'Parietal'],
        ['Poinsettia (Euphorbia pulcherrima)', 'Superior', 'Syncarpous', 'Parietal'],
        ['Rain lily (Zephyranthes rosea)', 'Inferior', 'Syncarpous', 'Axile'],
        ['Katyobong (Datura metel)', 'Superior', 'Syncarpous', 'Axile'],
        ['Kapal-kapal (Calotropis gigantea)', 'Superior', 'Apocarpous', 'Parietal']
      ]
    },
    {
      type: 'table',
      id: 'stamen-number',
      title: 'Stamens: variation in number',
      page: [126, 136],
      columns: [{ label: 'Term' }, { label: 'Stamens', recall: true }, { label: 'Example', recall: true }],
      rows: [
        ['Monandrous', 'One', 'Poinsettia (Bauhinia monandra or other Euphorbia species also suggested)'],
        ['Diandrous', 'Two', 'Orchid'],
        ['Triandrous', 'Three', 'A monocot, or rain lily (Zephyranthes rosea)'],
        ['Synandrous', '5: four unite in pairs and 1 is free (2+2+1)', 'Squash'],
        ['Polyandrous', 'Many', 'Rose'],
        ['Didynamous', '4: two longer than the other two', 'Water bomb'],
        ['Tetradymous (as spelled on the slides)', '6: four taller in the inner whorl, two shorter in the outer', 'Cruciferae: cabbage, broccoli, bok choi']
      ]
    },
    {
      type: 'table',
      id: 'stamen-cohesion',
      title: 'Stamens: variation in cohesion',
      page: [137, 144],
      columns: [{ label: 'Term' }, { label: 'What is fused', recall: true }, { label: 'Example', recall: true }],
      rows: [
        ['Monadelphous', 'Filaments of all stamens in one bundle, forming the staminal tube', 'Gumamela'],
        ['Diadelphous', 'Filaments in two bundles', 'Bauhinia (or any Papilionaceae)'],
        ['Polydelphous', 'Stamens in several bundles or fascicles', 'Citrus (or any Rutaceae)'],
        ['Syngenesious', 'Anthers fused; filaments free', 'Helianthus annuus, Tridax procumbens'],
        ['Synandrous', 'Stamens fused throughout their length', 'Squash (Cucurbita)'],
        ['Polyandrous', 'Stamens free from one another', 'Ranunculus sp.']
      ]
    },
    {
      type: 'flow',
      id: 'cohesion-key',
      title: 'Cohesion key (slide 138)',
      page: 138,
      steps: [
        { title: 'Free', text: 'polyandrous' },
        { title: 'Fused by filaments only', text: 'adelphous: monadelphous, diadelphous, polyadelphous' },
        { title: 'Fused by anthers only', text: 'syngenesious' },
        { title: 'Fused by filaments and anthers', text: 'synandrous' }
      ]
    },
    {
      type: 'table',
      id: 'stamen-adhesion',
      title: 'Stamens: variation in adhesion',
      page: [145, 150],
      columns: [{ label: 'Term' }, { label: 'Stamens attached to', recall: true }, { label: 'Example', recall: true }],
      rows: [
        ['Epipetalous', 'Petals', 'Talong punay'],
        ['Episepalous', 'Sepals', '—'],
        ['Gynandrous', 'Gynoecium', 'Kapal-kapal'],
        ['Gynostegium', 'Stigma', 'Orchid']
      ]
    },
    {
      type: 'hook',
      items: ['<b>Adelph</b> = brother: filaments bundled like brothers. <b>Mon</b>o = 1 bundle, <b>di</b> = 2, <b>poly</b> = many.', '<b>Syn-gene-sious</b>: the <b>heads</b> (anthers) join while the legs (filaments) stay free.']
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: '<b>Superior</b> ovary: other parts attach <b>below</b> it. <b>Inferior</b>: they attach near its <b>top</b>.', page: 83 },
        { html: 'Apocarpous = <b>free</b> carpels; syncarpous = <b>fused</b> carpels.', page: 84 },
        { html: 'Orchid appears under diandrous (two stamens) and gynostegium (stamens adhere to the stigma).', page: [129, 149] }
      ]
    },
    {
      type: 'booknote',
      html: '<b>Synandrous</b> has two meanings on the slides: under number it is 5 stamens in a 2+2+1 pattern (slide 133); under cohesion it is stamens fused throughout their length (slide 143). Squash is the example for both. Read the question’s heading (number or cohesion).',
      page: [133, 143]
    },
    {
      type: 'booknote',
      html: 'Slide notes add doubts to some examples: sunflower is shown as diandrous with the note “any composite flower will do” (slides 129–130); the rain lily shown for triandrous “already has six stamens” (slide 131). The polyandrous (free stamens) example is Bauhinia purpurea on slide 137 but Ranunculus on slide 144. Kalachuchi (Plumeria rubra) is given as inferior, syncarpous, parietal (slide 122). Rose is given an inferior ovary (slide 109), but the lecture calls the rose perigynous (Lec Flowers slide 14). No quiz item rests on these.',
      page: [129, 144]
    }
  ],
  full: [
    {
      id: 'gynoecium',
      title: 'The gynoecium',
      page: [82, 125],
      groups: [
        ['Objectives', [['Describe the taxonomic characters of the gynoecium and of the androecium.', 82]]],
        ['Ovary position', [['Superior ovary (e.g. lily): sepals, petals and stamens are attached below the ovary. Inferior ovary: sepals, petals and stamens attached near the top of the ovary. Intermediate conditions: hypogynous, perigynous, epigynous flowers.', 83], ['Banaba: the other floral parts are attached to the rim of the receptacle where the ovary is found; perigynous, ovary half inferior.', 112]]],
        ['Types of pistil', [['Simple pistil: monocarpous. Compound pistil: made up of several pistils, fused (syncarpous) or free (apocarpous).', 84], ['Simple pistil: a single ovary; avocado.', 123], ['Apocarpous pistil: many ovaries or carpels in one flower; guyabano and atis.', 124]]],
        ['Placentation', [['Axile: ovules develop at the central axis formed by confluence of carpels; gumamela.', 89], ['Marginal: ovules develop in rows near the margin of the placenta; legumes, bean.', 89], ['Parietal: ovules develop in rows on cohering margins; papaya.', 89], ['Free-central: ovules attached on the floral axis at the centre of the ovary; primrose. Bell pepper is a good example.', 125], ['Basal: a single ovule at the base; sunflower or any composite.', 89]]]
      ]
    },
    {
      id: 'androecium',
      title: 'The androecium',
      page: [126, 151],
      groups: [
        ['Number', [['Monandrous (1): poinsettia. Diandrous (2): orchid. Triandrous (3): a monocot or rain lily. Synandrous (5, 2+2+1): squash. Polyandrous (many): rose. Didynamous (4, two longer): water bomb. Tetradymous (6, four taller inner, two shorter outer): Cruciferae.', 126]]],
        ['Cohesion', [['Monadelphous: one bundle, staminal tube; gumamela. Diadelphous: two bundles; Bauhinia or any Papilionaceae. Polydelphous: several bundles; Citrus or any Rutaceae.', 137], ['Syngenesious: anthers fused, filaments free; Helianthus annuus, Tridax procumbens. Synandrous: fused throughout their length; squash. Polyandrous: free from one another.', 137]]],
        ['Adhesion', [['Epipetalous: to petals, talong punay. Episepalous: to sepals. Gynandrous: to the gynoecium, kapal-kapal. Gynostegium: to the stigma, orchid.', 145], ['The pollen grain is shown last.', 151]]]
      ]
    }
  ],
  summary: [
    'Superior (hypogynous): parts below the ovary (lily, gumamela, bean, papaya). Inferior (epigynous): parts near its top (orchid, guava, sunflower). Half-inferior (perigynous): banaba.',
    'Simple = monocarpous (avocado, bean). Syncarpous = fused carpels. Apocarpous = free carpels (guyabano, atis), each forming its own fruitlet.',
    'Placentation: axile (gumamela), marginal (bean), parietal (papaya), free-central (primrose, bell pepper), basal (sunflower).',
    'Cohesion: monadelphous (gumamela), diadelphous (Bauhinia), polydelphous (Citrus), syngenesious (sunflower), synandrous (squash). Adhesion: epipetalous, episepalous, gynandrous (kapal-kapal), gynostegium (orchid).'
  ],
  rapid: [
    ['Ovary position of gumamela', 'superior (hypogynous)', 92],
    ['Ovary position of guava', 'inferior (epigynous)', 100],
    ['Ovary position of banaba', 'half-inferior (perigynous)', 112],
    ['Placentation of gumamela', 'axile', 89],
    ['Placentation of papaya', 'parietal', 89],
    ['Placentation of sunflower', 'basal', 89],
    ['Pistil of guyabano and atis', 'apocarpous', 124],
    ['Filaments in one bundle (staminal tube)', 'monadelphous', 139],
    ['Anthers fused, filaments free', 'syngenesious', 142],
    ['Stamens adhering to the stigma', 'gynostegium', 149]
  ],
  questions: [
    ['blab2-fr-axile', 'r', 89, 'Gumamela has which type of placentation?', ['Axile', 'Review the ovary of gumamela: it has an axile placentation (slides 89, 92).'], ['Marginal', 'Marginal is the bean and other legumes (slide 89).'], ['Parietal', 'Parietal is papaya (slide 89).'], ['Basal', 'Basal is sunflower (slide 89).']],
    ['blab2-fr-mona', 'r', 139, 'Filaments of all the stamens united in one bundle, forming a staminal tube, is called:', ['Monadelphous', 'Stated with gumamela as the example (slide 139).'], ['Diadelphous', 'Diadelphous filaments are in two bundles (slide 140).'], ['Syngenesious', 'Syngenesious stamens have fused anthers and free filaments (slide 142).'], ['Polyandrous', 'Polyandrous stamens are free from one another (slide 144).']],
    ['blab2-fr-didyn', 'r', 135, 'Four stamens, two longer than the other two, as in water bomb, are:', ['Didynamous', 'Stated in the number slides (slide 135).'], ['Diandrous', 'Diandrous is two stamens (slide 129).'], ['Tetradymous', 'That is 6 stamens, four taller and two shorter (slide 136).'], ['Diadelphous', 'Diadelphous is about filaments in two bundles (slide 140).']],
    ['blab2-fr-gynost', 'r', 149, 'Stamens that adhere to the stigma, as in the orchid, form a:', ['Gynostegium', 'Stated in the adhesion slides (slide 149).'], ['Staminal column', 'The staminal column is the monadelphous tube of gumamela (slides 45, 139).'], ['Epipetalous condition', 'Epipetalous stamens adhere to petals (slide 145).'], ['Polydelphous group', 'Polydelphous stamens are in several bundles (slide 141).']],
    ['blab2-fr-u-apo', 'u', 85, 'What happens to the carpels of an apocarpous pistil as the fruit forms?', ['Each carpel forms its own fruitlet', 'Stated in the pistil table (slide 85).'], ['They fuse into one multilocular ovary', 'Fused carpels are syncarpous (slide 84).'], ['They lose their septa and become unilocular', 'That is the syncarpous unilocular pistil (slide 85).'], ['They form a single ovary with one carpel', 'That is monocarpous (slide 85).']],
    ['blab2-fr-u-synge', 'u', 142, 'In syngenesious stamens, as in Helianthus annuus and Tridax procumbens:', ['The anthers are fused while the filaments remain free', 'Stated in the cohesion slides (slide 142).'], ['The filaments are fused while the anthers remain free', 'Fusion of filaments only is adelphous (slide 138).'], ['The stamens are fused throughout their length', 'That is synandrous (slide 143).'], ['The stamens adhere to the petals', 'That is epipetalous (slide 145).']],
    ['blab2-fr-u-superior', 'u', 83, 'A flower is described as having a superior ovary when:', ['Sepals, petals and stamens are attached below the ovary', 'Superior ovary (e.g. lily): parts attached below the ovary (slide 83).'], ['Sepals, petals and stamens are attached near the top of the ovary', 'That is an inferior ovary (slide 83).'], ['Floral parts are attached to the rim of a receptacle around the ovary', 'That is half-inferior, perigynous, as in banaba (slide 112).'], ['The ovary has free carpels', 'That describes an apocarpous pistil (slide 84).']],
    ['blab2-fr-u-basal', 'u', 89, 'Basal placentation, as in sunflower, means that:', ['A single ovule is found at the base', 'Stated in the placentation slide (slide 89).'], ['Ovules develop in rows near the margin', 'That is marginal (slide 89).'], ['Ovules are on a central axis from fused carpels', 'That is axile (slide 89).'], ['Ovules are on the floral axis at the centre of a one-chambered ovary', 'That is free-central (slide 89).']],
    ['blab2-fr-ap-axile', 'ap', 89, 'A cut ovary shows ovules attached along a central axis formed where the carpels meet. Which placentation is this, and which lab plant shows it?', ['Axile, as in gumamela', 'Axile: ovules at the central axis formed by confluence of carpels; gumamela (slide 89).'], ['Parietal, as in papaya', 'Parietal ovules are in rows on cohering margins (slide 89).'], ['Marginal, as in bean', 'Marginal ovules are in rows near the margin (slide 89).'], ['Basal, as in sunflower', 'Basal is a single ovule at the base (slide 89).']],
    ['blab2-fr-ap-dia', 'ap', 140, 'In a papilionaceous flower, the filaments are grouped into two bundles. The stamens are:', ['Diadelphous', 'Filaments in two bundles; Bauhinia or any Papilionaceae (slide 140).'], ['Monadelphous', 'Monadelphous is one bundle (slide 139).'], ['Polydelphous', 'Polydelphous is several bundles (slide 141).'], ['Didynamous', 'Didynamous is about stamen length (slide 135).']],
    ['blab2-fr-ap-mon', 'ap', 127, 'A flower has a single stamen, as in poinsettia. Its stamen number is:', ['Monandrous', 'One stamen; poinsettia (slide 127).'], ['Monadelphous', 'Monadelphous is about filaments in one bundle (slide 139).'], ['Diandrous', 'Diandrous is two stamens (slide 129).'], ['Polyandrous', 'Polyandrous is many stamens (slide 134).']],
    ['blab2-fr-an-simple', 'an', 86, 'An ovary has one locule, a single stigma, and ovules in rows near the margin. What pistil is it?', ['A simple pistil with marginal placentation', 'One locule with a single stigma and marginal placentation = simple (slides 86–87).'], ['A syncarpous unilocular pistil with parietal placentation', 'That has a compound stigma (slide 87).'], ['A syncarpous multilocular pistil with axile placentation', 'That has many locules (slide 87).'], ['An apocarpous pistil with many separate carpels', 'That has many locules (slide 86).']],
    ['blab2-fr-an-multi', 'an', 87, 'An ovary has several locules, a lobed compound stigma, and ovules on a central axis. Which pistil is indicated?', ['Syncarpous multilocular, with axile placentation', 'Many locules + compound stigma + axile = syncarpous multilocular (slide 87).'], ['Simple, with marginal placentation', 'A simple pistil has one locule and a single stigma (slide 87).'], ['Syncarpous unilocular, with parietal placentation', 'That has one locule (slide 87).'], ['Apocarpous, with marginal placentation', 'Apocarpous carpels are separate (slide 87).']],
    ['blab2-fr-sy-gumamela', 'sy', 92, 'Which full description of the gumamela flower’s reproductive parts is correct?', ['Superior (hypogynous) ovary, syncarpous pistil, axile placentation, monadelphous stamens', 'Gumamela pistil morphology and stamen cohesion (slides 92, 139).'], ['Inferior (epigynous) ovary, apocarpous pistil, basal placentation, syngenesious stamens', 'That mixes rose and sunflower features (slides 109, 142).'], ['Superior ovary, simple pistil, marginal placentation, diadelphous stamens', 'That is the bean pattern (slides 103, 140).'], ['Half-inferior ovary, syncarpous pistil, parietal placentation, polyandrous stamens', 'Gumamela is superior and axile (slide 92).']],
    ['blab2-fr-sy-guava', 'sy', 100, 'Guava (Psidium guajava) flower parts are attached above the ovary. Combining this with its pistil, the flower is best summarized as:', ['Inferior ovary (epigynous), syncarpous, axile', 'Stated on the guava slide (slide 100).'], ['Superior ovary (hypogynous), syncarpous, axile', 'Parts above the ovary make it inferior (slide 100).'], ['Inferior ovary (epigynous), apocarpous, basal', 'That is the rose (slide 109).'], ['Half-inferior ovary (perigynous), syncarpous, axile', 'That is banaba (slide 112).']],
    ['blab2-fr-ev-rose', 'ev', 109, 'A student records the rose (Rosa sp.) pistil as “syncarpous, with axile placentation”. The best judgment is:', ['Incorrect: the slides give rose as apocarpous, with basal placentation', 'Rose: apocarpous, basal (slide 109).'], ['Correct for both characters', 'The slides give apocarpous and basal (slide 109).'], ['Incorrect only in placentation, which is parietal', 'Rose placentation is basal, and its pistil is apocarpous (slide 109).'], ['Incorrect only in pistil type, which is simple', 'Rose is apocarpous, and its placentation is basal (slide 109).']],
    ['blab2-fr-ev-orchid', 'ev', 95, 'A reviewer states: “Every orchid ovary is trilocular with axile placentation.” Based on the slides, this claim is:', ['Too strong: the orchid is given as syncarpous, trilocular or unilocular, with axile or parietal placentation', 'Both options are listed for the orchid (slide 95).'], ['Correct: all orchids are trilocular and axile', 'The slide also lists unilocular and parietal (slide 95).'], ['Wrong: orchids have a superior, simple pistil', 'The orchid has an inferior, syncarpous ovary (slide 95).'], ['Wrong: orchids have apocarpous pistils with basal placentation', 'The orchid pistil is syncarpous (slide 95).']],
    ['blab2-fr-ev-lily', 'ev', 83, 'A student says that in a lily, the sepals, petals and stamens are attached near the top of the ovary. The best evaluation is:', ['Incorrect: lily is the example of a superior ovary, with parts attached below it', 'Superior ovary (e.g. lily): parts attached below the ovary (slide 83).'], ['Correct: lily has an inferior ovary', 'The slide gives lily as the superior example (slide 83).'], ['Correct: lily is half-inferior', 'Half-inferior is banaba (slide 112).'], ['Incorrect: lily has no sepals or petals', 'The definition names sepals, petals and stamens (slide 83).']]
  ]
};
