/* 7.1 Dental products and toothpaste ingredients. Source: p. 95. */
const S = (n) => `<sub>${n}</sub>`;
export default {
  slug: 'toothpaste-ingredients',
  number: '7.1',
  title: 'Dental products and toothpaste ingredients',
  pages: [95, 95],
  intro: { html: 'A toothpaste is a mix of ingredient groups, each with one job. Fluoride fights cavities; the others kill plaque bacteria, carry away debris, stop tartar, polish and whiten.', page: 95 },
  quick: [
    {
      type: 'table',
      id: 'toothpaste-groups',
      title: 'Toothpaste ingredient groups',
      page: 95,
      columns: [{ label: 'Group' }, { label: 'Job', recall: true }, { label: 'Examples', recall: true }],
      rows: [
        ['Fluoride', 'Helps prevent cavities', 'Sodium fluoride (most common); sodium monofluorophosphate'],
        ['Antimicrobials', 'Attack harmful plaque bacteria', 'Bactericidal: triclosan. Bacteriostatic: zinc chloride, zinc citrate'],
        ['Surfactants and foaming agents', 'Carry away debris in the mouth and between teeth', 'Sodium lauryl sulfate, aluminum lauryl sulfate'],
        ['Anti-tartar (water-softening) agents', 'Pull calcium and magnesium from saliva so no tartar deposits', 'Tetrasodium pyrophosphate'],
        ['Abrasives', 'Clean and polish', 'Silicon dioxide, titanium dioxide, baking soda'],
        ['Whitening agents', 'Whiten, for marketability', 'Hydrogen peroxide, sodium carbonate peroxide']
      ]
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Anti-tartar agents <b>cannot remove</b> tartar that has already formed.', page: 95 },
        { html: 'Adult toothpaste fluoride is about <b>1000 to no more than 1500 ppm</b>.', page: 95 },
        { html: 'Baking soda also keeps the mouth <b>alkaline</b>, which plaque bacteria do not like.', page: 95 }
      ]
    }
  ],
  full: [
    {
      id: 'dental-overview',
      title: 'Dental products',
      page: 95,
      groups: [
        ['Scope', [
          'Dental products clean and protect the teeth and their accessories, such as dentures, crowns and implants.',
          'The pharmacist’s focus: polishing, cleaning, desensitizing and anticaries agents.'
        ]],
        ['Fluoride and antimicrobials', [
          'Fluoride is a popular active ingredient because it helps prevent cavities.',
          `Sodium fluoride is the most common; sodium monofluorophosphate (Na${S(2)}PO${S(3)}F) is an alternative.`,
          'An average adult toothpaste holds about 1000 to no more than 1500 parts per million (ppm) fluoride.',
          'Antimicrobials attack the harmful bacteria of dental plaque: bactericidal (triclosan) or bacteriostatic (zinc chloride, zinc citrate).'
        ]],
        ['Surfactants and anti-tartar agents', [
          'Surfactants (detergents) and foaming agents, such as sodium lauryl sulfate and aluminum lauryl sulfate, carry away debris that builds up in the mouth and between teeth.',
          'Anti-tartar or water-softening agents, such as tetrasodium pyrophosphate, pull magnesium and calcium out of the saliva so they do not deposit on teeth as tartar.',
          'Tartar that has already formed cannot be removed by these agents.'
        ]],
        ['Abrasives, whiteners and extras', [
          'Abrasives used today: silicon dioxide and titanium dioxide.',
          'Baking soda is an inexpensive, mild abrasive. It whitens mildly and keeps the mouth alkaline, which plaque bacteria dislike.',
          'Whitening agents (hydrogen peroxide, sodium carbonate peroxide) are added for marketability (see <a href="@ch06/oxidative-antimicrobials#hydrogen-peroxide">6.4 Hydrogen peroxide</a>).',
          'Other added ingredients: flavors, herbs, calcium, mouthwash, vitamins, enzymes, coloring, thickeners, water softeners and sweeteners.'
        ]]
      ]
    }
  ],
  summary: [
    'Dental agents for the pharmacist: polishing, cleaning, desensitizing, anticaries.',
    'Fluoride: sodium fluoride or sodium monofluorophosphate, about 1000 to 1500 ppm in adult toothpaste.',
    'Triclosan is bactericidal; zinc chloride and citrate are bacteriostatic. Lauryl sulfates carry debris away.',
    'Tetrasodium pyrophosphate stops new tartar but cannot remove old tartar. Abrasives: silicon and titanium dioxides, baking soda.'
  ],
  rapid: [
    ['Four dental agent groups of interest to the pharmacist', 'polishing, cleaning, desensitizing, anticaries', 95],
    ['Bacteriostatic toothpaste antimicrobials', 'zinc chloride, zinc citrate', 95],
    ['Toothpaste surfactants', 'sodium lauryl sulfate, aluminum lauryl sulfate', 95],
    ['Toothpaste anti-tartar agent', 'tetrasodium pyrophosphate', 95],
    ['Toothpaste whitening agents', 'hydrogen peroxide, sodium carbonate peroxide', 95],
    ['Inexpensive mild abrasive in toothpaste', 'baking soda', 95]
  ],
  questions: [
    ['ch07-tp-mfp', 'r', 95, 'Which fluoride compound is the book’s alternative to sodium fluoride in toothpaste?', ['Sodium monofluorophosphate', 'The book names it as the alternative (p. 95).'], ['Tetrasodium pyrophosphate', 'It is an anti-tartar agent (p. 95).'], ['Sodium lauryl sulfate', 'It is a surfactant and foaming agent (p. 95).'], ['Triclosan', 'Triclosan is a bactericidal antimicrobial (p. 95).']],
    ['ch07-tp-ppm', 'r', 95, 'How much fluoride does an average adult toothpaste contain?', ['About 1000 to no more than 1500 ppm', 'This is the book’s range (p. 95).'], ['0.7 to 1 ppm', 'That is the target for fluoridated water (p. 97).'], ['2 ppm', 'Fluorosis occurs where drinking water exceeds 2 ppm (p. 97).'], ['A 2% solution', '2% is the strength of topical fluoride solutions (p. 98).']],
    ['ch07-tp-triclosan', 'u', 95, 'How do triclosan and zinc chloride differ as toothpaste antimicrobials?', ['Triclosan is bactericidal; zinc chloride is bacteriostatic', 'This is the book’s split (p. 95).'], ['Triclosan is bacteriostatic; zinc chloride is bactericidal', 'This reverses the book (p. 95).'], ['Both are surfactants', 'The surfactants are sodium and aluminum lauryl sulfate (p. 95).'], ['Both are whitening agents', 'The whitening agents are hydrogen peroxide and sodium carbonate peroxide (p. 95).']],
    ['ch07-tp-tartar', 'u', 95, 'How do anti-tartar agents such as tetrasodium pyrophosphate work?', ['They pull calcium and magnesium out of saliva so these do not deposit as tartar', 'This is the book’s mechanism (p. 95).'], ['They dissolve tartar already on the teeth', 'They cannot remove tartar that has already formed (p. 95).'], ['They kill plaque bacteria', 'That is the antimicrobials’ job (p. 95).'], ['They carry debris away by foaming', 'That is the surfactants’ job (p. 95).']],
    ['ch07-tp-existing', 'a', 95, 'A patient with heavy tartar asks whether an anti-tartar toothpaste will remove it. What does the book say?', ['No: these agents cannot remove tartar that has already formed', 'The book states this limit (p. 95).'], ['Yes: tetrasodium pyrophosphate dissolves it', 'The book says formed tartar cannot be removed this way (p. 95).'], ['Yes, if combined with baking soda', 'Baking soda is a mild abrasive and whitener (p. 95).'], ['Yes, if combined with a whitening agent', 'Whitening agents are added for marketability (p. 95).']],
    ['ch07-tp-baking-soda', 'u', 95, 'Besides mild whitening, how does baking soda help in toothpaste?', ['It keeps the mouth alkaline, which plaque bacteria dislike', 'This is the book’s point (p. 95).'], ['It supplies fluoride', 'Fluoride comes from sodium fluoride or monofluorophosphate (p. 95).'], ['It foams to carry debris away', 'Surfactants and foaming agents do this (p. 95).'], ['It removes calcium from saliva', 'Anti-tartar agents do this (p. 95).']],
    ['ch07-tp-abrasives', 'r', 95, 'Which abrasives does the book say are used today?', ['Silicon dioxide and titanium dioxide', 'These are the book’s abrasives (p. 95).'], ['Sodium lauryl sulfate and aluminum lauryl sulfate', 'These are surfactants (p. 95).'], ['Hydrogen peroxide and sodium carbonate peroxide', 'These are whitening agents (p. 95).'], ['Zinc chloride and zinc citrate', 'These are bacteriostatic antimicrobials (p. 95).']]
  ]
};
