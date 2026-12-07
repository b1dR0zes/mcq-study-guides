/* 3.8 Inflorescence. Source: Flower slides 37 (definition), 38 (compound-leaf analogy), 39–40 (racemose vs cymose), 41 and 52 (type definitions), 42–59 (examples), 60 (fascicle). */
import { ICON } from '../../../../lib/figures-bot.mjs';

export default {
  slug: 'inflorescence',
  number: '3.8',
  title: 'Inflorescence types',
  pages: [37, 60],
  intro: { html: 'An inflorescence is the <b>arrangement or cluster</b> of flowers on a plant: how flowers are grouped and attached to the main stem or branches. Its florets are <b>not solitary</b>. First ask: does the main axis keep growing (<b>racemose</b>) or end in a flower (<b>cymose</b>)?', page: [37, 40] },
  quick: [
    {
      type: 'diagram',
      id: 'leaf-analogy',
      art: 'infl',
      title: 'Read an inflorescence like a compound leaf',
      page: 38,
      caption: 'Simplified drawing of the slide 38 comparison: each leaf part has a flower-cluster partner.',
      labels: {
        petiole: '<b>Petiole</b>',
        rachis: '<b>Rachis</b>',
        petiolule: '<b>Petiolule</b>',
        leaflet: '<b>Leaflet</b>',
        peduncle: '<b>Peduncle</b> = petiole',
        axis: '<b>Rachis (main axis)</b>',
        pedicel: '<b>Pedicel</b> = petiolule',
        floret: '<b>Floret</b> = leaflet'
      }
    },
    {
      type: 'diagram',
      id: 'growth-pattern',
      art: 'growth',
      title: 'Racemose vs cymose',
      page: [39, 40],
      caption: 'Numbers: 1 = oldest flower.',
      labels: {
        race: '<b>Racemose</b> (indeterminate): oldest at the base, youngest at the top',
        cyme: '<b>Cymose</b> (determinate): oldest at the top or center, younger lower or outside',
        tipR: 'Main axis keeps growing',
        tipC: 'Terminal flower stops the axis'
      }
    },
    {
      type: 'figureGrid',
      id: 'infl-icons',
      title: 'Ten inflorescence types',
      page: [41, 60],
      cols: 5,
      items: [
        { svg: ICON.iSpike, label: 'Spike', value: 'Sessile flowers along the rachis' },
        { svg: ICON.iRaceme, label: 'Raceme', value: 'Like a spike, but pedicelled' },
        { svg: ICON.iPanicle, label: 'Panicle', value: 'A branched raceme' },
        { svg: ICON.iCatkin, label: 'Catkin (ament)', value: 'Spike of unisexual flowers, no perianth' },
        { svg: ICON.iSpadix, label: 'Spadix', value: 'Fleshy spike in a leaflike bract' },
        { svg: ICON.iHead, label: 'Head (capitulum)', value: 'Sessile, crowded, dense mass' },
        { svg: ICON.iUmbel, label: 'Umbel', value: 'Equal pedicels from one point' },
        { svg: ICON.iCorymb, label: 'Corymb', value: 'Lower pedicels longer; flat top; outer open first' },
        { svg: ICON.iCyme, label: 'Cyme', value: 'Inner (top) flower opens first' },
        { svg: ICON.iFascicle, label: 'Fascicle', value: 'Crowded, usually axillary' }
      ],
      caption: 'Simplified drawings.'
    },
    {
      type: 'table',
      id: 'infl-table',
      title: 'Inflorescence types and examples',
      page: [41, 60],
      columns: [{ label: 'Type' }, { label: 'Definition', recall: true }, { label: 'Examples on the slides', recall: true }],
      rows: [
        ['Spike', 'Flowers sessile along the stalk or rachis', 'Wheat, rice, corn, cogon'],
        ['Raceme', 'Similar to a spike, but the flowers are pedicelled', 'Ficus religiosa (slide 54); lupine (slide 39)'],
        ['Panicle', 'A branched raceme', 'Orchid'],
        ['Catkin (ament)', 'Resembles a spike, but the flowers are unisexual, without perianth', 'Black mulberry, jackfruit, breadfruit; willow (slide 39)'],
        ['Spadix', 'Like a spike, but pistillate flowers below and staminate above, the whole cluster covered by a leaflike bract (spathe); thick, fleshy axis', 'Philodendron, banana'],
        ['Head (capitate, capitulum)', 'Flowers sessile and crowded in a dense globose mass', 'Sunflower'],
        ['Umbel', 'Pedicels of equal length arise from a common point of the peduncle', 'Carrot, male papaya'],
        ['Corymb', 'Pedicels start at different points, lower ones longer, forming a flat or convex top; outer flowers open first', 'Fire tree'],
        ['Cyme', 'Like a corymb, but inner flowers open first (determinate)', 'Kalachuchi, santan; jasmine (slide 40)'],
        ['Fascicle', 'Flowers sessile or pedicelled, crowded and usually axillary', '—']
      ]
    },
    {
      type: 'photos',
      id: 'infl-photos',
      title: 'Recognize them',
      page: [42, 59],
      items: [
        { src: 'bot/fl-sunflower.jpg', name: 'Sunflower', note: 'Head (capitulum)' },
        { src: 'bot/fl-rice.jpg', name: 'Rice', note: 'Spike; bisexual florets' },
        { src: 'bot/fl-cogon.jpg', name: 'Cogon', note: 'Spike; unisexual florets mixed' },
        { src: 'bot/fl-jackfruit.jpg', name: 'Jackfruit', note: 'Catkin' },
        { src: 'bot/fl-orchid.jpg', name: 'Orchid', note: 'Panicle' },
        { src: 'bot/fl-carrot.jpg', name: 'Carrot', note: 'Umbel' },
        { src: 'bot/fl-papaya-male-umbel.jpg', name: 'Male papaya', note: 'Umbel' },
        { src: 'bot/fl-firetree.jpg', name: 'Fire tree', note: 'Corymb' },
        { src: 'bot/fl-kalachuchi.jpg', name: 'Kalachuchi', note: 'Cyme' },
        { src: 'bot/co-santan.jpg', name: 'Santan', note: 'Cyme' }
      ],
      caption: 'Photos from the slides.'
    },
    {
      type: 'hook',
      items: ['<b>Race</b>mose keeps <b>racing</b> upward: no end flower. <b>Cyme</b> <b>caps</b> the axis with a flower.', 'Spike vs raceme: a raceme has <b>r</b>eal stalks (pedicels); a spike is <b>s</b>essile.']
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Corymb: <b>outer</b> flowers open first. Cyme: <b>inner</b> flowers open first.', page: 52 },
        { html: 'Spike florets: wheat and rice are <b>bisexual</b>; cogon has <b>unisexual</b> florets mixed on one inflorescence.', page: [43, 46] },
        { html: 'Santan is a <b>cyme</b> here and a <b>salver-shaped</b> corolla in 3.7: two different features.', page: 59 }
      ]
    }
  ],
  full: [
    {
      id: 'definition',
      title: 'What an inflorescence is',
      page: [37, 38],
      groups: [
        ['Definition', [['The arrangement or cluster of flowers on a plant: how flowers are grouped and attached to the main stem or branches. The florets are not solitary.', 37]]],
        ['Compound-leaf comparison', [['Petiole (peduncle), petiolule (pedicel), leaflet (floret), rachis (main axis).', 38]]]
      ]
    },
    {
      id: 'growth',
      title: 'Types by growth pattern',
      page: [39, 40],
      groups: [
        ['Racemose (indeterminate)', [['The main axis continues to grow indefinitely, so it keeps producing new flowers at its tip.', 39], ['Older flowers are at the base, younger flowers closer to the top.', 39], ['Types: raceme (lupine), spike (wheat), catkin (willow), corymb (fire tree), umbel (carrot), capitulum (sunflower).', 39]]],
        ['Cymose (determinate)', [['The main axis has limited growth and stops after forming a terminal flower; further growth comes from lateral buds.', 40], ['Older flowers are at the top or center; younger flowers are lower on the stem or toward the outside.', 40], ['Examples: jasmine, kalachuchi.', 40]]]
      ]
    },
    {
      id: 'spike-group',
      title: 'Spike, head, catkin and spadix',
      page: [41, 51],
      groups: [
        ['Definitions', [['Spike: flowers sessile along the stalk or rachis.', 41], ['Head (capitate): flowers sessile and crowded in a dense globose mass (capitulum).', 41], ['Catkin or ament: resembles a spike, but the flowers are unisexual, without perianth.', 41], ['Spadix: like a spike, but the flowers are pistillate below and staminate above, the whole cluster covered by a leaflike bract; thick, fleshy axis; spathe.', 41]]],
        ['Head', [['Sunflower. Figure: capitulum with disc florets, ray florets, rachis and involucre; disc floret with stigma, style, anther, corolla, calyx, ovary.', 42]]],
        ['Spike', [['Wheat and rice contain bisexual florets; wheat.', 43], ['Corn.', 44], ['Rice.', 45], ['Cogon: unisexual (male or female) florets are mixed together on the same inflorescence (peduncle).', [46, 47]]]],
        ['Catkin', [['Black mulberry.', 48], ['Jackfruit and breadfruit.', 49]]],
        ['Spadix', [['Philodendron inflorescence: limb (blade), spathe, sticky resin, floral chamber with female flowers inside, male and sterile flowers along the exposed spadix.', 50], ['Banana (Musa paradisiaca) figure with spathe and flowers.', 51]]]
      ]
    },
    {
      id: 'raceme-group',
      title: 'Raceme, panicle, umbel, corymb, cyme and fascicle',
      page: [52, 60],
      groups: [
        ['Definitions', [['Raceme: similar to a spike, but the flowers are pedicelled.', 52], ['Panicle: a branched raceme.', 52], ['Umbel: pedicels of equal length arise from a common point of the peduncle.', 52], ['Corymb: pedicels start at different points, the lower longer than the upper, forming a flat or convex top, with the outer flowers opening first.', 52], ['Cyme: similar to a corymb, but the inner flowers open first (determinate: the oldest flower is at the top of the main axis; the terminal bud stops growing and lateral flowers come from lower axillary buds).', 52], ['Fascicle: flowers either sessile or pedicelled, crowded and usually axillary.', 60]]],
        ['Examples', [['Panicle: orchid (drawing labels bud, flower, leaf, peduncle, pedicel, sheath).', 53], ['Raceme: Ficus religiosa.', 54], ['Umbel: carrot.', 55], ['Umbel: male papaya.', 56], ['Corymb: fire tree.', 57], ['Cyme: kalachuchi.', 58], ['Cyme: santan.', 59]]]
      ]
    }
  ],
  summary: [
    'Inflorescence = arrangement of flowers; florets not solitary. Peduncle ~ petiole, pedicel ~ petiolule, floret ~ leaflet, rachis = main axis.',
    'Racemose (indeterminate): axis keeps growing, oldest at base. Cymose (determinate): terminal flower, oldest at top/center.',
    'Spike (sessile: wheat, rice, corn, cogon); raceme (pedicelled); panicle (branched raceme: orchid); catkin (unisexual, no perianth: mulberry, jackfruit); spadix (fleshy, spathe: philodendron, banana); head (sunflower).',
    'Umbel (equal pedicels, one point: carrot, male papaya); corymb (flat top, outer first: fire tree); cyme (inner first: kalachuchi, santan); fascicle (crowded, axillary).'
  ],
  rapid: [
    ['Floral partner of the petiole', 'peduncle', 38],
    ['Floral partner of the petiolule', 'pedicel', 38],
    ['Inflorescence whose axis keeps growing', 'racemose (indeterminate)', 39],
    ['Inflorescence ending in a terminal flower', 'cymose (determinate)', 40],
    ['Spike with flowers on pedicels', 'raceme', 52],
    ['A branched raceme', 'panicle', 52],
    ['Spike of unisexual flowers without perianth', 'catkin (ament)', 41],
    ['Leaflike bract around a spadix', 'spathe', [41, 50]],
    ['Equal pedicels from one point', 'umbel', 52],
    ['Flat top, outer flowers open first', 'corymb', 52]
  ],
  questions: [
    ['bot3-in-def', 'r', 37, 'What is an inflorescence?', ['The arrangement or cluster of flowers on a plant', 'Its florets are not solitary (slide 37).'], ['A single solitary flower', 'The slide says florets are not solitary (slide 37).'], ['The female whorl of a flower', 'That is the gynoecium (slide 2).'], ['A modified underground stem', 'The slide defines a flower cluster (slide 37).']],
    ['bot3-in-pedicel', 'r', 38, 'In the compound-leaf comparison, the pedicel matches which leaf part?', ['Petiolule', 'Petiolule (pedicel) (slide 38).'], ['Petiole', 'Petiole matches the peduncle (slide 38).'], ['Leaflet', 'Leaflet matches the floret (slide 38).'], ['Rachis', 'Rachis is the main axis (slide 38).']],
    ['bot3-in-race', 'r', 39, 'In a racemose inflorescence, where are the oldest flowers?', ['At the base', 'Younger flowers are near the top (slide 39).'], ['At the top', 'That is cymose (slide 40).'], ['Only at the center', 'Center-first is cymose (slide 40).'], ['Scattered at random', 'The slide gives base to top (slide 39).']],
    ['bot3-in-cyme', 'u', 40, 'Why is a cymose inflorescence called determinate?', ['The main axis stops growing after forming a terminal flower', 'Growth continues from lateral buds (slide 40).'], ['The main axis grows indefinitely', 'That is racemose (slide 39).'], ['Its flowers have no pedicels', 'The slide defines it by growth (slide 40).'], ['It always has unisexual flowers', 'The slide defines it by growth (slide 40).']],
    ['bot3-in-raceme', 'u', 52, 'How does a raceme differ from a spike?', ['Raceme flowers are pedicelled; spike flowers are sessile', 'Compare the definitions (slides 41, 52).'], ['Raceme flowers are sessile', 'Spike flowers are sessile (slide 41).'], ['A raceme is branched', 'A branched raceme is a panicle (slide 52).'], ['A raceme has a spathe', 'A spathe goes with the spadix (slide 41).']],
    ['bot3-in-catkin', 'r', 41, 'A spike-like cluster of unisexual flowers without perianth is a:', ['Catkin (ament)', 'Examples: black mulberry, jackfruit, breadfruit (slides 41, 48, 49).'], ['Spadix', 'A spadix has a fleshy axis and a leaflike bract (slide 41).'], ['Umbel', 'An umbel has equal pedicels from one point (slide 52).'], ['Head', 'A head is a dense globose mass (slide 41).']],
    ['bot3-in-spadix', 'r', 41, 'Which describes a spadix?', ['Pistillate flowers below, staminate above, all covered by a leaflike bract', 'Example: philodendron (slides 41, 50).'], ['Pedicels of equal length from a common point', 'That is an umbel (slide 52).'], ['A branched raceme', 'That is a panicle (slide 52).'], ['Flowers crowded and usually axillary', 'That is a fascicle (slide 60).']],
    ['bot3-in-umbel', 'r', 55, 'Carrot and male papaya flowers are arranged in:', ['An umbel', 'Equal pedicels from one point (slides 52, 55, 56).'], ['A corymb', 'Corymb example is fire tree (slide 57).'], ['A cyme', 'Cyme examples are kalachuchi and santan (slides 58, 59).'], ['A spike', 'Spike examples are wheat, rice, corn, cogon (slides 43–46).']],
    ['bot3-in-corymb', 'r', 52, 'In a corymb, which flowers open first?', ['The outer flowers', 'Lower pedicels are longer, giving a flat or convex top (slide 52).'], ['The inner flowers', 'Inner-first is a cyme (slide 52).'], ['The top flower of the main axis', 'That is a cyme (slide 52).'], ['All open together', 'The slide says outer first (slide 52).']],
    ['bot3-in-cogon', 'r', 46, 'What is special about the cogon spike?', ['Unisexual florets are mixed together on the same inflorescence', 'Cogon florets are male or female, mixed (slides 46, 47).'], ['Its florets are all bisexual', 'Wheat and rice have bisexual florets (slide 43).'], ['Its flowers are pedicelled', 'Spike flowers are sessile (slide 41).'], ['It is covered by a spathe', 'A spathe goes with the spadix (slide 41).']],
    ['bot3-in-panicle', 'r', 53, 'Orchid is given as an example of which inflorescence?', ['Panicle', 'A branched raceme (slides 52, 53).'], ['Umbel', 'Umbel examples are carrot and male papaya (slides 55, 56).'], ['Head', 'Head example is sunflower (slide 42).'], ['Catkin', 'Catkin examples are mulberry and jackfruit (slides 48, 49).']],
    ['bot3-in-fascicle', 'r', 60, 'Flowers that are sessile or pedicelled, crowded and usually axillary form a:', ['Fascicle', 'This is the fascicle definition (slide 60).'], ['Spike', 'Spike flowers are sessile along the rachis (slide 41).'], ['Corymb', 'A corymb has a flat top (slide 52).'], ['Spadix', 'A spadix has a spathe (slide 41).']],
    ['bot3-h-umbel', 'ap', 55, 'In a carrot inflorescence, the flower stalks are of equal length and all arise from one point. This is a(n):', ['Umbel', 'Umbel: pedicels of equal length from a common point; carrot (slides 52, 55).'], ['Corymb', 'A corymb’s pedicels start at different points (slide 52).'], ['Raceme', 'A raceme has pedicelled flowers along an axis (slide 52).'], ['Spike', 'Spike flowers are sessile (slide 43).']]
  ]
};
