/* 2.1 Exercise 13: the morphology of the flower. Source: lab discussion slides 41–63
 * (gumamela 42–46, bean and orchid 47–55, perfect vs imperfect 56, sunflower 57–58, papaya 59–60, secretory structures 61–63).
 * Lecture Flowers slides 24, 26, 27, 32 for the definitions the lab slides leave out. */
import { ICON } from '../../../../lib/figures-bot.mjs';

export default {
  slug: 'flower-morphology',
  number: '2.1',
  title: 'Exercise 13: Flower morphology',
  pages: [41, 63],
  intro: { html: 'Flowers are <b>modified leaves</b> that develop from a <b>thickened receptacle</b>. Know four model flowers: <b>gumamela</b> (actinomorphic, complete), <b>bean</b> and <b>orchid</b> (zygomorphic), <b>sunflower</b> (composite) and <b>papaya</b> (imperfect: staminate or pistillate).', page: 42 },
  quick: [
    {
      type: 'diagram',
      id: 'gumamela',
      art: 'flower4',
      title: 'A complete, actinomorphic flower: gumamela (Hibiscus rosa-sinensis)',
      page: [43, 46],
      caption: 'Simplified drawing. The gumamela slides also label the staminal column, the locule and the ovarian wall.',
      labels: {
        stigma: '<b>Stigma</b>',
        style: '<b>Style</b>',
        anther: '<b>Anther</b>',
        fil: '<b>Filament</b> (anther + filament = stamen; stamens = androecium)',
        ovary: '<b>Ovary</b>: locule, ovarian wall (gynoecium)',
        recept: '<b>Receptacle</b>',
        ped: '<b>Peduncle</b>',
        petal: '<b>Petal</b>',
        ovule: '<b>Ovule</b>',
        sepal: '<b>Sepal</b>: all 4 whorls present'
      }
    },
    {
      type: 'figureGrid',
      id: 'flower-types',
      title: 'Types of flowers',
      page: [43, 60],
      items: [
        { svg: ICON.symActino, label: 'Actinomorphic', value: 'Gumamela' },
        { svg: ICON.symZygo, label: 'Zygomorphic (irregular)', value: 'Bean, orchid' },
        { svg: ICON.complete, label: 'Complete', value: '4 whorls: gumamela' },
        { svg: ICON.staminate, label: 'Staminate (imperfect)', value: 'Male papaya: 3 whorls' },
        { svg: ICON.pistillate, label: 'Pistillate (imperfect)', value: 'Female papaya: 3 whorls' }
      ],
      caption: 'Simplified drawings.'
    },
    {
      type: 'table',
      id: 'type-defs',
      title: 'What each type means',
      page: [56, 60],
      columns: [{ label: 'Type' }, { label: 'Meaning', recall: true }, { label: 'Lab example', recall: true }],
      rows: [
        ['Actinomorphic', 'Can be divided into equal halves along multiple planes (Lec Flowers slide 24)', 'Gumamela'],
        ['Zygomorphic (irregular)', 'Can be divided into equal halves along only one plane (Lec Flowers slide 24)', 'Bean, orchid'],
        ['Complete', 'All four whorls (Lec Flowers slide 26)', 'Gumamela: 4 whorls'],
        ['Perfect', 'Both stamens and carpels (Lec Flowers slide 27)', 'Gumamela'],
        ['Imperfect', 'Stamens or carpels, not both (Lec Flowers slide 27)', 'Papaya: staminate (male) and pistillate (female) flowers, 3 whorls each'],
        ['Composite', 'A group of flowers on a stalk (pedicel)', 'Sunflower (Helianthus annuus): disc florets and ray florets']
      ]
    },
    {
      type: 'table',
      id: 'zygo-parts',
      title: 'The two zygomorphic flowers',
      page: [47, 53],
      columns: [{ label: 'Flower' }, { label: 'Parts labelled', recall: true }],
      rows: [
        ['Bean (Phaseolus)', '3 petals: banner, wings, keel; stamen; pistil'],
        ['Orchid', 'Sepals, ordinary petals, labellum; stigma, pollinia with anther, column, ovary']
      ]
    },
    {
      type: 'photos',
      id: 'model-flowers',
      title: 'The model flowers',
      page: [43, 60],
      items: [
        { src: 'bot/fl-hibiscus.jpg', name: 'Gumamela', sci: 'Hibiscus rosa-sinensis', note: 'Actinomorphic, complete' },
        { src: 'bot/fl-orchid.jpg', name: 'Orchid', note: 'Zygomorphic: labellum, column, pollinia' },
        { src: 'bot/co-bean.jpg', name: 'Bean', sci: 'Phaseolus sp.', note: 'Zygomorphic: banner, wings, keel' },
        { src: 'bot/fl-sunflower.jpg', name: 'Sunflower', sci: 'Helianthus annuus', note: 'Composite: ray and disc florets' },
        { src: 'bot/fl-papaya-male.jpg', name: 'Male papaya', sci: 'Carica papaya', note: 'Staminate, imperfect' },
        { src: 'bot/fl-papaya-female.jpg', name: 'Female papaya', sci: 'Carica papaya', note: 'Pistillate, imperfect' }
      ],
      caption: 'Photos from the lecture study guide.'
    },
    {
      type: 'hook',
      items: ['Orchid parts as a stage: the <b>labellum</b> is the landing <b>lip</b>, the <b>column</b> is the pillar, and the <b>pollinia</b> are pollen packed in parcels on top.']
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Bean petals: <b>banner</b> on top, two <b>wings</b>, <b>keel</b> below.', page: 47 },
        { html: 'Papaya flowers are <b>imperfect</b>: male and female each have <b>3 whorls</b>.', page: [59, 60] },
        { html: 'A sunflower “flower” is a <b>composite</b>: many florets (disc and ray) on one stalk.', page: 57 }
      ]
    },
    {
      type: 'booknote',
      html: 'Slides 61–63 show “secretory structures associated with the flowers” on rose (Rosa sp.) and Viola sp. petals but do not name them. The lecture names a <b>nectary</b> on the squash flower drawings (Lec Flowers slide 32). No quiz item asks you to name the rose or Viola structure.',
      page: [61, 63]
    },
    {
      type: 'booknote',
      html: 'The bean is printed “Phaseolus radiates” on slides 47–55 and “Phaseolus sp.” in Exercise 14. The definitions of the flower types are not written on slide 56, so this page gives the lecture’s.',
      page: [47, 56]
    }
  ],
  full: [
    {
      id: 'actino',
      title: 'Actinomorphic and complete: gumamela',
      page: [41, 46],
      groups: [
        ['Objectives', [['Identify the vegetative and reproductive parts of the flower, differentiate the types of flowers, and identify the secretory structures associated with the flower.', 41]]],
        ['Gumamela (Hibiscus rosa-sinensis)', [['Flowers are modified leaves that develop from a thickened receptacle.', 42], ['Androecium and gynoecium labelled.', 43], ['4 whorls; receptacle; peduncle.', 44], ['Staminal column; stamen; filament; anther.', 45], ['Ovule; locule; ovarian wall.', 46]]]
      ]
    },
    {
      id: 'zygo',
      title: 'Irregular (zygomorphic): bean and orchid',
      page: [47, 55],
      groups: [
        ['Bean', [['3 petals: banner, wings, keel; stamen; pistil.', 47]]],
        ['Orchid', [['Sepals, ordinary petals, labellum.', 50], ['Stigma, pollinia with anther, column, ovary.', 53]]],
        ['Symmetry', [['Actinomorphic: equal halves along multiple planes. Zygomorphic: along only one plane.', 'lflr:24']]]
      ]
    },
    {
      id: 'types',
      title: 'Perfect, imperfect and composite',
      page: [56, 63],
      groups: [
        ['Perfect vs imperfect', [['Perfect: both stamens and carpels. Imperfect: one or the other.', 'lflr:27'], ['Complete: all four whorls.', 'lflr:26']]],
        ['Composite: sunflower (Helianthus annuus)', [['A group of flowers on a stalk (pedicel): disc florets and ray florets.', 57], ['Floret labels: sepal, petal, pistil (stigma, style, ovary); 4 whorls.', 58]]],
        ['Imperfect: papaya (Carica papaya)', [['Staminate (male) and pistillate (female) flowers, 3 whorls each.', 59]]],
        ['Secretory structures', [['Shown on rose (Rosa sp.) and Viola sp. petals.', 61]]]
      ]
    }
  ],
  summary: [
    'Flowers are modified leaves from a thickened receptacle. Gumamela: actinomorphic, complete, 4 whorls; staminal column.',
    'Zygomorphic: bean (banner, wings, keel) and orchid (labellum, column, pollinia).',
    'Composite: sunflower, disc and ray florets on one stalk. Imperfect: papaya staminate and pistillate flowers, 3 whorls each.'
  ],
  rapid: [
    ['Flowers develop from a thickened…', 'receptacle', 42],
    ['Scientific name of gumamela', 'Hibiscus rosa-sinensis', 43],
    ['The 3 petals of the bean flower', 'banner, wings, keel', 47],
    ['Lip petal of the orchid', 'labellum', 53],
    ['Orchid structure bearing stigma and pollinia', 'column', 53],
    ['Two floret types of sunflower', 'disc and ray', 57],
    ['Whorls in each papaya flower', '3', 59]
  ],
  questions: [
    ['blab2-fm-recept', 'r', 42, 'Flowers are modified leaves that develop from a:', ['Thickened receptacle', 'Stated on the gumamela slide (slide 42).'], ['Leaf scar', 'A leaf scar is left after a leaf is removed (slide 21).'], ['Staminal column', 'The staminal column is part of the gumamela androecium (slide 45).'], ['Ovarian wall', 'The ovarian wall surrounds the locule (slide 46).']],
    ['blab2-fm-hibiscus', 'r', 43, 'The scientific name of gumamela is:', ['Hibiscus rosa-sinensis', 'Stated on the gumamela slides (slide 43).'], ['Helianthus annuus', 'That is sunflower (slide 57).'], ['Carica papaya', 'That is papaya (slide 59).'], ['Ricinus communis', 'That is the castor oil plant (slide 154).']],
    ['blab2-fm-bean', 'r', 47, 'The three petals of the bean flower are the:', ['Banner, wings and keel', 'Stated on the bean slide (slide 47).'], ['Labellum, column and pollinia', 'Those are orchid parts (slide 53).'], ['Limb, throat and tube', 'Those are parts of a fused corolla (slide 66).'], ['Disc, ray and pedicel', 'Disc and ray are sunflower florets (slide 57).']],
    ['blab2-fm-labellum', 'r', 50, 'In the orchid flower, the specialized lip petal is the:', ['Labellum', 'The orchid slide labels sepals, ordinary petals and the labellum (slide 50).'], ['Keel', 'The keel is a bean petal (slide 47).'], ['Column', 'The column bears the stigma and pollinia (slide 53).'], ['Banner', 'The banner is a bean petal (slide 47).']],
    ['blab2-fm-pollinia', 'r', 53, 'In the orchid, pollen is carried in masses with the anther called:', ['Pollinia', 'The slide labels pollinia with anther (slide 53).'], ['Labellum', 'The labellum is the lip petal (slide 50).'], ['Staminal column', 'The staminal column is in gumamela (slide 45).'], ['Ray florets', 'Ray florets are in the sunflower head (slide 57).']],
    ['blab2-fm-composite', 'r', 57, 'A composite flower is:', ['A group of flowers on a stalk (pedicel)', 'Stated on the sunflower slide (slide 57).'], ['A flower with all four whorls', 'That is a complete flower (Lec Flowers slide 26).'], ['A flower with fused petals', 'That is a gamopetalous flower (slide 66).'], ['A flower with stamens or carpels only', 'That is an imperfect flower (Lec Flowers slide 27).']],
    ['blab2-fm-papaya', 'r', 59, 'The staminate and pistillate flowers of papaya each have:', ['3 whorls', 'Male (3 whorls), female (3 whorls) (slide 59).'], ['4 whorls', 'Gumamela has 4 whorls (slide 44).'], ['2 whorls', 'The slide gives 3 whorls each (slide 59).'], ['5 whorls', 'The slide gives 3 whorls each (slide 59).']],
    ['blab2-fm-u-complete', 'u', 44, 'Gumamela is called a complete flower because it has:', ['All four whorls', 'Gumamela shows 4 whorls; complete = all four whorls (slide 44; Lec Flowers slide 26).'], ['Only stamens', 'A flower with only stamens is imperfect (Lec Flowers slide 27).'], ['Equal halves along only one plane', 'That is zygomorphic (Lec Flowers slide 24).'], ['Many florets on one stalk', 'That is a composite flower (slide 57).']],
    ['blab2-fm-u-imperfect', 'u', 59, 'Papaya flowers are called imperfect because:', ['Each flower has either stamens or a pistil, not both', 'Papaya has staminate and pistillate flowers (slide 59; Lec Flowers slide 27).'], ['They lack a receptacle', 'Flowers develop from a receptacle (slide 42).'], ['They are zygomorphic', 'Imperfect refers to the sex parts (Lec Flowers slide 27).'], ['They grow in a composite head', 'A composite flower is the sunflower (slide 57).']],
    ['blab2-fm-u-zygo', 'u', 47, 'The bean flower is zygomorphic because it:', ['Can be divided into equal halves along only one plane', 'Zygomorphic = one plane (Lec Flowers slide 24); bean is the lab example (slide 47).'], ['Can be divided into equal halves along multiple planes', 'That is actinomorphic, like gumamela (Lec Flowers slide 24).'], ['Lacks one of the four whorls', 'That is an incomplete flower (Lec Flowers slide 26).'], ['Has staminate and pistillate flowers', 'That is papaya, imperfect (slide 59).']],
    ['blab2-fm-u-sunflower', 'u', 57, 'A single sunflower “flower” is best understood as:', ['Many florets, disc and ray, grouped on one stalk', 'A composite flower is a group of flowers on a stalk (slides 57–58).'], ['One complete flower with very many petals', 'Each ray and disc is a floret (slide 57).'], ['One imperfect flower with 3 whorls', '3 whorls describe papaya (slide 59).'], ['A zygomorphic flower with a labellum', 'The labellum is the orchid’s (slide 50).']],
    ['blab2-fm-ap-gumamela', 'ap', 44, 'A flower has sepals, petals, stamens and a pistil, and can be cut into equal halves through several planes. It is best described as:', ['Actinomorphic and complete, like gumamela', 'Multiple planes = actinomorphic; four whorls = complete (slide 44; Lec Flowers slides 24, 26).'], ['Zygomorphic and complete, like bean', 'Bean divides along only one plane (Lec Flowers slide 24).'], ['Actinomorphic and imperfect, like papaya', 'It has stamens and a pistil, so it is not imperfect (Lec Flowers slide 27).'], ['A composite flower, like sunflower', 'A composite is many florets on a stalk (slide 57).']],
    ['blab2-fm-ap-female', 'ap', 59, 'A papaya flower has a stigma, style and ovary but no anthers. It is a:', ['Pistillate, imperfect flower', 'Pistil only = pistillate; papaya flowers are imperfect (slide 59).'], ['Staminate, imperfect flower', 'Staminate flowers carry the stamens (slide 59).'], ['Complete flower', 'Papaya flowers have 3 whorls, not 4 (slide 59).'], ['Composite flower', 'Composite is the sunflower (slide 57).']],
    ['blab2-fm-ap-orchid', 'ap', 53, 'A flower has one enlarged lip petal and a central column carrying the stigma and pollinia. It is most likely:', ['An orchid, a zygomorphic flower', 'Labellum, column and pollinia are orchid labels (slides 50, 53).'], ['A bean, a zygomorphic flower', 'Bean shows banner, wings and keel (slide 47).'], ['A gumamela, an actinomorphic flower', 'Gumamela shows a staminal column, not pollinia (slide 45).'], ['A sunflower, a composite flower', 'Sunflower shows ray and disc florets (slide 57).']]
  ]
};
