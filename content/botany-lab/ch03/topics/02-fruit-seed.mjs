/* 3.2 Exercise 18: the fruit and seed. Source: lab discussion slides 186–259
 * (development 187–188, classification 192–196, aggregate 198–203, multiple 204–216, fruit parts 217 and 223,
 * true vs accessory 218–222, fleshy 224–228, dry indehiscent 229–236, dry dehiscent 237–244, texture key 248–253,
 * seeds 254–259). */
import { ICON } from '../../../../lib/figures-bot.mjs';

export default {
  slug: 'fruit-seed',
  number: '3.2',
  title: 'Exercise 18: Fruit and seed',
  pages: [186, 259],
  intro: { html: 'The <b>ovary</b> becomes the fruit and the <b>ovules</b> the seeds. Classify every fruit three ways: <b>origin</b> (simple, aggregate, multiple), <b>tissue</b> (true or accessory) and <b>texture</b> (fleshy, or dry and dehiscent or indehiscent), then name the specific type.', page: [188, 192] },
  quick: [
    {
      type: 'table',
      id: 'origin',
      title: 'Classification by origin',
      page: [192, 196],
      columns: [{ label: 'Type' }, { label: 'Origin', recall: true }, { label: 'Flowers' }, { label: 'Carpels' }, { label: 'Examples', recall: true }],
      rows: [
        ['Simple', 'Single ovary of one flower', '1', '1 (mono) or fused (sync)', 'Tomato, mango, pea'],
        ['Aggregate', 'Several carpels of one flower', '1', 'Many, separate (apo)', 'Strawberry, raspberry, atis'],
        ['Multiple', 'Ovaries of many flowers (an inflorescence: catkin, spadix)', 'Many', 'Many', 'Pineapple, jackfruit, mulberry']
      ]
    },
    {
      type: 'figureGrid',
      id: 'origin-tissue',
      title: 'Origin and tissue at a glance',
      page: [192, 218],
      items: [
        { svg: ICON.oSimple, label: 'Simple', value: 'One flower, single pistil' },
        { svg: ICON.oAggregate, label: 'Aggregate', value: 'One flower, many free carpels; fruitlets on one receptacle' },
        { svg: ICON.oMultiple, label: 'Multiple', value: 'Many flowers of an inflorescence' },
        { svg: ICON.tOrange, label: 'True', value: 'Orange: tissue from the ovary wall' },
        { svg: ICON.tApple, label: 'Accessory', value: 'Apple: flesh is the enlarged receptacle' }
      ],
      caption: 'Simplified drawings.'
    },
    {
      type: 'diagram',
      id: 'fruit-parts',
      art: 'drupe',
      title: 'Parts of a fruit',
      page: [217, 223],
      caption: 'Simplified drawing of the peach-like fruit on the slides.',
      labels: {
        exo: '<b>Exocarp</b>',
        meso: '<b>Mesocarp</b>',
        endo: '<b>Endocarp</b> (exocarp + mesocarp + endocarp = pericarp)',
        coat: '<b>Seed coat</b>',
        endosperm: '<b>Endosperm</b>',
        embryo: '<b>Embryo</b>'
      }
    },
    {
      type: 'figureGrid',
      id: 'fleshy',
      title: 'Fleshy fruits',
      page: 224,
      items: [
        { svg: ICON.fBerry, label: 'Berry (baccate)', value: 'Whole pericarp soft: tomato, grapes, banana' },
        { svg: ICON.fDrupe, label: 'Drupe', value: 'One seed in a stony endocarp: mango, almond, macadamia, walnut' },
        { svg: ICON.fPepo, label: 'Pepo', value: 'Hard rind, Cucurbitaceae: pumpkin, cucumber, watermelon' },
        { svg: ICON.fHesp, label: 'Hesperidium (citrocarp)', value: 'Leathery rind, juice sacs: orange, lemon, grapefruit' },
        { svg: ICON.fPome, label: 'Pome', value: 'Flesh from the receptacle: apple, pear' }
      ],
      caption: 'Simplified drawings.'
    },
    {
      type: 'table',
      id: 'dry',
      title: 'Dry fruits',
      page: [229, 250],
      columns: [{ label: 'Type' }, { label: 'Key feature', recall: true }, { label: 'Examples', recall: true }],
      rows: [
        ['Achene (indehiscent)', 'Small, one-seeded; seed attached to the pericarp at one point, easily separated', 'Sunflower, strawberry'],
        ['Samara (indehiscent)', 'Achene with a wing-like extension of the pericarp; wind dispersal', 'Narra'],
        ['Nut (indehiscent)', 'Hard, one-seeded, thick woody pericarp that does not split', 'Chestnut, coconut'],
        ['Caryopsis (indehiscent)', 'One-seeded; seed coat fused with the pericarp, inseparable; grasses and grains', 'Wheat, rice, corn'],
        ['Legume or pod (dehiscent)', 'One carpel; splits along two sutures (dorsal and ventral)', 'Pea, bean, tamarind, ipil-ipil'],
        ['Follicle (dehiscent)', 'One carpel; splits along one suture', 'Calachuchi, star anise'],
        ['Capsule (dehiscent)', 'Two or more fused carpels; opens by pores, slits or teeth', 'Cotton, okra, mahogany, banaba, Aristolochia']
      ]
    },
    {
      type: 'table',
      id: 'whole-class',
      title: 'Fruits classified three ways',
      page: [221, 252],
      columns: [{ label: 'Fruit' }, { label: 'Classification', recall: true }],
      rows: [
        ['Cherry', 'True, simple, fleshy drupe'],
        ['Blackberry', 'Accessory, aggregate of small fleshy drupes'],
        ['Strawberry', 'Accessory, aggregate of many dry indehiscent fruits (achenes on an enlarged receptacle)'],
        ['Pineapple', 'Accessory, multiple fruit formed by the fusion of many small fleshy berries'],
        ['Pea pod', 'True, simple, dehiscent dry fruit'],
        ['Hesperidium on slide 225', 'Simple, true, fleshy (citrocarp)'],
        ['Banaba (Lagerstroemia speciosa), slide 247', 'Simple, true, dry dehiscent capsule']
      ]
    },
    {
      type: 'diagram',
      id: 'dicot-seed',
      art: 'diseed',
      title: 'Dicot seed',
      page: 255,
      caption: 'Simplified drawing. The slide also sorts dicot seeds into cotylespermous and endospermous.',
      labels: {
        hilum: '<b>Hilum</b>',
        micro: '<b>Micropyle</b>',
        coat: '<b>Seed coat</b>',
        epi: '<b>Epicotyl</b>',
        hypo: '<b>Hypocotyl</b>',
        rad: '<b>Radicle</b>',
        cots: '<b>Cotyledons</b>'
      }
    },
    {
      type: 'diagram',
      id: 'monocot-seed',
      art: 'monoseed',
      title: 'Monocot seed (corn kernel)',
      page: [256, 257],
      caption: 'Simplified drawing.',
      labels: {
        coat: '<b>Seed coat + pericarp</b>',
        endo: '<b>Endosperm</b>',
        cot: '<b>Cotyledon</b>',
        coleop: '<b>Coleoptile</b>',
        epi: '<b>Epicotyl</b>',
        hypo: '<b>Hypocotyl</b>',
        rad: '<b>Radicle</b>',
        coleor: '<b>Coleorhiza</b>'
      }
    },
    {
      type: 'photos',
      id: 'fruit-photos',
      title: 'Recognize them',
      page: [197, 244],
      items: [
        { src: 'bot/fr-avocado.jpg', name: 'Avocado', note: 'Simple fruit' },
        { src: 'bot/fr-strawberry.jpg', name: 'Strawberry', note: 'Aggregate; accessory' },
        { src: 'bot/fr-guyabano.jpg', name: 'Guyabano', sci: 'Anona muricata', note: 'Aggregate' },
        { src: 'bot/fr-mulberry.jpg', name: 'Black mulberry', sci: 'Morus nigra', note: 'Multiple, from a catkin' },
        { src: 'bot/fr-almond.jpg', name: 'Almond', note: 'Drupe' },
        { src: 'bot/fr-macadamia.jpg', name: 'Macadamia', note: 'Drupe' },
        { src: 'bot/fr-walnut.jpg', name: 'Walnut', note: 'Drupe' },
        { src: 'bot/fr-narra.jpg', name: 'Narra', note: 'Samara' },
        { src: 'bot/fr-ipil.jpg', name: 'Ipil-ipil', note: 'Legume or pod' },
        { src: 'bot/fr-staranise.jpg', name: 'Star anise', note: 'Follicle' },
        { src: 'bot/fr-okra.jpg', name: 'Okra', note: 'Capsule' },
        { src: 'bot/fr-mahogany.jpg', name: 'Mahogany', note: 'Capsule' }
      ],
      caption: 'Photos from the lecture study guide.'
    },
    {
      type: 'hook',
      items: ['Pericarp from the outside in: <b>Ex</b>it, <b>Mes</b>s (the flesh), <b>End</b> (the stone).', 'Legume = <b>2</b> seams (pea pod opens like a book on both sides). Follicle = <b>1</b> seam.']
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: '<b>Origin</b> counts flowers and carpels; <b>tissue</b> asks whether the flesh is from the ovary (true) or other parts (accessory).', page: 192 },
        { html: 'Pepo: firm, tough wall, <b>no septae</b> (cucumber). Hesperidium: thick leathery rind with glands, <b>with septae</b> (citrus).', page: 248 },
        { html: 'Strawberry is both <b>aggregate</b> (one flower, many carpels) and <b>accessory</b> (flesh is the receptacle).', page: 222 },
        { html: 'Corn is a <b>caryopsis</b>: its seed coat is fused with the pericarp, so the kernel’s outer layer is “seed coat + pericarp”.', page: [229, 257] }
      ]
    },
    {
      type: 'booknote',
      html: 'Two named fruit forms appear only as photo captions: the lotus (Nelumbo) <b>pomarium</b>, an aggregate with fruitlets in a flat receptacle (slide 219), and the strawberry <b>glandetum</b>, fruitlets on the surface of an enlarged receptacle (slide 220). Calachuchi is printed “Plumieria acutifolia” on slide 253. Coconut is listed as a <b>nut</b> here (slides 229, 232) but as a <b>drupe</b> in the lecture (Lec Fruits slides 44, 50); no quiz item asks for it.',
      page: [219, 253]
    }
  ],
  full: [
    {
      id: 'development',
      title: 'Fruit development and classification',
      page: [186, 196],
      groups: [
        ['Objectives', [['Identify the types of fruits based on structural features, identify the structures characterizing each type, and describe the structures making up the seed.', 186]]],
        ['Development', [['Ovary becomes the fruit; ethylene and auxin are named.', 187], ['Ovules become seeds; the ovary becomes the fruit.', 188], ['Pistil drawing (stigma, style, locule); the pistil table; monocarpous, apocarpous and syncarpous carpels.', [189, 191]]]],
        ['Classification', [['Origin: simple (one flower, single pistil of one or fused carpels); aggregate (one flower with many separate carpels; each carpel becomes a fruitlet, clustered on one receptacle); multiple (an inflorescence: catkin, spadix).', 192], ['Tissue composition: flesh from the ovary (true) or from other parts (accessory). Texture: dry (dehiscent or indehiscent) or fleshy (drupe, berry, pepo, hesperidium, pome).', 192], ['Simple: tomato, mango, pea. Aggregate: strawberry, raspberry, atis. Multiple: pineapple, jackfruit, mulberry.', 193], ['Simple fruit from a single ovary (mango); compound fruit from several pistils: aggregate (atis) or multiple, from an inflorescence (pineapple).', 194], ['Simple: one ovary or carpel of a single flower. Aggregate: multiple separate carpels of a single flower. Multiple: spadix and catkin inflorescences.', 195], ['Chart examples. Simple: olive, cherry, peach, plum, coconut, grape, tomato, pepper, eggplant, apple, pear. Aggregate: blackberry, strawberry, raspberry, magnolia. Multiple: pineapple, fig.', 196]]]
      ]
    },
    {
      id: 'aggregate-multiple',
      title: 'Simple, aggregate and multiple fruits',
      page: [197, 216],
      groups: [
        ['Simple and aggregate', [['Simple fruit: avocado.', 197], ['The pulp of aggregate fruits is mainly the fleshy receptacle or perianth tissue supporting the cluster of fruitlets, each from a separate ovary of one flower.', 198], ['Aggregate photos; Anona muricata and Anona squamosa.', [199, 203]]]],
        ['Multiple', [['Inflorescences that become multiple fruits: spadix (Anthurium schlechtendalii), spike (pineapple, Ananas comosus).', [204, 207]], ['Multiple fruits develop from several flowers whose carpels stay together to resemble a single fruit. Sorosis: unit fruits are fleshy berries, later fused along a central axis.', [208, 211]], ['Zea mays, male and female.', [212, 214]], ['Catkin: Morus nigra.', [215, 216]]]]
      ]
    },
    {
      id: 'tissue-texture',
      title: 'Fruit parts, tissue and texture',
      page: [217, 253],
      groups: [
        ['Parts and tissue', [['Seed: endosperm, embryo, seed coat. Pericarp: endocarp, mesocarp, exocarp.', 217], ['True vs accessory: orange tissues develop from the ovary wall; apple flesh is an enlarged receptacle.', 218], ['Accessory: lotus pomarium; strawberry glandetum, achenes on a fleshy receptacle.', [219, 220]], ['Cherry: true, simple, fleshy drupe. Blackberry: accessory, aggregate of small fleshy drupes.', 221], ['Strawberry: accessory, aggregate of many dry indehiscent fruits. Pineapple: accessory, multiple of many small fleshy berries. Pea pod: true, simple, dehiscent dry fruit.', 222], ['Fruit parts repeated.', 223]]],
        ['Fleshy', [['Berry: entire pericarp soft; tomato, grapes, banana. Drupe: single seed in a hard stony endocarp; mango, almond, macadamia, walnut. Pepo: hard or leathery rind, Cucurbitaceae; pumpkin, cucumber, watermelon. Hesperidium: leathery rind, juice-filled vesicles, segmented; orange, lemon, grapefruit. Pome: edible part from the receptacle (hypanthium), parchment-like core; apple, pear.', 224], ['Hesperidium cut across: endocarp, mesocarp, exocarp; simple, true, fleshy (citrocarp).', 225], ['Drupes: almond, macadamia, walnut.', [226, 228]]]],
        ['Dry', [['Achene: sunflower, strawberry. Samara: narra. Nut: chestnut, coconut. Caryopsis: wheat, rice, corn.', 229], ['Photos: sunflower achene, narra samara, coconut, chestnut and oak nuts, rice and corn caryopses.', [230, 236]], ['Legume: one carpel, two sutures; pea, bean, tamarind, ipil-ipil. Follicle: one carpel, one suture; calachuchi, star anise. Capsule: two or more fused carpels; pores, slits or teeth; cotton, okra.', 237], ['Photos: ipil-ipil legume, calachuchi and star anise follicles, okra, mahogany and banaba capsules.', [238, 244]]]],
        ['Texture key and activity', [['Strawberry (Fragaria ananassa) and eggplant (Solanum melongena) shown.', 245], ['Activity: cut a fruit across; classify by origin, composition and texture; label exocarp, mesocarp, endocarp. Worked example: banaba (Lagerstroemia speciosa), simple, true, dry dehiscent capsule.', [246, 247]], ['Fleshy: berry (tomato), drupe (mango), pepo (no septae; melon, cucumber), hesperidium (thick leathery rind with glands, with septae; citrus), pome (thickened receptacle around a parchment-like carpel; apple).', 248], ['Indehiscent dry: achene (sunflower), samara (narra), nut, caryopsis (ovary wall united with the seed; rice).', 249], ['Dehiscent dry: legume (two sutures; ipil-ipil), follicle (one suture; calachuchi), capsule (compound ovary; Aristolochia).', 250], ['Aristolochia elegans; banaba (Lagerstroemia speciosa); calachuchi.', [251, 253]]]]
      ]
    },
    {
      id: 'seeds',
      title: 'Seeds',
      page: [254, 259],
      groups: [
        ['Parts', [['Bean seed (dicot): embryo of epicotyl, hypocotyl, radicle, cotyledon; seed coat. Corn seed (monocot): endosperm, embryo.', 254], ['Dicot seed: hilum, micropyle, seed coat, epicotyl, hypocotyl, radicle, cotyledons; cotylespermous or endospermous.', 255], ['Monocot seed (corn kernel): seed coat, endosperm, embryo; seed coat + pericarp, cotyledon, coleoptile, epicotyl, hypocotyl, radicle, coleorhiza.', [256, 257]]]],
        ['Germination', [['Plant growth begins with seed germination.', 258], ['Eudicots: two cotyledons (seed leaves of the embryo). Monocots: one cotyledon.', 259]]]
      ]
    }
  ],
  summary: [
    'Ovary becomes fruit; ovules become seeds. Origin: simple (one flower, one pistil), aggregate (one flower, free carpels), multiple (inflorescence).',
    'True: flesh from the ovary (orange). Accessory: flesh from other parts (apple receptacle; strawberry; pineapple).',
    'Fleshy: berry, drupe, pepo, hesperidium, pome. Dry indehiscent: achene, samara, nut, caryopsis. Dry dehiscent: legume (2 sutures), follicle (1), capsule.',
    'Pericarp: exocarp, mesocarp, endocarp. Dicot seed: hilum, micropyle, epicotyl, hypocotyl, radicle, cotyledons. Corn kernel: seed coat + pericarp, endosperm, coleoptile, coleorhiza.'
  ],
  rapid: [
    ['The ovary becomes the…', 'fruit', 188],
    ['Fruit from one flower with many separate carpels', 'aggregate', 192],
    ['Three layers of the pericarp', 'exocarp, mesocarp, endocarp', 217],
    ['Apple flesh comes from the…', 'enlarged receptacle', 218],
    ['Fleshy fruit with a stony endocarp', 'drupe', 224],
    ['Winged one-seeded fruit (narra)', 'samara', 229],
    ['Dry fruit splitting along two sutures', 'legume (pod)', 237],
    ['Dry fruit splitting along one suture', 'follicle', 237],
    ['Seed coat fused with the pericarp', 'caryopsis', 229],
    ['Cotyledons in a eudicot seed', 'two', 259]
  ],
  questions: [
    ['blab3-fs-ovary', 'r', 188, 'During fruit development, the ovules and the ovary become:', ['The seeds and the fruit', 'Ovules → seed; ovary → fruit (slide 188).'], ['The fruit and the seeds', 'The ovary becomes the fruit (slide 188).'], ['The pericarp and the receptacle', 'The ovary wall gives the pericarp; ovules give seeds (slides 188, 217).'], ['The embryo and the endosperm', 'Those are parts of the seed (slide 217).']],
    ['blab3-fs-layers', 'r', 217, 'The three layers of the pericarp, from outside in, are:', ['Exocarp, mesocarp, endocarp', 'Pericarp labels (slide 217).'], ['Seed coat, endosperm, embryo', 'Those are seed parts (slide 217).'], ['Endocarp, mesocarp, exocarp', 'That order is inside out (slide 217).'], ['Epicotyl, hypocotyl, radicle', 'Those are parts of the embryo (slide 255).']],
    ['blab3-fs-samara', 'r', 231, 'Narra fruit is an example of a:', ['Samara', 'Samara: winged pericarp, wind dispersal; narra (slides 229, 231).'], ['Legume', 'Legume examples are pea, bean, tamarind, ipil-ipil (slide 237).'], ['Follicle', 'Follicle examples are calachuchi and star anise (slide 237).'], ['Caryopsis', 'Caryopsis examples are wheat, rice and corn (slide 229).']],
    ['blab3-fs-caryopsis', 'r', 229, 'Wheat, rice and corn fruits are:', ['Caryopses', 'Stated in the dry indehiscent table (slide 229).'], ['Achenes', 'Achene examples are sunflower and strawberry (slide 229).'], ['Nuts', 'Nut examples are chestnut and coconut (slide 229).'], ['Capsules', 'Capsule examples are cotton and okra (slide 237).']],
    ['blab3-fs-hesp', 'r', 224, 'Orange, lemon and grapefruit are examples of a:', ['Hesperidium', 'Stated in the fleshy fruit table (slide 224).'], ['Pepo', 'Pepo examples are pumpkin, cucumber, watermelon (slide 224).'], ['Pome', 'Pome examples are apple and pear (slide 224).'], ['Drupe', 'Drupe examples are mango, almond, macadamia, walnut (slide 224).']],
    ['blab3-fs-eudicot', 'r', 259, 'A eudicot seed has how many cotyledons?', ['Two', 'In seeds, two cotyledons (slide 259).'], ['One', 'One cotyledon is the monocot (slide 259).'], ['None', 'The slide gives two (slide 259).'], ['Many', 'The slide gives two (slide 259).']],
    ['blab3-fs-u-agg', 'u', 192, 'What makes a fruit aggregate rather than multiple?', ['It comes from one flower with many separate carpels, not from many flowers', 'Aggregate: single flower, many free carpels; multiple: an inflorescence (slide 192).'], ['It comes from many flowers of an inflorescence', 'That is a multiple fruit (slide 192).'], ['Its flesh comes from the ovary wall', 'That makes a fruit true, a separate character (slide 192).'], ['It is dry and splits open', 'Texture is a separate character (slide 192).']],
    ['blab3-fs-u-acc', 'u', 218, 'Apple is called an accessory fruit because:', ['Its flesh is an enlarged receptacle, not the ovary wall', 'The flesh of an apple is an enlarged receptacle (slide 218).'], ['It comes from many flowers', 'That would make it multiple (slide 193).'], ['It has a stony endocarp', 'That describes a drupe (slide 224).'], ['It splits along one suture', 'That describes a follicle (slide 237).']],
    ['blab3-fs-u-leg', 'u', 237, 'A legume differs from a follicle in that a legume:', ['Splits along two sutures; a follicle along one', 'Legume: dorsal and ventral sutures; follicle: one suture (slide 237).'], ['Comes from two or more fused carpels', 'That is a capsule (slide 237).'], ['Does not open at maturity', 'Both legume and follicle are dehiscent (slide 237).'], ['Has its seed coat fused to the pericarp', 'That is a caryopsis (slide 229).']],
    ['blab3-fs-u-pome', 'u', 224, 'In a pome such as apple or pear, the true ovary forms:', ['The parchment-like core', 'The true ovary forms the core; the edible part is the receptacle (slide 224).'], ['The juicy edible flesh', 'The edible part is from the receptacle (hypanthium) (slide 224).'], ['The leathery rind', 'A leathery rind is the hesperidium (slide 224).'], ['The hard stony endocarp around one seed', 'That is a drupe (slide 224).']],
    ['blab3-fs-ap-drupe', 'ap', 224, 'A cut fruit shows a thin skin, a fleshy middle layer and a hard stony layer around a single seed. It is a:', ['Drupe, like mango', 'Thin exocarp, fleshy mesocarp, stony endocarp, single seed (slide 224).'], ['Berry, like tomato', 'A berry has the entire pericarp soft, usually many seeds (slide 224).'], ['Pepo, like cucumber', 'A pepo has a hard rind and many seeds (slide 224).'], ['Pome, like apple', 'A pome’s flesh is the receptacle around a parchment-like core (slide 224).']],
    ['blab3-fs-ap-follicle', 'ap', 240, 'A dry fruit from a single carpel splits open along one suture only. It is classified like:', ['Star anise, a follicle', 'Follicle: one carpel, one suture; star anise (slides 237, 240).'], ['Ipil-ipil, a legume', 'A legume splits along two sutures (slide 237).'], ['Okra, a capsule', 'A capsule is from two or more fused carpels (slide 237).'], ['Narra, a samara', 'A samara is indehiscent and winged (slide 229).']],
    ['blab3-fs-ap-multi', 'ap', 193, 'A fruit forms from the ovaries of many flowers of one inflorescence. By origin, it is classified like:', ['Pineapple, a multiple fruit', 'Multiple: ovaries of many flowers; pineapple, jackfruit, mulberry (slide 193).'], ['Strawberry, an aggregate fruit', 'Aggregate: several carpels of one flower (slide 193).'], ['Mango, a simple fruit', 'Simple: single ovary of one flower (slide 193).'], ['Atis, an aggregate fruit', 'Atis is aggregate, from one flower (slide 193).']],
    ['blab3-fs-an-straw', 'an', 222, 'Comparing a cherry and a strawberry, which statement is correct?', ['Cherry is a true, simple, fleshy drupe; strawberry is an accessory aggregate of dry indehiscent fruits', 'Slide captions for both fruits (slides 221–222).'], ['Both are true, simple, fleshy fruits', 'Strawberry is accessory and aggregate (slide 222).'], ['Cherry is accessory; strawberry is true', 'Cherry is true; strawberry is accessory (slides 221–222).'], ['Strawberry is a multiple fruit from many flowers', 'Strawberry is aggregate, from one flower (slides 193, 222).']],
    ['blab3-fs-an-pepo', 'an', 248, 'A cucumber and a lemon are both berry-like. Which feature separates them?', ['The cucumber (pepo) has a firm wall and no septae; the lemon (hesperidium) has a leathery rind with glands and septae', 'Pepo: no septae; hesperidium: with septae (slides 224, 248).'], ['The cucumber is dry; the lemon is fleshy', 'Both are fleshy (slide 224).'], ['The cucumber comes from many flowers', 'Pepo is a type of berry from one ovary (slide 224).'], ['The lemon’s flesh comes from the receptacle', 'Receptacle flesh is the pome (slide 224).']],
    ['blab3-fs-an-corn', 'an', 257, 'Why is the outer layer of a corn kernel labelled “seed coat + pericarp”?', ['Corn is a caryopsis, whose seed coat is fused with the pericarp', 'Caryopsis: seed coat fused with the pericarp (slides 229, 257).'], ['Corn is an achene, whose seed is attached at one point', 'An achene’s seed separates easily (slide 229).'], ['Corn is a legume that opened along two sutures', 'Corn is listed under caryopsis (slide 229).'], ['The corn kernel is an accessory fruit made from the receptacle', 'The label refers to a seed coat fused to the pericarp (slide 257).']],
    ['blab3-fs-sy-pea', 'sy', 222, 'Classify a pea pod by tissue, origin and texture.', ['True, simple, dry dehiscent (a legume)', 'Pea pod: true, simple, dehiscent dry fruit; pea is a legume (slides 222, 237).'], ['Accessory, aggregate, dry indehiscent (achenes)', 'That is the strawberry (slide 222).'], ['True, multiple, fleshy (berries)', 'Pea is simple (slide 193).'], ['Accessory, simple, fleshy (pome)', 'Pome is apple and pear (slide 224).']],
    ['blab3-fs-sy-pine', 'sy', 222, 'Which full classification of pineapple matches the slides?', ['Accessory; multiple; formed by the fusion of many small fleshy berries', 'Pineapple caption (slide 222).'], ['True; simple; fleshy drupe', 'That is the cherry (slide 221).'], ['Accessory; aggregate of dry indehiscent fruits', 'That is the strawberry (slide 222).'], ['True; aggregate of small fleshy drupes', 'Blackberry is the aggregate of drupes, and it is accessory (slide 221).']],
    ['blab3-fs-ev-straw', 'ev', 222, 'A student classifies strawberry as “a simple, true berry.” The best judgment is:', ['Incorrect: strawberry is an accessory, aggregate fruit with achenes on an enlarged receptacle', 'Strawberry: accessory, aggregate of dry indehiscent fruits (slides 220, 222).'], ['Correct: strawberry is a true berry', 'Its flesh is the receptacle, so it is accessory (slides 220, 222).'], ['Incorrect: strawberry is a multiple fruit', 'Multiple fruits come from many flowers (slide 193).'], ['Incorrect: strawberry is a dry dehiscent capsule', 'Strawberry achenes are indehiscent (slide 229).']],
    ['blab3-fs-ev-pea', 'ev', 222, 'A reviewer lists the pea pod as an accessory fruit. This is:', ['Wrong: the pea pod is a true fruit, simple and dehiscent', 'Pea pod caption (slide 222).'], ['Right: all pods are accessory', 'The slide calls the pea pod true (slide 222).'], ['Right: the pod comes from the receptacle', 'The pod is from the ovary (slides 188, 222).'], ['Wrong: the pea pod is a multiple fruit', 'The pea is simple (slide 193).']],
    ['blab3-fs-ev-apple', 'ev', 218, 'A student says the apple’s flesh develops from the ovary wall, like the orange. Evaluate:', ['Incorrect: orange tissues come from the ovary wall, but apple flesh is an enlarged receptacle', 'True vs accessory slide (slide 218).'], ['Correct: both fleshes are ovary wall', 'Apple flesh is an enlarged receptacle (slide 218).'], ['Incorrect: apple flesh is the endocarp', 'The pome’s edible part is the receptacle (slide 224).'], ['Incorrect: orange flesh is the receptacle', 'Orange tissues come from the ovary wall (slide 218).']]
  ]
};
