/* 3.1 Exercise 17: types of inflorescence. Source: lab discussion slides 161–185
 * (note on determinate and indeterminate 161, definitions 162–164, examples 171–184, activity 185);
 * lecture Flowers slides 40 and 58 for kalachuchi. */
import { ICON } from '../../../../lib/figures-bot.mjs';

export default {
  slug: 'inflorescence',
  number: '3.1',
  title: 'Exercise 17: Inflorescence',
  pages: [161, 185],
  intro: { html: 'Sort an inflorescence by <b>pedicel</b> (sessile or stalked flowers), by <b>shape</b> (spike, raceme, head, umbel, corymb…) and by <b>growth pattern</b>: <b>determinate</b> (cymose, oldest flower on top) or <b>indeterminate</b> (racemose, youngest bud on top).', page: [161, 163] },
  quick: [
    {
      type: 'figureGrid',
      id: 'types',
      title: 'Types of inflorescence',
      page: [162, 164],
      items: [
        { svg: ICON.iSpike, label: 'Spike', value: 'Flowers sessile along the rachis' },
        { svg: ICON.iRaceme, label: 'Raceme', value: 'Like a spike, flowers pedicelled' },
        { svg: ICON.iPanicle, label: 'Panicle', value: 'A branched raceme' },
        { svg: ICON.iCatkin, label: 'Catkin (ament)', value: 'Spike-like; flowers unisexual, no perianth' },
        { svg: ICON.iSpadix, label: 'Spadix', value: 'Pistillate below, staminate above; leaflike bract' },
        { svg: ICON.iHead, label: 'Head (capitate)', value: 'Sessile flowers in a dense globose mass' },
        { svg: ICON.iUmbel, label: 'Umbel', value: 'Equal pedicels from one point' },
        { svg: ICON.iCorymb, label: 'Corymb', value: 'Lower pedicels longer; flat top; outer flowers first' },
        { svg: ICON.iCyme, label: 'Cyme', value: 'Like a corymb; inner flowers first (determinate)' },
        { svg: ICON.iFascicle, label: 'Fascicle', value: 'Crowded, usually axillary' }
      ],
      caption: 'Simplified drawings.'
    },
    {
      type: 'table',
      id: 'examples',
      title: 'The lab plants and their inflorescence',
      page: [171, 184],
      columns: [{ label: 'Type' }, { label: 'Examples on the slides', recall: true }],
      rows: [
        ['Spike', 'Sinaw-sinaw (Peperomia pellucida), cogon grass, azucena (Polianthes tuberosa), corn, alugbati, Terminalia catappa'],
        ['Catkin', 'Nangka (Artocarpus indicus), jackfruit, Acalypha wilkesiana'],
        ['Spadix', 'Anthurium'],
        ['Head or capitulum', 'Sunflower (Helianthus annuus), Mimosa pudica, Samanea saman'],
        ['Panicle', 'Orchid (Oncidium sp.), Moringa oleifera, narra'],
        ['Umbel', 'Anis (Foeniculum vulgare), Plumeria rubra'],
        ['Corymb', 'Fire tree (Delonix regia), caballero'],
        ['Cyme', 'Santan (Ixora finlaysoniana), guava']
      ]
    },
    {
      type: 'table',
      id: 'growth',
      title: 'Growth pattern',
      page: [161, 163],
      columns: [{ label: 'Pattern' }, { label: 'What happens', recall: true }],
      rows: [
        ['Determinate (cymose)', 'Oldest flower at the top of the main axis (rachis); the terminal bud stops growing and lateral flowers come from the lower axillary buds'],
        ['Indeterminate (racemose)', 'Youngest bud at the top of the main axis']
      ]
    },
    {
      type: 'photos',
      id: 'infl-photos',
      title: 'Recognize them',
      page: [171, 184],
      items: [
        { src: 'bot/fl-sunflower.jpg', name: 'Sunflower', sci: 'Helianthus annuus', note: 'Head (capitulum)' },
        { src: 'bot/fl-firetree.jpg', name: 'Fire tree', sci: 'Delonix regia', note: 'Corymb' },
        { src: 'bot/fl-orchid.jpg', name: 'Orchid', note: 'Panicle' },
        { src: 'bot/fl-jackfruit.jpg', name: 'Jackfruit', note: 'Catkin' },
        { src: 'bot/fl-cogon.jpg', name: 'Cogon', note: 'Spike' },
        { src: 'bot/co-santan.jpg', name: 'Santan', sci: 'Ixora sp.', note: 'Cyme' }
      ],
      caption: 'Photos from the lecture study guide.'
    },
    {
      type: 'hook',
      items: ['<b>C</b>orymb opens from the <b>C</b>ircumference (outer first); c<b>Y</b>me opens from the <b>middle</b> (inner first).', 'Panicle = <b>P</b>lenty of racemes: a <b>branched</b> raceme.']
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Spike flowers are <b>sessile</b>; raceme flowers are <b>pedicelled</b>.', page: [162, 163] },
        { html: 'Catkin and spadix are both spike-like. Catkin: unisexual flowers, no perianth (jackfruit). Spadix: pistillate below, staminate above, under a leaflike bract (anthurium).', page: 162 },
        { html: 'Corymb and cyme are both flat-topped. Corymb: <b>outer</b> flowers open first. Cyme: <b>inner</b> flowers open first (determinate).', page: 163 }
      ]
    },
    {
      type: 'booknote',
      html: 'Kalachuchi (Plumeria rubra) is an <b>umbel</b> on slide 182 but a <b>cyme</b> in the lecture (Lec Flowers slides 40, 58). No quiz item asks for its inflorescence.',
      page: 182
    },
    {
      type: 'booknote',
      html: 'Determinate and indeterminate are defined only in a note added to slide 161, which says they are basically the difference between a cyme and a corymb.',
      page: 161
    }
  ],
  full: [
    {
      id: 'defs',
      title: 'Definitions',
      page: [161, 170],
      groups: [
        ['Objective and growth pattern', [['Identify the different types of inflorescence of the representative species of plants.', 161], ['Determinate (cymose): the oldest flower is at the top of the main axis (rachis); the terminal bud stops growing and lateral flowers come from the lower axillary buds. Indeterminate (racemose): the youngest bud is at the top. The note calls this basically the difference between a cyme and a corymb.', 161]]],
        ['Sessile flowers', [['Spike: flowers sessile along the stalk or rachis (peduncle). Head or capitate: flowers sessile and crowded in a dense globose mass.', 162], ['Catkin or ament: resembles a spike, but the flowers are unisexual without perianth. Spadix: like a spike, but the flowers are pistillate below and staminate above, the whole cluster covered by a leaflike bract.', 162]]],
        ['Pedicelled flowers', [['Raceme: similar to a spike, but the flowers are pedicelled. Panicle: a branched raceme. Umbel: pedicels of equal length arise from a common point of the peduncle.', 163], ['Corymb: pedicels start at different points, the lower ones longer, forming a flat or convex top with the outer flowers opening first. Cyme: similar to a corymb, but the inner flowers open first (determinate).', 163], ['Fascicle: flowers sessile or pedicelled, crowded and usually axillary.', 164], ['Drawings of the types follow.', [165, 170]]]]
      ]
    },
    {
      id: 'lab-plants',
      title: 'The lab plants',
      page: [171, 185],
      groups: [
        ['Examples', [['Sinaw-sinaw (Peperomia pellucida) and cogon grass; orchid (Oncidium sp.); fire tree (Delonix regia); sunflower (Helianthus annuus), head or capitulum.', 171], ['Nangka (Artocarpus indicus), catkin; azucena (Polianthes tuberosa), spike; santan (Ixora finlaysoniana), cyme; anthurium, spadix; anis (Foeniculum vulgare), umbel.', 172], ['Spike: corn, alugbati, Terminalia catappa.', [173, 175]], ['Catkin: jackfruit, Acalypha wilkesiana.', [176, 177]], ['Head or capitate: Mimosa pudica, Samanea saman.', [178, 179]], ['Panicle: Moringa oleifera, narra.', [180, 181]], ['Umbel: Plumeria rubra. Corymb: caballero. Cyme: guava.', [182, 184]]]],
        ['Activity', [['Give the scientific and common names, the pistillate and staminate flowers, and the inflorescence type by growth pattern, presence of pedicel and specific type.', 185]]]
      ]
    }
  ],
  summary: [
    'Sessile: spike (corn, cogon, azucena), head (sunflower, Mimosa pudica), catkin (jackfruit, nangka), spadix (anthurium).',
    'Pedicelled: raceme; panicle = branched raceme (orchid, Moringa, narra); umbel (anis); corymb (fire tree, caballero); cyme (santan, guava).',
    'Determinate (cymose): oldest flower on top, terminal bud stops. Indeterminate (racemose): youngest bud on top.'
  ],
  rapid: [
    ['Inflorescence of sunflower', 'head (capitulum)', 171],
    ['Inflorescence of fire tree', 'corymb', 171],
    ['Inflorescence of anthurium', 'spadix', 172],
    ['Inflorescence of santan', 'cyme', 172],
    ['Inflorescence of jackfruit', 'catkin', 176],
    ['Inflorescence of narra', 'panicle', 181],
    ['A branched raceme', 'panicle', 163],
    ['Inflorescence of anis (Foeniculum vulgare)', 'umbel', 172]
  ],
  questions: [
    ['blab3-in-sun', 'r', 171, 'The inflorescence of sunflower (Helianthus annuus) is a:', ['Head or capitulum', 'Stated on the examples slide (slide 171).'], ['Corymb', 'Corymb is the fire tree (slide 171).'], ['Umbel', 'Umbel is anis (slide 172).'], ['Spadix', 'Spadix is anthurium (slide 172).']],
    ['blab3-in-fire', 'r', 171, 'Fire tree (Delonix regia) has which inflorescence?', ['Corymb', 'Stated on the examples slide (slide 171).'], ['Cyme', 'Cyme is santan and guava (slides 172, 184).'], ['Panicle', 'Panicle is orchid, Moringa and narra (slides 171, 180–181).'], ['Catkin', 'Catkin is nangka and jackfruit (slides 172, 176).']],
    ['blab3-in-anth', 'r', 172, 'Anthurium is the lab example of a:', ['Spadix', 'Stated on the examples slide (slide 172).'], ['Catkin', 'Catkin is nangka, jackfruit and Acalypha (slides 172, 176–177).'], ['Spike', 'Spike is corn, cogon, azucena and others (slides 171–175).'], ['Head', 'Head is sunflower, Mimosa pudica and Samanea saman (slides 171, 178–179).']],
    ['blab3-in-santan', 'r', 172, 'Santan (Ixora finlaysoniana) has which inflorescence?', ['Cyme', 'Stated on the examples slide (slide 172).'], ['Umbel', 'Umbel is anis (slide 172).'], ['Spike', 'Spike is azucena, on the same slide (slide 172).'], ['Corymb', 'Corymb is fire tree and caballero (slides 171, 183).']],
    ['blab3-in-narra', 'r', 181, 'Narra and Moringa oleifera share which inflorescence type?', ['Panicle', 'Moringa oleifera: panicle; narra: panicle (slides 180–181).'], ['Raceme', 'A panicle is a branched raceme; the slides give panicle (slide 181).'], ['Umbel', 'Umbel is anis and Plumeria rubra (slides 172, 182).'], ['Head', 'Head is Mimosa pudica and Samanea saman (slides 178–179).']],
    ['blab3-in-u-raceme', 'u', 163, 'How does a raceme differ from a spike?', ['Raceme flowers are pedicelled; spike flowers are sessile', 'Spike: sessile along the rachis; raceme: similar but pedicelled (slides 162–163).'], ['Raceme flowers are unisexual without perianth', 'That is the catkin (slide 162).'], ['A raceme is branched', 'A branched raceme is a panicle (slide 163).'], ['Raceme pedicels arise from one common point', 'That is the umbel (slide 163).']],
    ['blab3-in-u-catkin', 'u', 162, 'A catkin (ament) resembles a spike but differs in that its flowers are:', ['Unisexual and without perianth', 'Stated in the definitions (slide 162).'], ['Pedicelled', 'Pedicelled flowers on a spike-like axis make a raceme (slide 163).'], ['Pistillate below and staminate above under a leaflike bract', 'That is the spadix (slide 162).'], ['Crowded in a dense globose mass', 'That is the head (slide 162).']],
    ['blab3-in-u-spadix', 'u', 162, 'Which description fits a spadix?', ['Spike-like, with pistillate flowers below and staminate above, covered by a leaflike bract', 'Stated in the definitions (slide 162).'], ['Pedicels of equal length from a common point', 'That is the umbel (slide 163).'], ['A branched raceme', 'That is the panicle (slide 163).'], ['Sessile or pedicelled flowers crowded in the leaf axils', 'That is the fascicle (slide 164).']],
    ['blab3-in-u-det', 'u', 161, 'In a determinate (cymose) inflorescence:', ['The oldest flower is at the top of the main axis, and the terminal bud stops growing', 'Stated in the slide note (slide 161).'], ['The youngest bud is at the top of the main axis', 'That is indeterminate (racemose) (slide 161).'], ['All flowers open at the same time', 'The note describes oldest flower on top (slide 161).'], ['Flowers arise only from the terminal bud', 'Lateral flowers come from the lower axillary buds (slide 161).']],
    ['blab3-in-an-cc', 'an', 163, 'Two flat-topped inflorescences are watched as they open. In X the outer flowers open first; in Y the inner flowers open first. Which identification is correct?', ['X is a corymb and Y is a cyme', 'Corymb: outer flowers first; cyme: inner flowers first (slide 163).'], ['X is a cyme and Y is a corymb', 'The opening order is reversed (slide 163).'], ['X and Y are umbels, since both are flat-topped', 'Umbel pedicels are equal and arise from one point (slide 163).'], ['X is a panicle and Y is a raceme', 'Panicles and racemes are not described as flat-topped (slide 163).']],
    ['blab3-in-an-umbel', 'an', 163, 'An inflorescence has flowers on pedicels that all start from one point and are equal in length. Why is it an umbel and not a corymb?', ['In a corymb the pedicels start at different points, the lower ones longer', 'Umbel: equal pedicels from a common point; corymb: different points, lower longer (slide 163).'], ['A corymb has sessile flowers', 'Corymb flowers have pedicels (slide 163).'], ['A corymb is a branched raceme', 'That is the panicle (slide 163).'], ['A corymb has its inner flowers opening first', 'That is the cyme; the corymb opens outer first (slide 163).']],
    ['blab3-in-an-jack', 'an', 176, 'A jackfruit inflorescence is spike-like, but its flowers are unisexual and lack a perianth. What does this tell you?', ['It is a catkin rather than a plain spike', 'Catkin: resembles a spike, flowers unisexual without perianth; jackfruit is a lab example (slides 162, 176).'], ['It is a spadix, because the flowers are unisexual', 'A spadix has pistillate flowers below and staminate above under a bract (slide 162).'], ['It is a raceme, because the flowers lack a perianth', 'A raceme is defined by pedicelled flowers (slide 163).'], ['It is a head, because the flowers are crowded', 'A head is a dense globose mass of sessile flowers (slide 162).']],
    ['blab3-in-sy-fire', 'sy', 163, 'For the activity, a student must state growth pattern, pedicel and specific type for fire tree. Which entry is best supported?', ['Indeterminate; pedicelled; corymb', 'Corymb: pedicels, outer flowers first; the note sets the corymb against the determinate cyme (slides 161, 163, 171).'], ['Determinate; pedicelled; cyme', 'Fire tree is the corymb example, not a cyme (slide 171).'], ['Indeterminate; sessile; spike', 'Corymb flowers have pedicels (slide 163).'], ['Determinate; sessile; head', 'Head is the sunflower (slide 171).']],
    ['blab3-in-sy-key', 'sy', 163, 'Which pair of questions, asked in order, best sorts a spike, a raceme and a panicle?', ['Are the flowers pedicelled? If so, is the axis branched?', 'Spike is sessile; raceme is pedicelled; panicle is a branched raceme (slides 162–163).'], ['Is there a leaflike bract? Are the flowers unisexual?', 'Those separate the spadix and the catkin (slide 162).'], ['Do the pedicels arise from one point? Do outer flowers open first?', 'Those separate the umbel and the corymb (slide 163).'], ['Is the mass globose? Are the flowers axillary?', 'Those describe the head and the fascicle (slides 162, 164).']],
    ['blab3-in-sy-head', 'sy', 162, 'Sessile flowers crowded into a dense, rounded mass, with ray and disc florets, together point to:', ['A head (capitulum), as in sunflower', 'Head: sessile, crowded, dense globose mass; sunflower has ray and disc florets (slides 57, 162, 171).'], ['A corymb, as in fire tree', 'A corymb has pedicels of different lengths (slide 163).'], ['An umbel, as in anis', 'Umbel flowers are pedicelled (slide 163).'], ['A spadix, as in anthurium', 'A spadix is spike-like under a leaflike bract (slide 162).']],
    ['blab3-in-ev-jack', 'ev', 176, 'A student labels the jackfruit inflorescence a spadix. The best judgment is:', ['Incorrect: jackfruit is given as a catkin; the spadix example is anthurium', 'Jackfruit: catkin; anthurium: spadix (slides 172, 176).'], ['Correct: jackfruit is the lab spadix', 'The spadix example is anthurium (slide 172).'], ['Incorrect: jackfruit is a head', 'Head examples are sunflower, Mimosa pudica and Samanea saman (slides 171, 178–179).'], ['Incorrect: jackfruit is a panicle', 'Panicle examples are orchid, Moringa and narra (slides 171, 180–181).']],
    ['blab3-in-ev-sun', 'ev', 171, 'A reviewer lists sunflower under corymb because its top is flat. This classification is:', ['Wrong: sunflower is a head (capitulum), sessile flowers in a dense mass; fire tree is the corymb', 'Sunflower: head; fire tree: corymb (slides 162, 171).'], ['Right: any flat-topped inflorescence is a corymb', 'The corymb is defined by pedicels starting at different points (slide 163).'], ['Wrong: sunflower is an umbel', 'Umbel examples are anis and Plumeria rubra (slides 172, 182).'], ['Right, because sunflower flowers are pedicelled', 'Head flowers are sessile (slide 162).']],
    ['blab3-in-ev-same', 'ev', 163, 'A classmate says “a cyme and a corymb are the same thing, since both are flat-topped.” The best response is:', ['Not the same: in a corymb outer flowers open first; in a cyme inner flowers open first, and the cyme is determinate', 'Stated in the definitions and the note (slides 161, 163).'], ['Correct: the slides treat them as synonyms', 'They are defined separately (slide 163).'], ['Not the same: a cyme has sessile flowers and a corymb has pedicelled ones', 'The cyme is “similar to corymb”; the difference given is opening order (slide 163).'], ['Not the same: a corymb is determinate and a cyme indeterminate', 'The cyme is the determinate one (slide 163).']]
  ]
};
