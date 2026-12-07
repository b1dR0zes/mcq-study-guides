/* 7.2 Teeth, caries and fluorosis. Source: pp. 96–97. */
export default {
  slug: 'teeth-caries-fluorosis',
  number: '7.2',
  title: 'Teeth, caries and fluorosis',
  pages: [96, 97],
  intro: { html: 'Teeth are the hardest substance in the body. Caries starts as a soft patch of enamel and ends as a cavity. Fluoride prevents caries, but too much during tooth development mottles the enamel.', page: 96 },
  quick: [
    {
      type: 'diagram',
      id: 'tooth-diagram',
      art: 'tooth',
      title: 'Tooth structure',
      page: 96,
      caption: 'Simplified cross-section of a molar.',
      labels: { enamel: 'Enamel', dentin: 'Dentin', pulp: 'Pulp', ligament: 'Periodontal ligament', gum: 'Gum', cementum: 'Cementum', jawbone: 'Jawbone' },
      order: ['enamel', 'dentin', 'pulp'],
      orderTitle: 'Crown'
    },
    {
      type: 'table',
      id: 'tooth-parts',
      title: 'Parts of a tooth',
      page: 96,
      columns: [{ label: 'Part' }, { label: 'Description', recall: true }],
      rows: [
        ['Enamel', 'Hardest, white outer part; mostly calcium phosphate'],
        ['Dentin', 'Layer under the enamel; living cells that secrete a hard mineral'],
        ['Pulp', 'Softer, living inner part; carries blood vessels and nerves'],
        ['Cementum', 'Connective tissue binding the roots to the gums and jawbone'],
        ['Periodontal ligament', 'Tissue that holds the teeth tightly against the jaw']
      ]
    },
    {
      type: 'flow',
      id: 'caries-flow',
      title: 'How a cavity forms',
      page: 96,
      steps: [
        { title: 'Acid bacteria', text: 'Sugar-fermenting, acid-making Streptococcus mutans attacks the tooth.' },
        { title: 'Soft patch', text: 'A small patch of enamel demineralizes, often hidden in fissures or between teeth.' },
        { title: 'Spread', text: 'Damage spreads into the softer, sensitive dentine under the enamel.' },
        { title: 'Cavity', text: 'Weakened enamel collapses into a cavity, and the tooth is slowly destroyed.' }
      ]
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Caries can also attack <b>exposed roots</b> after gum recession.', page: 96 },
        { html: 'Fluorosis usually occurs where drinking water exceeds <b>2 ppm</b> fluoride, from excess intake during tooth development over a long period.', page: 97 },
        { html: 'A <b>short-term</b> accidental rise in water fluoride has little or no effect.', page: 97 }
      ]
    }
  ],
  full: [
    {
      id: 'tooth-structure',
      title: 'Tooth structure',
      page: 96,
      groups: [
        ['Teeth', [
          'The teeth are the hardest substance in the human body. They are essential for chewing and important in speech.',
          'Enamel: the hardest, white outer part, mostly calcium phosphate, a rock-hard mineral.',
          'Dentin: the layer under the enamel, made of living cells that secrete a hard mineral.',
          'Pulp: the softer, living inner structure, through which blood vessels and nerves run.',
          'Cementum: connective tissue that binds the roots firmly to the gums and jawbone.',
          'Periodontal ligament: tissue that helps hold the teeth tightly against the jaw.'
        ]]
      ]
    },
    {
      id: 'caries',
      title: 'Dental caries and its prevention',
      page: [96, 97],
      groups: [
        ['How caries forms', [
          ['Dental caries (tooth decay) is attributed to the sugar-fermenting, acid-producing Streptococcus mutans.', 96],
          ['The book adds that Streptococcus sobrinus is a Gram-positive, catalase-negative, non-motile, anaerobic streptococcus.', 96],
          ['First sign: a small patch of demineralized (softened) enamel, often hidden in the fissures (grooves) of teeth or between them.', 96],
          ['The damage spreads into the softer, sensitive dentine. Weakened enamel collapses into a cavity, and the tooth is progressively destroyed.', 96],
          ['Caries can also attack roots exposed by gum recession.', 96]
        ]],
        ['Prevention and fluoride in the body', [
          ['Accepted approaches: flossing and brushing, with fluoride given internally or applied to the teeth.', 96],
          ['Taken internally, fluoride in solution or rapidly soluble salts is absorbed to a somewhat variable degree.', 96],
          ['Absorbed fluoride is deposited mostly in bone or developing teeth; the rest is excreted by the kidneys.', 97],
          ['Fluoride is most concentrated in the surface layer of enamel, in both erupted and unerupted teeth.', 97]
        ]]
      ]
    },
    {
      id: 'fluorosis',
      title: 'Dental fluorosis',
      page: 97,
      groups: [
        ['Mottled enamel', [
          'Too much fluoride in the tissue fluids causes dental fluorosis (mottled enamel) (see <a href="@ch03/nonessential-fluoride-to-aluminum#fluoride-bromide">3.5 Fluoride</a>).',
          'Mottled enamel is chalky and soft, showing a loosely bound structure.',
          'Food pigments adsorb to this altered enamel, causing dark patches and the mottled look.'
        ]],
        ['When it occurs', [
          'Usually where drinking water fluoride exceeds 2 ppm, from excessive intake during tooth development over a long period.',
          'So a short-term accidental rise in water fluoride has little or no effect.',
          'The lethal adult dose of sodium fluoride is 2 to 5 g, against an average intake of 2.2 mg NaF a day, or its equivalent in water with 1 ppm fluoride.'
        ]]
      ]
    }
  ],
  summary: [
    'Enamel (calcium phosphate) over dentin over pulp (vessels, nerves); cementum and periodontal ligament anchor the tooth.',
    'Caries: Streptococcus mutans; starts as a soft enamel patch in fissures, spreads to dentine, collapses into a cavity; can attack exposed roots.',
    'Absorbed fluoride goes to bone and developing teeth; enamel surface holds the most.',
    'Fluorosis: water above 2 ppm during tooth development; chalky, soft, stained enamel. Lethal adult NaF dose 2 to 5 g.'
  ],
  rapid: [
    ['Hardest substance in the human body', 'the teeth', 96],
    ['Periodontal ligament', 'holds the teeth tightly against the jaw', 96],
    ['Where early caries hides', 'fissures of teeth or between teeth', 96],
    ['Where absorbed fluoride goes', 'bone or developing teeth; the rest excreted by the kidneys', 97],
    ['Where enamel fluoride is highest', 'the surface layer of enamel', 97],
    ['Appearance of mottled enamel', 'chalky and soft, with dark patches', 97]
  ],
  questions: [
    ['ch07-tc-enamel', 'r', 96, 'What is tooth enamel mostly made of?', ['Calcium phosphate', 'The book says enamel is mostly calcium phosphate (p. 96).'], ['Living cells that secrete a hard mineral', 'That describes dentin (p. 96).'], ['Connective tissue', 'Cementum is connective tissue (p. 96).'], ['Blood vessels and nerves', 'These run through the pulp (p. 96).']],
    ['ch07-tc-pulp', 'r', 96, 'Which part of the tooth carries blood vessels and nerves?', ['Pulp', 'The pulp is the softer, living inner part (p. 96).'], ['Enamel', 'Enamel is the hard outer part (p. 96).'], ['Cementum', 'Cementum binds the roots to gums and jawbone (p. 96).'], ['Periodontal ligament', 'It holds the teeth against the jaw (p. 96).']],
    ['ch07-tc-cementum', 'r', 96, 'Which tissue binds the roots of the teeth to the gums and jawbone?', ['Cementum', 'This is the book’s description (p. 96).'], ['Dentin', 'Dentin lies under the enamel (p. 96).'], ['Pulp', 'Pulp is the living inner structure (p. 96).'], ['Enamel', 'Enamel is the outer layer (p. 96).']],
    ['ch07-tc-mutans', 'r', 96, 'Which organism causes dental caries?', ['Streptococcus mutans', 'It is sugar-fermenting and acid-producing (p. 96).'], ['Staphylococcus aureus', 'Silver ion reduces S. aureus infection (p. 90).'], ['Helicobacter pylori', 'Bismuth is used against H. pylori (p. 75).'], ['Pseudomonas aeruginosa', 'Silver ion reduces P. aeruginosa infection (p. 90).']],
    ['ch07-tc-first-sign', 'r', 96, 'What is the first sign of caries formation?', ['A small patch of demineralized, softened enamel, often hidden in fissures or between teeth', 'This is the book’s first manifestation (p. 96).'], ['A cavity', 'The cavity forms later, when weakened enamel collapses (p. 96).'], ['Chalky, mottled enamel', 'That is dental fluorosis (p. 97).'], ['Tartar deposits', 'Tartar comes from calcium and magnesium in saliva (p. 95).']],
    ['ch07-tc-roots', 'r', 96, 'What caries risk arises when the gums recede?', ['Caries can attack the exposed roots', 'The book states this (p. 96).'], ['Dental fluorosis of the roots', 'Fluorosis comes from excess fluoride during tooth development (p. 97).'], ['None, since roots cannot decay', 'The book says exposed roots can be attacked (p. 96).'], ['Only the enamel can decay', 'The book says exposed roots can be attacked (p. 96).']],
    ['ch07-tc-mottle', 'u', 97, 'Why do teeth with fluorosis show dark patches?', ['Food pigments adsorb to the chalky, soft enamel', 'This is the book’s explanation (p. 97).'], ['Too little fluoride softens the enamel', 'Mottling comes from too much fluoride (p. 97).'], ['Streptococcus mutans stains them', 'The book blames food pigments (p. 97).'], ['Tartar builds up on them', 'The book blames food pigments on altered enamel (p. 97).']],
    ['ch07-tc-2ppm', 'r', 97, 'Dental fluorosis usually occurs where drinking water fluoride exceeds what level?', ['2 ppm', 'This is the book’s threshold (p. 97).'], ['1 ppm', 'Water with 1 ppm gives the average 2.2 mg NaF daily intake (p. 97).'], ['0.7 ppm', '0.7 to 1 ppm is the fluoridation target (p. 97).'], ['1500 ppm', 'This is the upper fluoride level of adult toothpaste (p. 95).']],
    ['ch07-ap-town', 'ap', 97, 'A town’s well water has held 3 ppm fluoride for many years. The children’s developing teeth are at risk of:', ['Fluorosis (mottled teeth)', 'Fluorosis usually occurs above 2 ppm over a long period during tooth development (p. 97).'], ['Nothing, because fluoride only prevents caries', 'Excess fluoride over time causes fluorosis (p. 97).'], ['Caries from fluoride deficiency', '3 ppm is an excess, not a deficiency (p. 97).'], ['Nothing, because the rise is short-term', 'The exposure here is long-term (p. 97).']]
  ]
};
