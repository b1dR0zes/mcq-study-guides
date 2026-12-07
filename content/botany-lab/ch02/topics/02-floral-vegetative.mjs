/* 2.2 Exercise 14: floral vegetative taxonomic characters (perianth and corolla). Source: lab discussion slides 64–81
 * (perianth 65, gamopetalous corolla 66, shape definitions 67–69, examples 71–81). */
import { ICON } from '../../../../lib/figures-bot.mjs';

export default {
  slug: 'floral-vegetative',
  number: '2.2',
  title: 'Exercise 14: Perianth and corolla',
  pages: [64, 81],
  intro: { html: 'The <b>perianth</b> is the outer part of a flower: the calyx (sepals) and corolla (petals). A <b>gamopetalous</b> corolla has fused petals, with a <b>tube</b> below, a <b>limb</b> above and a <b>throat</b> between. Its shape names the flower: tubular, salver, funnel, bell, urn, butterfly, two lips or strap.', page: [65, 66] },
  quick: [
    {
      type: 'diagram',
      id: 'corolla-parts',
      art: 'corolla',
      title: 'Parts of a gamopetalous corolla',
      page: 66,
      caption: 'Simplified drawing. The slide shows a funnel-shaped corolla.',
      labels: {
        limb: '<b>Limb</b>: the spreading part above',
        throat: '<b>Throat</b>: the junction of the two',
        tube: '<b>Tube</b>: the contracted part below'
      }
    },
    {
      type: 'figureGrid',
      id: 'shapes',
      title: 'Corolla shapes',
      page: [67, 69],
      items: [
        { svg: ICON.cTube, label: 'Tubular', value: 'Elongated, spread like a tube' },
        { svg: ICON.cSalver, label: 'Salver-shaped', value: 'Cylindrical below; limb spreads' },
        { svg: ICON.cFunnel, label: 'Funnel-shaped', value: 'Spreads gradually from near the base to the apex' },
        { svg: ICON.cBell, label: 'Campanulate', value: 'Tube broad, short, widening upward like a bell' },
        { svg: ICON.cUrn, label: 'Urceolate', value: 'Ovoid tube, short neck, narrow limb: an urn' },
        { svg: ICON.cRotate, label: 'Rotate / stellate', value: 'Lobes spread from near the base like a wheel or star' },
        { svg: ICON.cPapilio, label: 'Papilionaceous', value: 'Large upper petal, wings, keel' },
        { svg: ICON.cLabiate, label: 'Labiate', value: 'Two-lipped' },
        { svg: ICON.cLigule, label: 'Ligulate', value: 'Short tube opening into a flat strap' }
      ],
      caption: 'Simplified drawings.'
    },
    {
      type: 'table',
      id: 'examples',
      title: 'The example plants',
      page: [71, 81],
      columns: [{ label: 'Plant' }, { label: 'Corolla', recall: true }],
      rows: [
        ['Santan (Ixora sp.)', 'Salver-shaped'],
        ['Azucena (Polianthes tuberosa)', 'Tubular'],
        ['Mayana (Coleus blumei)', 'Labiate'],
        ['Male papaya (Carica papaya)', 'Tubular'],
        ['Water bomb (Ruellia tuberosa)', 'Campanulate'],
        ['Kangkong (Ipomoea aquatica)', 'Funnel-shaped'],
        ['Yellow bell (Tecoma stans)', 'Campanulate'],
        ['Bean (Phaseolus sp.)', 'Papilionaceous'],
        ['Leonurus (Lamiaceae)', 'Bilabiate'],
        ['Vandasina (Vandasina retusa)', 'Papilionaceous'],
        ['Pea (Pisum sativum)', 'Papilionaceous'],
        ['Female papaya (Carica papaya)', 'Urceolate'],
        ['African daisy (Osteospermum ecklonis)', 'Ligulate ray florets; salver-shaped disc florets']
      ]
    },
    {
      type: 'photos',
      id: 'shape-photos',
      title: 'Recognize them',
      page: [71, 81],
      items: [
        { src: 'bot/co-santan.jpg', name: 'Santan', sci: 'Ixora sp.', note: 'Salver-shaped' },
        { src: 'bot/co-azucena.jpg', name: 'Azucena', sci: 'Polianthes tuberosa', note: 'Tubular' },
        { src: 'bot/co-mayana.jpg', name: 'Mayana', sci: 'Coleus blumei', note: 'Labiate' },
        { src: 'bot/co-male-papaya.jpg', name: 'Male papaya', sci: 'Carica papaya', note: 'Tubular' },
        { src: 'bot/co-waterbomb.jpg', name: 'Water bomb', sci: 'Ruellia tuberosa', note: 'Campanulate' },
        { src: 'bot/co-kangkong.jpg', name: 'Kangkong', sci: 'Ipomoea aquatica', note: 'Funnel-shaped' },
        { src: 'bot/co-bean.jpg', name: 'Bean', sci: 'Phaseolus sp.', note: 'Papilionaceous' },
        { src: 'bot/co-leonurus.jpg', name: 'Leonurus', note: 'Bilabiate' },
        { src: 'bot/co-vandasina.jpg', name: 'Vandasina', sci: 'Vandasina retusa', note: 'Papilionaceous' },
        { src: 'bot/co-female-papaya.jpg', name: 'Female papaya', sci: 'Carica papaya', note: 'Urceolate' },
        { src: 'bot/co-daisy.jpg', name: 'African daisy', sci: 'Osteospermum ecklonis', note: 'Ligulate ray, salver disc' }
      ],
      caption: 'Photos from the lecture study guide.'
    },
    {
      type: 'hook',
      items: ['Corolla top to bottom like a singer: lips (<b>limb</b>), <b>throat</b>, windpipe (<b>tube</b>).', 'Papaya: the <b>male</b> is a <b>tube</b>, the <b>female</b> an <b>urn</b>.']
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Tubular: long pipe. Salver: pipe whose limb spreads. Funnel: widens gradually all the way. Campanulate: short and broad, a bell.', page: [67, 68] },
        { html: 'One African daisy head has <b>two</b> corolla shapes: ligulate ray florets and salver-shaped disc florets.', page: [80, 81] },
        { html: 'Papilionaceous flowers are listed under the slides’ “Gamopetalous flower” heading, but are described by their parts: a large upper petal, the wings and the keel.', page: 67 }
      ]
    },
    {
      type: 'booknote',
      html: 'Katyobong (Datura alba) is labelled <b>campanulate</b> on slides 69–70 but <b>funnel-shaped</b> on slide 75 (and in the lecture guide). No quiz item asks for katyobong’s corolla shape.',
      page: [69, 75]
    },
    {
      type: 'booknote',
      html: 'The slides give no example for the rotate (stellate) corolla.',
      page: 68
    }
  ],
  full: [
    {
      id: 'perianth',
      title: 'The perianth',
      page: [64, 66],
      groups: [
        ['Objectives', [['Describe the major taxonomic terms using the vegetative parts of the flower, and diagram the vegetative parts of taxonomic significance.', 64]]],
        ['Fusion of the perianth', [['Perianth: the outer part of a flower, the calyx (sepals) and corolla (petals). Free petals: the choripetalous or polypetalous flower.', 65], ['Gamopetalous (sympetalous) flower: fused petals. The contracted part below is the tube, the spreading part above the limb, and their junction the throat. Example: kangkong, funnel-shaped.', 66]]]
      ]
    },
    {
      id: 'shape-notes',
      title: 'Corolla shapes',
      page: [67, 81],
      groups: [
        ['Definitions', [['Tubular: elongated and spread like a tube. Salver-shaped: lower part cylindrical, upper part or limb spreads. Funnel-shaped: gradually spreading from near the base to the apex. Campanulate: tube broad, rather short, widening upward like a bell.', 67], ['Papilionaceous: a large upper and outer petal, the wings and the keel. Labiate: more or less two-lipped; the upper lobes unite into the upper lip and the three lower ones into the lower lip.', 67], ['Urceolate: tube ovoid or globose, contracted above into a short neck and expanded again in a narrow limb, like an urn. Ligulate (strap-shaped): a short tube opening into an elongated, narrow, flat strap. Rotate or stellate: lobes spread radiately from near the base like a wheel or star.', 68]]],
        ['Examples', [['Santan: salver-shaped. Azucena: tubular. Mayana: labiate.', 71], ['Male papaya: tubular.', 72], ['Water bomb (Ruellia tuberosa): campanulate. Kangkong (Ipomoea aquatica): funnel-shaped.', 73], ['Yellow bell (Tecoma stans): campanulate.', 74], ['Bean: papilionaceous. Leonurus (Lamiaceae): bilabiate.', 76], ['Vandasina retusa and pea (Pisum sativum): papilionaceous.', 77], ['Female papaya: urceolate.', 79], ['African daisy (Osteospermum ecklonis): ray florets ligulate, disc florets salver-shaped.', 81]]]
      ]
    }
  ],
  summary: [
    'Perianth = calyx (sepals) + corolla (petals). Gamopetalous = fused petals: tube (below), limb (above), throat (junction).',
    'Tubular: azucena, male papaya. Salver: santan. Funnel: kangkong. Campanulate: water bomb, yellow bell. Urceolate: female papaya.',
    'Papilionaceous: bean, Vandasina, pea. Labiate: mayana, Leonurus. African daisy: ligulate ray, salver disc.'
  ],
  rapid: [
    ['Calyx + corolla', 'perianth', 65],
    ['Contracted lower part of a fused corolla', 'tube', 66],
    ['Junction of tube and limb', 'throat', 66],
    ['Corolla of santan', 'salver-shaped', 71],
    ['Corolla of azucena', 'tubular', 71],
    ['Corolla of water bomb', 'campanulate', 73],
    ['Corolla of female papaya', 'urceolate', 79],
    ['Corolla of pea', 'papilionaceous', 78]
  ],
  questions: [
    ['blab2-fv-perianth', 'r', 65, 'The perianth of a flower consists of the:', ['Calyx (sepals) and corolla (petals)', 'Stated on the perianth slide (slide 65).'], ['Stamens and pistil', 'Those are the reproductive parts (slide 43).'], ['Tube, throat and limb', 'Those are parts of a fused corolla (slide 66).'], ['Receptacle and peduncle', 'Those support the flower (slide 44).']],
    ['blab2-fv-tube', 'r', 66, 'In a gamopetalous corolla, the contracted part below is the:', ['Tube', 'Stated on the gamopetalous slide (slide 66).'], ['Limb', 'The limb is the spreading part above (slide 66).'], ['Throat', 'The throat is the junction of tube and limb (slide 66).'], ['Keel', 'The keel is a petal of the papilionaceous flower (slide 67).']],
    ['blab2-fv-santan', 'r', 71, 'Santan (Ixora sp.) has a corolla that is:', ['Salver-shaped', 'Stated on the examples slide (slide 71).'], ['Tubular', 'Azucena is the tubular example (slide 71).'], ['Labiate', 'Mayana is the labiate example (slide 71).'], ['Urceolate', 'Female papaya is urceolate (slide 79).']],
    ['blab2-fv-femalepap', 'r', 79, 'The corolla of the female papaya flower is:', ['Urceolate', 'Stated on the female papaya slide (slide 79).'], ['Tubular', 'Tubular is the male papaya (slide 72).'], ['Funnel-shaped', 'Kangkong is funnel-shaped (slide 73).'], ['Ligulate', 'Ligulate is the African daisy ray floret (slide 80).']],
    ['blab2-fv-pea', 'r', 78, 'Pea (Pisum sativum) has which corolla type?', ['Papilionaceous', 'Stated on the pea slide (slide 78).'], ['Labiate', 'Labiate is mayana and Leonurus (slides 71, 76).'], ['Campanulate', 'Campanulate is water bomb and yellow bell (slides 73–74).'], ['Salver-shaped', 'Salver-shaped is santan (slide 71).']],
    ['blab2-fv-u-gamo', 'u', 66, 'A flower is called gamopetalous when its:', ['Petals are fused', 'A gamopetalous flower has fused petals or corolla (slide 66).'], ['Petals are free from one another', 'That is the choripetalous or polypetalous flower (slide 65).'], ['Sepals and petals look alike', 'Gamopetalous refers to fused petals (slide 66).'], ['Stamens are fused to the petals', 'That is epipetalous (slide 145).']],
    ['blab2-fv-u-salver', 'u', 67, 'A salver-shaped corolla differs from a tubular one because:', ['Its lower part is cylindrical while the limb spreads out', 'Salver: cylindrical below, limb spreading; tubular: elongated like a tube (slide 67).'], ['It widens gradually from the base to the apex', 'That is funnel-shaped (slide 67).'], ['Its tube is ovoid with a short neck', 'That is urceolate (slide 68).'], ['It has two lips', 'That is labiate (slide 67).']],
    ['blab2-fv-u-urn', 'u', 68, 'The urceolate corolla is described as:', ['A tube ovoid or globose, contracted into a short neck, then expanded in a narrow limb, like an urn', 'Stated in the definitions (slide 68).'], ['A short tube opening into a flat strap', 'That is ligulate (slide 68).'], ['Lobes spreading from near the base like a wheel', 'That is rotate or stellate (slide 68).'], ['A broad, short tube widening upward like a bell', 'That is campanulate (slide 67).']],
    ['blab2-fv-u-labiate', 'u', 67, 'In a labiate corolla, the lower lip is formed by:', ['The three lower lobes', 'The upper lobes unite into the upper lip and the three lower ones form the lower lip (slide 67).'], ['The banner and the wings', 'Those belong to the papilionaceous flower (slide 67).'], ['The keel alone', 'The keel is part of the papilionaceous flower (slide 67).'], ['A flat strap from a short tube', 'That is ligulate (slide 68).']],
    ['blab2-fv-ap-funnel', 'ap', 73, 'A fused corolla spreads gradually from near its base to the apex. It should be recorded as:', ['Funnel-shaped, like kangkong', 'Funnel-shaped: gradually spreading from near the base to the apex (slides 67, 73).'], ['Campanulate, like water bomb', 'Campanulate is broad and short, widening like a bell (slide 73).'], ['Salver-shaped, like santan', 'Salver: cylindrical below, limb spreads (slide 71).'], ['Urceolate, like female papaya', 'Urceolate is urn-like (slide 79).']],
    ['blab2-fv-ap-papilio', 'ap', 76, 'A flower has a large upper petal, two wings and a keel. Its corolla type, and a lab example, is:', ['Papilionaceous, as in bean', 'Large upper petal, wings and keel = papilionaceous; bean is an example (slides 67, 76).'], ['Labiate, as in mayana', 'Labiate is two-lipped (slides 67, 71).'], ['Ligulate, as in African daisy', 'Ligulate is a strap (slide 80).'], ['Campanulate, as in yellow bell', 'Campanulate is bell-like (slide 74).']],
    ['blab2-fv-ap-bell', 'ap', 74, 'A corolla tube is broad and rather short, widening upward like a bell. Which plant on the slides has this corolla?', ['Yellow bell (Tecoma stans)', 'Campanulate (slide 74).'], ['Azucena (Polianthes tuberosa)', 'Azucena is tubular (slide 71).'], ['Santan (Ixora sp.)', 'Santan is salver-shaped (slide 71).'], ['Pea (Pisum sativum)', 'Pea is papilionaceous (slide 78).']],
    ['blab2-fv-an-daisy', 'an', 81, 'In one African daisy head, the outer florets have flat straps and the central florets spread from a cylindrical base. What does this show?', ['One head can carry two corolla types: ligulate ray florets and salver-shaped disc florets', 'Ray florets are ligulate; disc florets are salver-shaped (slides 80–81).'], ['All florets of a head share one corolla type', 'The slides give two types in one head (slide 81).'], ['The ray florets are urceolate and the disc florets tubular', 'Ray = ligulate; disc = salver-shaped (slide 81).'], ['The head is a single papilionaceous flower', 'The daisy florets are ligulate and salver-shaped (slide 81).']],
    ['blab2-fv-an-papaya', 'an', 79, 'Two papaya flowers are compared. Flower X has an elongated tube-like corolla; flower Y has an urn-shaped corolla with a short neck. Which conclusion is correct?', ['X is the male flower and Y is the female flower', 'Male papaya: tubular; female papaya: urceolate (slides 72, 79).'], ['X is the female flower and Y is the male flower', 'The female papaya is urceolate (slide 79).'], ['They are from different families, because their corollas differ', 'Both are papaya, Carica papaya (slides 72, 79).'], ['X is funnel-shaped and Y is campanulate', 'Tube-like = tubular; urn = urceolate (slides 67–68).']],
    ['blab2-fv-an-lips', 'an', 76, 'Mayana (Coleus blumei) and Leonurus are both described with which corolla, which tells you they share a two-lipped form?', ['Labiate (bilabiate)', 'Mayana: labiate; Leonurus: bilabiate (slides 71, 76).'], ['Papilionaceous', 'That is the bean, Vandasina and pea (slides 76–78).'], ['Ligulate', 'That is the African daisy ray floret (slide 80).'], ['Campanulate', 'That is water bomb and yellow bell (slides 73–74).']]
  ]
};
