/* 9.2 Emulsifying, suspending, flocculating and wetting agents. Source: pp. 113–114. */
export default {
  slug: 'dispersion-agents',
  number: '9.2',
  title: 'Emulsifying, suspending, flocculating and wetting agents',
  pages: [113, 114],
  intro: { html: 'Suspensions and emulsions need help to stay even. Emulsifying agents hold an emulsion together and suspending agents thicken the liquid. Flocculating agents, wetting agents and dispersants control how the particles behave.', page: 113 },
  quick: [
    {
      type: 'table',
      id: 'dispersion-roles',
      title: 'Dispersion helpers',
      page: [113, 114],
      columns: [{ label: 'Agent' }, { label: 'Job', recall: true }, { label: 'Examples', recall: true }],
      rows: [
        ['Emulsifying agents', 'Keep the dispersed phase and medium of an emulsion stable', 'Anionic, cationic, ampholytic and nonionic surfactants of high molecular weight'],
        ['Suspending agents', 'Increase the viscosity of the continuous phase', 'Methylcellulose, carboxymethylcellulose, gelatin, carbopol, veegum, bentonite'],
        ['Flocculating agents', 'Flocculate suspended particles', 'Electrolytes, polymers or surfactants'],
        ['Wetting agents', 'Lower interfacial tension so solid particles interact with the medium', 'Surfactants'],
        ['Dispersants', 'Carry ionic charge, raise zeta potential, discourage aggregation', 'Darvan, daxads, maraspearses']
      ]
    },
    {
      type: 'numbers',
      id: 'valence-numbers',
      items: [
        { n: '1000×', label: 'Trivalent vs monovalent ions as flocculating electrolytes', page: 113 },
        { n: '100×', label: 'Trivalent vs divalent ions as flocculating electrolytes', page: 113 }
      ]
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'An electrolyte’s flocculating power depends on the <b>valence</b> of its ion.', page: 113 },
        { html: 'Sodium carboxymethylcellulose is for <b>injectable</b> suspensions; carbopol is for <b>external</b> ones.', page: 113 },
        { html: 'Dispersants <b>raise</b> the zeta potential, which discourages particles from breaking the energy barrier and clumping.', page: 114 }
      ]
    }
  ],
  full: [
    {
      id: 'emulsifying-suspending',
      title: 'Emulsifying and suspending agents',
      page: 113,
      groups: [
        ['Emulsifying agents', [
          'They maintain the stability of the dispersed phase and dispersion medium in an emulsion.',
          'They are classed as anionic, cationic, ampholytic and nonionic surfactants, and have high molecular weight (see <a href="@ch09/overview-surfactants#surfactants">9.1 Surfactants</a>).'
        ]],
        ['Suspending agents', [
          'They increase the viscosity of the continuous phase.',
          'Official (USP 38 / NF 33): methylcellulose, carboxymethylcellulose and bentonite.',
          'Also gelatin and hydroxypropylmethyl cellulose.',
          'Sodium carboxymethylcellulose (USP 38 / NF 33) for injectable suspensions; carbopol for external suspensions.',
          'Clays such as veegum and bentonite.'
        ]]
      ]
    },
    {
      id: 'flocculating',
      title: 'Flocculating agents',
      page: 113,
      groups: [
        ['Types and strength', [
          'Flocculating agents can be electrolytes, polymers or surfactants.',
          'How well an electrolyte flocculates particles normally depends on the valence of its ion.',
          'Trivalent ions are 1000 times more effective than monovalent ions and 100 times more effective than divalent ions.',
          'The book’s example ions: ammonium, potassium, sodium, lithium (printed “Li+++”), chloride and magnesium.'
        ], [{ type: 'booknote', id: 'ion-note', html: 'The book prints lithium as “Li+++” and lists the example ions without saying which are mono-, di- or trivalent. The site repeats the list as printed, and no question tests it.', page: 113 }]]
      ]
    },
    {
      id: 'wetting-dispersants',
      title: 'Wetting agents and dispersants',
      page: 114,
      groups: [
        ['Wetting agents', [
          'They reduce interfacial tension and increase the interaction between the solid particles of the dispersed phase and the dispersion medium.',
          'Example: surfactants.'
        ]],
        ['Dispersants', [
          'They carry good ionic charge and increase the zeta potential of the system.',
          'This discourages suspended particles from breaking the energy barrier and forming aggregates.',
          'Examples: darvan, daxads, maraspearses.'
        ]]
      ]
    }
  ],
  summary: [
    'Emulsifying agents: high molecular weight surfactants that keep emulsions stable.',
    'Suspending agents thicken the continuous phase: methylcellulose, carboxymethylcellulose, gelatin, hydroxypropylmethyl cellulose, sodium carboxymethylcellulose (injectable), carbopol (external), veegum, bentonite.',
    'Flocculating electrolytes: power rises with valence; trivalent ions are 1000 times monovalent and 100 times divalent.',
    'Wetting agents (surfactants) lower interfacial tension. Dispersants (darvan, daxads, maraspearses) raise zeta potential.'
  ],
  rapid: [
    ['Suspending agent for injectable suspensions', 'sodium carboxymethylcellulose', 113],
    ['Suspending agent for external suspensions', 'carbopol', 113],
    ['Clay suspending agents', 'veegum and bentonite', 113],
    ['Three kinds of flocculating agents', 'electrolytes, polymers, surfactants', 113],
    ['Dispersant examples', 'darvan, daxads, maraspearses', 114]
  ],
  questions: [
    ['ch09-da-suspending', 'r', 113, 'What do suspending agents do?', ['Increase the viscosity of the continuous phase', 'This is the book’s definition (p. 113).'], ['Lower interfacial tension so particles are wetted', 'That is the wetting agents’ job (p. 114).'], ['Raise the zeta potential of the system', 'That is the dispersants’ job (p. 114).'], ['Bring up tablet weight for compression', 'That is the diluents’ job (p. 115).']],
    ['ch09-da-injectable', 'a', 113, 'A formulator needs a suspending agent for an injectable suspension. Which does the book name for this use?', ['Sodium carboxymethylcellulose', 'The book names it for injectable suspensions (p. 113).'], ['Carbopol', 'The book names carbopol for external suspensions (p. 113).'], ['Darvan', 'Darvan is a dispersant (p. 114).'], ['Lecithin', 'Lecithin is an antioxidant synergist and amphoteric agent (pp. 113–114).']],
    ['ch09-da-valence', 'u', 113, 'How do trivalent ions compare with other ions as flocculating electrolytes?', ['1000 times more effective than monovalent and 100 times more than divalent ions', 'These are the book’s figures (p. 113).'], ['100 times more effective than monovalent and 1000 times more than divalent ions', 'This reverses the book’s figures (p. 113).'], ['Equal to monovalent ions', 'Effectiveness depends on valence (p. 113).'], ['Less effective than divalent ions', 'Trivalent ions are 100 times more effective than divalent ions (p. 113).']],
    ['ch09-da-dispersant', 'u', 114, 'How do dispersants discourage suspended particles from forming aggregates?', ['They carry ionic charge and raise the zeta potential', 'This is the book’s mechanism (p. 114).'], ['They raise the viscosity of the medium', 'That is what suspending agents do (p. 113).'], ['They flocculate the particles', 'Flocculating agents do this (p. 113).'], ['They lower the zeta potential', 'Dispersants increase it (p. 114).']],
    ['ch09-da-emulsifier', 'r', 113, 'Which statement fits emulsifying agents?', ['They are surfactants of high molecular weight that keep emulsions stable', 'This is the book’s description (p. 113).'], ['They are clays such as veegum', 'Veegum is a suspending agent (p. 113).'], ['They are synergists of antioxidants', 'Synergists include citric acid and glycerin (p. 114).'], ['They are used only in tablets', 'The book’s table gives emulsion as their dosage form (p. 111).']],
    ['ch09-da-wetting', 'r', 114, 'Which excipients does the book give as wetting agents?', ['Surfactants', 'The book’s example (p. 114).'], ['Darvan and daxads', 'These are dispersants (p. 114).'], ['Methylcellulose and gelatin', 'These are suspending agents (p. 113).'], ['Trivalent electrolytes', 'These are flocculating agents (p. 113).']]
  ]
};
