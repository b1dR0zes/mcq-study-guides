/* 6.3 Antimicrobial terms and mechanisms. Source: pp. 85–86. */
export default {
  slug: 'antimicrobial-mechanisms',
  number: '6.3',
  title: 'Antimicrobial terms and mechanisms',
  pages: [85, 86],
  intro: { html: 'Three words describe what an antimicrobial is used on. Four mechanisms describe how it acts: oxidation, halogenation, protein precipitation and astringent action.', page: 85 },
  quick: [
    {
      type: 'diagram',
      id: 'kill-modes',
      art: 'kill',
      title: 'How inorganic antimicrobials kill',
      page: 85,
      caption: 'Each mechanism damages microbial protein.',
      labels: { ox: 'Oxidation', oxText: 'Peroxides, permanganates and halogens attack protein sulfhydryl groups; the agent is reduced', hal: 'Halogenation', halText: 'Hypochlorite swaps chlorine for hydrogen, wrecking protein shape', prec: 'Protein precipitation', precText: 'Most transition metal cations precipitate protein' }
    },
    {
      type: 'table',
      id: 'am-terms',
      title: 'Germicide, antiseptic, disinfectant',
      page: 85,
      columns: [{ label: 'Term' }, { label: 'Meaning', recall: true }],
      rows: [
        ['Germicide', 'Kills microorganisms'],
        ['Antiseptic', 'Kills or inhibits microorganisms; reserved for those growing on humans or living tissue'],
        ['Disinfectant', 'Same activity as a germicide, but applied to inanimate objects']
      ]
    },
    {
      type: 'table',
      id: 'am-moa',
      title: 'Four mechanisms of action',
      page: [85, 86],
      columns: [{ label: 'Mechanism' }, { label: 'Typical agents', recall: true }, { label: 'What happens', recall: true }],
      rows: [
        ['Oxidation', 'Non-metals and anions: hydrogen peroxide, metal peroxides, permanganates, halogens, some oxohalogen anions', 'Oxidizes the reducing (sulfhydryl) groups of proteins; the agent itself is reduced'],
        ['Halogenation', 'Hypohalites, especially hypochlorite (OCl⁻)', 'Chlorine replaces hydrogen, changing the bonds that hold the protein’s shape'],
        ['Protein precipitation', 'Metal ions with a large charge/radius ratio; most transition metals', 'Protein polar groups act as ligands; complexation radically changes the protein'],
        ['Astringent', 'Very dilute solutions of a metal cation', 'Surface protein precipitation; tissue “shrinks” or “firms”']
      ]
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'The <b>alkali and alkaline earth metals</b> are the exception: they lack protein precipitant activity.', page: 86 },
        { html: 'An antiseptic is for <b>living tissue</b>; a disinfectant is for <b>inanimate objects</b>.', page: 85 },
        { html: 'When an oxidizing antimicrobial oxidizes protein, the agent itself is <b>reduced</b>.', page: 85 }
      ]
    }
  ],
  full: [
    {
      id: 'am-terminology',
      title: 'Antimicrobial terminology',
      page: 85,
      groups: [
        ['Three terms', [
          'Germicide: an agent that kills microorganisms.',
          'Antiseptic: any agent that kills or inhibits microorganisms, but the term is reserved for agents used against microorganisms growing on humans or living tissue.',
          'Disinfectant: has the same type of activity as a germicide, but is applied to inanimate objects.'
        ]]
      ]
    },
    {
      id: 'am-mechanisms',
      title: 'Mechanisms of action',
      page: [85, 86],
      groups: [
        ['Oxidation', [
          ['Agents are mostly non-metals and anions: hydrogen peroxide, metal peroxides, permanganates, halogens and certain oxohalogen anions.', 85],
          ['They oxidize the reducing groups found in most proteins (sulfhydryl groups).', 85],
          ['Destroying the function of specific proteins kills the microorganism. Oxidizing the protein reduces the antimicrobial agent.', 85]
        ]],
        ['Halogenation', [
          ['Occurs with hypohalite antiseptics, especially hypochlorite, OCl⁻.', 85],
          ['Chlorine replaces hydrogen in the protein, changing the bonding that holds the protein’s proper conformation, which destroys its function.', 85]
        ]],
        ['Protein precipitation', [
          ['Proteins interact with metal ions that have a large charge/radius ratio or strong electrostatic fields.', 85],
          ['Most transition metal cations show this activity; the alkali and alkaline earth metals do not.', 86],
          ['The interaction is complexation: polar groups on the protein act as ligands. The protein’s properties change radically, as with organic solvents such as alcohols.', 86]
        ]],
        ['Astringent action', [
          ['A very dilute solution of a metal cation gives a local, surface protein precipitation called “astringent”.', 86],
          ['On skin or mucous membrane it feels like “shrinkage” or “firming” of the tissue.', 86]
        ]]
      ]
    },
    {
      id: 'am-control',
      title: 'Controlling antimicrobial and astringent action',
      page: 86,
      groups: [
        ['Three ways', [
          'Water-soluble compounds: make solutions of the right concentration, in a vehicle that slows release to the site of action.',
          'Complexation with a ligand gives controlled release, minimizing toxicity and activity in host cells.',
          'Some compounds are made in an insoluble form and used in suspensions, ointments or creams.'
        ]]
      ]
    }
  ],
  summary: [
    'Germicide kills microbes; antiseptic kills or inhibits them on living tissue; disinfectant acts on inanimate objects.',
    'Oxidation: peroxides, permanganates, halogens attack protein sulfhydryl groups; the agent is reduced.',
    'Halogenation: hypochlorite swaps chlorine for hydrogen, wrecking protein shape. Protein precipitation: transition metal ions complex proteins (not alkali or alkaline earth metals).',
    'Astringent: very dilute metal cation firms tissue. Control release by concentration and vehicle, ligand complexation, or insoluble forms.'
  ],
  rapid: [
    ['Oxidizing antimicrobials (examples)', 'hydrogen peroxide, metal peroxides, permanganates, halogens, oxohalogen anions', 85],
    ['Protein groups attacked by oxidizers', 'reducing (sulfhydryl) groups', 85],
    ['Halogenating antiseptic type', 'hypohalites, especially hypochlorite', 85],
    ['Ions that precipitate protein', 'metal ions with a large charge/radius ratio; most transition metals', 85],
    ['Protein groups that bind metals in precipitation', 'polar groups acting as ligands', 86],
    ['Three ways to control antimicrobial action', 'concentration and slow-release vehicle; ligand complexation; insoluble forms', 86],
    ['Feel of an astringent on tissue', 'shrinkage or firming', 86]
  ],
  questions: [
    ['ch06-am-disinfectant', 'u', 85, 'How does a disinfectant differ from a germicide?', ['It has the same activity but is applied to inanimate objects', 'This is the book’s distinction (p. 85).'], ['It is reserved for living tissue', 'That describes an antiseptic (p. 85).'], ['It only constricts tissue', 'That describes an astringent (p. 81).'], ['It isolates the skin from stimuli', 'That describes a protective (p. 82).']],
    ['ch06-am-antiseptic', 'r', 85, 'Which term describes an agent that kills bacteria growing on a patient’s skin?', ['Antiseptic', 'Antiseptic is reserved for microbes on humans or living tissue (p. 85).'], ['Disinfectant', 'Disinfectants are applied to inanimate objects (p. 85).'], ['Astringent', 'Astringents firm tissue (p. 86).'], ['Protective', 'Protectives isolate a surface from stimuli (p. 82).']],
    ['ch06-am-sulfhydryl', 'r', 85, 'Which protein groups do oxidizing antimicrobials attack?', ['Reducing (sulfhydryl) groups', 'The book names sulfhydryl groups (p. 85).'], ['Polar groups acting as ligands', 'Ligand binding is protein precipitation (p. 86).'], ['Hydrogen atoms replaced by chlorine', 'That is halogenation (p. 85).'], ['Phosphate groups', 'The book names sulfhydryl groups (p. 85).']],
    ['ch06-am-halogenation', 'u', 85, 'How does halogenation by hypochlorite kill a microbe?', ['Chlorine replaces hydrogen, changing the bonding that holds the protein’s shape', 'This is the book’s mechanism (p. 85).'], ['It oxidizes sulfhydryl groups and is reduced', 'That is oxidation (p. 85).'], ['Metal ions complex the protein', 'That is protein precipitation (p. 86).'], ['It firms the surface tissue', 'That is astringent action (p. 86).']],
    ['ch06-am-exception', 'r', 86, 'Which metals are the exception, lacking protein precipitant activity?', ['Alkali and alkaline earth metals', 'The book names this exception (p. 86).'], ['Transition metals', 'Most transition metal cations precipitate protein (pp. 85–86).'], ['Silver', 'Silver nitrate is a protein-precipitant antimicrobial (p. 89).'], ['Metals with a large charge/radius ratio', 'These are the ones that precipitate protein (p. 85).']],
    ['ch06-am-astringent-moa', 'r', 86, 'What does a very dilute solution of a metal cation do to tissue?', ['Gives a local, surface protein precipitation that firms the tissue', 'This is astringent action (p. 86).'], ['Oxidizes deep tissue proteins', 'Astringents have limited penetrating power (p. 92).'], ['Halogenates the tissue', 'Halogenation is the hypochlorite mechanism (p. 85).'], ['Dissolves dead tissue', 'Removing tissue is the corrosive use, which needs a stronger precipitant (p. 92).']],
    ['ch06-am-control', 'u', 86, 'How does complexation with a ligand help control these agents?', ['It gives controlled release, minimizing toxicity and activity in host cells', 'This is the book’s point (p. 86).'], ['It makes them more soluble so they act faster', 'The book’s point is controlled release (p. 86).'], ['It turns them into oxidizing agents', 'The book’s point is controlled release (p. 86).'], ['It makes them inert, with no activity', 'They stay active but release slowly (p. 86).']],
    ['ch06-ap-disinf', 'ap', 85, 'A solution used to wipe hospital bed rails and instruments is best called:', ['A disinfectant', 'A disinfectant is applied to inanimate objects (p. 85).'], ['An antiseptic', 'Antiseptics are for living tissue (p. 85).'], ['An astringent', 'Astringents constrict body tissues (p. 81).'], ['A protective', 'Protectives isolate an exposed surface (p. 81).']],
    ['ch06-an-cation', 'an', 86, 'Silver and zinc salts precipitate microbial protein, but sodium and calcium salts do not. The difference is that:', ['Protein precipitants are metal ions with a large charge/radius ratio, mostly transition metals; alkali and alkaline earth metals lack this activity', 'Stated for protein precipitation (p. 86).'], ['Sodium and calcium are oxidizing agents instead', 'Oxidation is by non-metals and anions such as peroxides (p. 85).'], ['Silver and zinc act by halogenation', 'Halogenation is by hypohalites (p. 86).'], ['Sodium and calcium ions are too large to reach protein', 'The book gives charge/radius ratio, not size alone (p. 86).']]
  ]
};
