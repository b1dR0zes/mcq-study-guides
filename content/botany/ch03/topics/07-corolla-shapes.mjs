/* 3.7 Corolla shapes. Source: your Flowers, Fruits & Seeds study guide pp. 6–8 (the Flower deck has no corolla-shape slides). */
import { ICON } from '../../../../lib/figures-bot.mjs';

export default {
  slug: 'corolla-shapes',
  number: '3.7',
  title: 'Corolla shapes',
  pages: 'guide:6-8',
  intro: { html: 'Sort a corolla twice: petals <b>fused</b> (gamopetalous) or <b>free</b> (polypetalous), and <b>regular</b> (radial) or <b>irregular</b> (bilateral). Then match the shape.', page: 'guide:6' },
  quick: [
    {
      type: 'diagram',
      id: 'corolla-parts',
      art: 'corolla',
      title: 'Parts of a fused corolla',
      page: 'guide:6',
      caption: 'Simplified drawing.',
      labels: {
        limb: '<b>Limb</b>: the spreading part above',
        throat: '<b>Throat</b>: the junction of the two',
        tube: '<b>Tube</b>: the contracted part below'
      }
    },
    {
      type: 'figureGrid',
      id: 'reg-fused',
      title: 'Regular, fused petals',
      page: 'guide:6-8',
      items: [
        { svg: ICON.cRotate, label: 'Rotate / stellate', value: 'Wheel or star' },
        { svg: ICON.cCup, label: 'Cupuliform', value: 'Cup' },
        { svg: ICON.cBell, label: 'Campanulate', value: 'Bell' },
        { svg: ICON.cUrn, label: 'Urceolate', value: 'Urn' },
        { svg: ICON.cFunnel, label: 'Funnel-shaped', value: 'Funnel' },
        { svg: ICON.cTube, label: 'Tubular', value: 'Pipe' },
        { svg: ICON.cSalver, label: 'Salver-shaped', value: 'Tray on a pipe' }
      ],
      caption: 'Simplified drawings.'
    },
    {
      type: 'figureGrid',
      id: 'other-shapes',
      title: 'Irregular shapes and free petals',
      page: 'guide:6',
      items: [
        { svg: ICON.cLigule, label: 'Ligulate', value: 'Irregular, fused: strap' },
        { svg: ICON.cLabiate, label: 'Labiate', value: 'Irregular, fused: two lips' },
        { svg: ICON.cPapilio, label: 'Papilionaceous', value: 'Irregular, free: butterfly' },
        { svg: ICON.cRose, label: 'Rose family', value: 'Regular, free' },
        { svg: ICON.cCaryo, label: 'Caryophyllaceous', value: 'Regular, free' },
        { svg: ICON.cCross, label: 'Cruciform', value: 'Regular, free' }
      ],
      caption: 'Simplified drawings.'
    },
    {
      type: 'table',
      id: 'shape-table',
      title: 'Each shape with the plants to recognize',
      page: 'guide:7-8',
      columns: [{ label: 'Shape' }, { label: 'Description', recall: true }, { label: 'Examples', recall: true }],
      rows: [
        ['Tubular', 'Elongated; spreads like a tube (trumpet-shaped)', 'Azucena (Polianthes tuberosa), male papaya'],
        ['Salver-shaped', 'Lower part cylindrical, limb spreads flat', 'Santan (Ixora sp.)'],
        ['Funnel-shaped', 'Gradually spreads from near the base to the apex', 'Kangkong (Ipomoea aquatica), katyobong (Datura alba)'],
        ['Campanulate', 'Tube broad, rather short, widening upward like a bell', 'Water bomb (Ruellia tuberosa), yellow bell (Tecoma stans)'],
        ['Urceolate', 'Tube ovoid or globose, short neck, narrow limb: an urn', 'Female papaya'],
        ['Rotate / stellate', 'Lobes spread radiately from near the base, like a wheel or star', '—'],
        ['Papilionaceous', 'Family Fabaceae: large upper petal (banner or standard), 2 wings, keel', 'Bean (Phaseolus sp.), Vandasina (Vandasina retusa), pea (Pisum sativum)'],
        ['Labiate / bilabiate', 'Family Lamiaceae: upper lobes = upper lip; three lower lobes = lower lip', 'Mayana (Coleus blumei), Leonurus'],
        ['Ligulate', 'Short tube opening into an elongated, flat strap', 'African daisy (Osteospermum ecklonis): ray floret']
      ]
    },
    {
      type: 'photos',
      id: 'shape-photos',
      title: 'Recognize them',
      page: 'guide:7-8',
      items: [
        { src: 'bot/co-azucena.jpg', name: 'Azucena', sci: 'Polianthes tuberosa', note: 'Tubular' },
        { src: 'bot/co-male-papaya.jpg', name: 'Male papaya', sci: 'Carica papaya', note: 'Tubular' },
        { src: 'bot/co-santan.jpg', name: 'Santan', sci: 'Ixora sp.', note: 'Salver-shaped' },
        { src: 'bot/co-kangkong.jpg', name: 'Kangkong', sci: 'Ipomoea aquatica', note: 'Funnel-shaped' },
        { src: 'bot/co-katyobong.jpg', name: 'Katyobong', sci: 'Datura alba', note: 'Funnel-shaped' },
        { src: 'bot/co-waterbomb.jpg', name: 'Water bomb', sci: 'Ruellia tuberosa', note: 'Campanulate' },
        { src: 'bot/co-female-papaya.jpg', name: 'Female papaya', sci: 'Carica papaya', note: 'Urceolate' },
        { src: 'bot/co-bean.jpg', name: 'Bean', sci: 'Phaseolus sp.', note: 'Papilionaceous' },
        { src: 'bot/co-vandasina.jpg', name: 'Vandasina', sci: 'Vandasina retusa', note: 'Papilionaceous' },
        { src: 'bot/co-mayana.jpg', name: 'Mayana', sci: 'Coleus blumei', note: 'Labiate' },
        { src: 'bot/co-leonurus.jpg', name: 'Leonurus', note: 'Labiate (Lamiaceae)' },
        { src: 'bot/co-daisy.jpg', name: 'African daisy', sci: 'Osteospermum ecklonis', note: 'Ligulate ray florets' }
      ],
      caption: 'Photos from your study guide.'
    },
    {
      type: 'hook',
      items: ['Top to bottom like a singer: lips (<b>limb</b>), <b>throat</b>, windpipe (<b>tube</b>).', '<b>Papilio</b> = butterfly, so it has <b>wings</b>. Boat words: <b>banner</b> on top, <b>keel</b> at the bottom.']
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Look-alikes. Tubular: long pipe. Salver: pipe with a sudden flat top. Funnel: widens all the way. Campanulate: short and broad.', page: 'guide:7' },
        { html: 'Male papaya = <b>tubular</b>; female papaya = <b>urceolate</b>.', page: 'guide:7' },
        { html: 'Banner and standard are the <b>same petal</b>.', page: 'guide:8' },
        { html: 'Sunflower-type heads: ray floret = <b>ligulate</b>; disc floret = <b>salver-shaped</b>.', page: 'guide:8' }
      ]
    },
    {
      type: 'booknote',
      html: 'Your guide notes that papilionaceous appears on "gamopetalous" slides of an earlier deck but is charted as <b>irregular polypetalous</b>. Know both.',
      page: 'guide:6'
    }
  ],
  full: [
    {
      id: 'terms',
      title: 'Corolla terms',
      page: 'guide:6',
      groups: [
        ['Parts', ['Limb: the spreading part above. Throat: the junction of the two. Tube: the contracted part below.']],
        ['Fused or free', ['Gamopetalous (sympetalous) = petals fused. Polypetalous = petals free.', 'Regular = radial; irregular = bilateral.']],
        ['Groups', ['Regular, fused: rotate/stellate, cupuliform, campanulate, urceolate, funnel-shaped, tubular, salver-shaped.', 'Irregular, fused: ligulate (strap), labiate (two lips).', 'Irregular, free: papilionaceous (butterfly).', 'Regular, free: rose family, caryophyllaceous, cruciform.']]
      ]
    },
    {
      id: 'shapes',
      title: 'Shapes with examples',
      page: 'guide:7-8',
      groups: [
        ['Regular, fused', [['Tubular: elongated, spreads like a tube (trumpet-shaped); azucena (Polianthes tuberosa), male papaya.', 'guide:7'], ['Salver-shaped: lower part cylindrical, limb spreads flat; santan (Ixora sp.).', 'guide:7'], ['Funnel-shaped: gradually spreads from near the base to the apex; kangkong (Ipomoea aquatica), katyobong (Datura alba).', 'guide:7'], ['Campanulate: tube broad, rather short, widening upward like a bell; water bomb (Ruellia tuberosa), yellow bell (Tecoma stans).', 'guide:7'], ['Urceolate: tube ovoid or globose, short neck, narrow limb (an urn); female papaya.', 'guide:7'], ['Rotate / stellate: lobes spread radiately from near the base, like a wheel or star.', 'guide:8']]],
        ['Irregular', [['Papilionaceous: family Fabaceae; large upper petal (banner = standard), two wings, keel; bean (Phaseolus sp.), Vandasina retusa, pea (Pisum sativum).', 'guide:8'], ['Labiate / bilabiate: family Lamiaceae; upper lobes form the upper lip, three lower lobes the lower lip; mayana (Coleus blumei), Leonurus.', 'guide:8'], ['Ligulate: short tube opening into an elongated, flat strap; African daisy (Osteospermum ecklonis). Ray floret = ligulate; disc floret = salver-shaped.', 'guide:8']]]
      ]
    }
  ],
  summary: [
    'Corolla parts: limb (spreading, above), throat (junction), tube (below). Gamopetalous = fused; polypetalous = free. Regular = radial; irregular = bilateral.',
    'Tubular (azucena, male papaya); salver (santan); funnel (kangkong, katyobong); campanulate (water bomb, yellow bell); urceolate (female papaya); rotate = wheel/star.',
    'Papilionaceous: Fabaceae, banner/standard, 2 wings, keel. Labiate: Lamiaceae, two lips. Ligulate: strap, ray floret.'
  ],
  rapid: [
    ['Spreading part of a fused corolla', 'limb', 'guide:6'],
    ['Petals fused', 'gamopetalous (sympetalous)', 'guide:6'],
    ['Corolla shape of male papaya', 'tubular', 'guide:7'],
    ['Corolla shape of female papaya', 'urceolate', 'guide:7'],
    ['Corolla shape of santan', 'salver-shaped', 'guide:7'],
    ['Family with papilionaceous flowers', 'Fabaceae', 'guide:8'],
    ['Family with labiate flowers', 'Lamiaceae', 'guide:8'],
    ['Other name for the banner', 'standard', 'guide:8']
  ],
  questions: [
    ['bot3-co-parts', 'r', 'guide:6', 'In a fused corolla, what is the throat?', ['The junction between the limb and the tube', 'Limb above, tube below (guide p. 6).'], ['The spreading part above', 'That is the limb (guide p. 6).'], ['The contracted part below', 'That is the tube (guide p. 6).'], ['The ring of sepals', 'Sepals form the calyx (slide 2).']],
    ['bot3-co-gamo', 'r', 'guide:6', 'What does gamopetalous mean?', ['Petals fused', 'Also called sympetalous (guide p. 6).'], ['Petals free', 'That is polypetalous (guide p. 6).'], ['Petals absent', 'The term describes fused petals (guide p. 6).'], ['Petals in a radial pattern', 'Radial is regular (guide p. 6).']],
    ['bot3-co-papaya', 'r', 'guide:7', 'Which pair is correct for papaya corollas?', ['Male tubular, female urceolate', 'This is a must-know in the guide (guide p. 7).'], ['Male urceolate, female tubular', 'It is the other way round (guide p. 7).'], ['Both campanulate', 'Campanulate examples are water bomb and yellow bell (guide p. 7).'], ['Both salver-shaped', 'Salver example is santan (guide p. 7).']],
    ['bot3-co-salver', 'r', 'guide:7', 'A corolla has a cylindrical lower part and a limb that spreads flat. Which shape, and which example?', ['Salver-shaped; santan', 'This is the salver description (guide p. 7).'], ['Funnel-shaped; kangkong', 'Funnel widens gradually from the base (guide p. 7).'], ['Tubular; azucena', 'Tubular spreads like a tube (guide p. 7).'], ['Urceolate; female papaya', 'Urceolate is urn-shaped (guide p. 7).']],
    ['bot3-co-funnel', 'r', 'guide:7', 'Kangkong and katyobong have which corolla shape?', ['Funnel-shaped', 'Gradually spreads from near the base to the apex (guide p. 7).'], ['Campanulate', 'Campanulate examples are water bomb and yellow bell (guide p. 7).'], ['Labiate', 'Labiate examples are mayana and Leonurus (guide p. 8).'], ['Rotate', 'Rotate spreads radiately from near the base (guide p. 8).']],
    ['bot3-co-bell', 'r', 'guide:7', 'A broad, rather short tube widening upward like a bell is:', ['Campanulate', 'Examples: water bomb, yellow bell (guide p. 7).'], ['Urceolate', 'Urceolate has a globose tube and short neck (guide p. 7).'], ['Cruciform', 'Cruciform has free petals (guide p. 6).'], ['Ligulate', 'Ligulate is a flat strap (guide p. 8).']],
    ['bot3-co-papilio', 'r', 'guide:8', 'Papilionaceous corollas belong to which family, and what petals do they have?', ['Fabaceae; banner (standard), two wings, keel', 'Examples: bean, Vandasina, pea (guide p. 8).'], ['Lamiaceae; upper and lower lips', 'That is labiate (guide p. 8).'], ['Lamiaceae; a flat strap', 'The guide describes ligulate as a strap (guide p. 8).'], ['Fabaceae; four petals in a cross', 'A cross is cruciform (guide p. 6).']],
    ['bot3-co-labiate', 'r', 'guide:8', 'Mayana (Coleus blumei) has which corolla shape?', ['Labiate (bilabiate)', 'Lamiaceae: upper lip and three-lobed lower lip (guide p. 8).'], ['Papilionaceous', 'Papilionaceous examples are bean and Vandasina (guide p. 8).'], ['Tubular', 'Tubular examples are azucena and male papaya (guide p. 7).'], ['Rotate', 'Rotate is wheel-like (guide p. 8).']],
    ['bot3-co-ray', 'r', 'guide:8', 'In African daisy, ray florets and disc florets have which corollas?', ['Ray ligulate, disc salver-shaped', 'This is on the ligulate diagram (guide p. 8).'], ['Ray salver-shaped, disc ligulate', 'It is the other way round (guide p. 8).'], ['Both labiate', 'Labiate is Lamiaceae (guide p. 8).'], ['Both papilionaceous', 'Papilionaceous is Fabaceae (guide p. 8).']]
  ]
};
