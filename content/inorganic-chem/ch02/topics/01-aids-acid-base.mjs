/* 2.1 The five aids and acid–base basics. Source: pp. 25–26. */
export default {
  slug: 'aids-acid-base',
  number: '2.1',
  title: 'The five aids and acid–base basics',
  pages: [25, 26],
  intro: { html: 'The book sorts pharmaceutical aids into five classes. It then uses the Brønsted theory for acids and bases, because drugs and body fluids are mostly aqueous.', page: 25 },
  quick: [
    {
      type: 'diagram',
      id: 'proton-diagram',
      art: 'proton',
      title: 'Brønsted acids and bases',
      page: 26,
      caption: 'The acid gives its proton to the base.',
      labels: { acid: 'Acid: proton donor', base: 'Base: proton acceptor', proton: 'Proton', conjugateBase: 'Conjugate base', conjugateAcid: 'Conjugate acid' }
    },
    {
      type: 'table',
      id: 'five-aids',
      title: 'The five classes of pharmaceutical aids',
      page: 25,
      columns: [{ label: 'Class' }, { label: 'What it does', recall: true }],
      rows: [
        ['Acids and bases', 'Convert drugs to forms convenient for formulation'],
        ['Buffers', 'Keep a formulation’s pH within set limits'],
        ['Antioxidants', 'Prevent oxidative breakdown of active ingredients'],
        ['Water', 'Main solvent or liquid phase of most liquid preparations'],
        ['Glass', 'Storage and dispensing container for most drug products']
      ]
    },
    {
      type: 'flow',
      id: 'bronsted-flow',
      title: 'Brønsted acids and bases',
      page: 26,
      steps: [
        { title: 'Acid', text: 'Donates a proton (proton donor).' },
        { title: 'Becomes its conjugate base', text: 'What is left after the proton is given away.' },
        { title: 'Base', text: 'Accepts a proton (proton acceptor).' },
        { title: 'Becomes its conjugate acid', text: 'The base plus the proton it took.' }
      ]
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'The stronger the acid, the <b>weaker</b> its conjugate base, and vice versa.', page: 26 },
        { html: 'A strong electrolyte ionizes <b>70%–100%</b> in water. Strong acids and bases are strong electrolytes.', page: 26 },
        { html: 'Aids have limited or no therapeutic value, yet they are essential to making dosage forms.', page: 25 }
      ]
    }
  ],
  full: [
    {
      id: 'aids-overview',
      title: 'Pharmaceutical aids and necessities',
      page: 25,
      groups: [
        ['Definition', [
          'Agents important to the preparation, preservation and storage of pharmaceutical products.',
          'They have limited or no therapeutic value but are essential in making dosage forms, and help give quality products that are safe and effective.'
        ]],
        ['The five classes', [
          'Acids and bases: convert drugs to chemical forms convenient for formulation.',
          'Buffers: keep the pH of formulations within prescribed limits.',
          'Antioxidants: prevent oxidative decomposition of active components.',
          'Water: the primary solvent or liquid phase in most liquid preparations.',
          'Glass: the storage and dispensing container of most drug products.'
        ]]
      ]
    },
    {
      id: 'bronsted',
      title: 'Acids, bases and electrolytes',
      page: 26,
      groups: [
        ['Brønsted theory', [
          'Convenient in pharmacy, since body functions and drugs are often in aqueous solution.',
          'An acid provides a proton (proton donor); a base accepts a proton (proton acceptor).',
          'After donating its proton, the acid becomes its conjugate base. After accepting a proton, the base becomes its conjugate acid.',
          'An acid and base related by the presence or absence of a proton form a conjugate pair.',
          'Neutralization: an acid and a hydroxide base react to form a salt and water.'
        ]],
        ['Electrolytes', [
          'Acids or bases that produce ions in water and so conduct electricity.',
          'Strong electrolyte: ionizes or dissociates to a large extent (70%–100%). Strong acids and bases are strong electrolytes.',
          'Weak electrolyte: ionizes or dissociates to a small extent. Weak acids and bases are weak electrolytes.',
          'A strong acid loses its proton easily; a weak acid holds on to it.',
          'The stronger the acid, the weaker its conjugate base, and vice versa.'
        ]]
      ]
    }
  ],
  summary: [
    'Five aids: acids and bases, buffers, antioxidants, water, glass. Little or no therapeutic value, but essential.',
    'Brønsted: acid = proton donor → conjugate base; base = proton acceptor → conjugate acid.',
    'Neutralization: acid + hydroxide base → salt + water.',
    'Strong electrolytes ionize 70%–100%; stronger acid → weaker conjugate base.'
  ],
  rapid: [
    ['Five classes of pharmaceutical aids', 'acids/bases, buffers, antioxidants, water, glass', 25],
    ['Brønsted acid', 'proton donor', 26],
    ['Brønsted base', 'proton acceptor', 26],
    ['An acid after donating its proton', 'its conjugate base', 26],
    ['Products of neutralization', 'a salt and water', 26],
    ['Extent of ionization of a strong electrolyte', '70%–100%', 26],
    ['Strong acid’s conjugate base', 'weak', 26]
  ],
  questions: [
    ['ch02-ab-buffer-role', 'r', 25, 'Which class of pharmaceutical aids keeps the pH of a formulation within prescribed limits?', ['Buffers', 'Buffers maintain pH within prescribed limits (p. 25).'], ['Antioxidants', 'Antioxidants prevent oxidative decomposition (p. 25).'], ['Acids and bases', 'Acids and bases convert drugs to convenient chemical forms (p. 25).'], ['Glass', 'Glass is the storage and dispensing container (p. 25).']],
    ['ch02-ab-donor', 'r', 26, 'In the Brønsted theory, what is an acid?', ['A proton donor', 'The acid provides a proton (p. 26).'], ['A proton acceptor', 'A proton acceptor is a base (p. 26).'], ['An electron donor', 'The book defines acids by protons, not electrons (p. 26).'], ['A hydroxide ion donor', 'The book defines a Brønsted acid as a proton donor (p. 26).']],
    ['ch02-ab-conjugate', 'u', 26, 'After a Brønsted base accepts a proton, what does it become?', ['Its conjugate acid', 'The base plus the proton is its conjugate acid (p. 26).'], ['Its conjugate base', 'An acid becomes its conjugate base after donating a proton (p. 26).'], ['A salt and water', 'That is the product of neutralization (p. 26).'], ['A strong electrolyte', 'Accepting a proton does not make it a strong electrolyte (p. 26).']],
    ['ch02-ab-strong', 'r', 26, 'To what extent does a strong electrolyte ionize in aqueous solution?', ['70%–100%', 'The book gives 70%–100% (p. 26).'], ['To a small extent', 'That describes a weak electrolyte (p. 26).'], ['Exactly 50%', 'The book gives 70%–100% (p. 26).'], ['Not at all', 'Electrolytes produce ions in water (p. 26).']],
    ['ch02-ab-inverse', 'a', 26, 'Acid X loses its proton more easily than acid Y. Whose conjugate base is weaker?', ['X’s, because the stronger acid has the weaker conjugate base', 'The book says the stronger the acid, the weaker its conjugate base (p. 26).'], ['Y’s, because the weaker acid has the weaker conjugate base', 'This reverses the rule (p. 26).'], ['They are equal', 'Conjugate base strength depends on acid strength (p. 26).'], ['Neither has a conjugate base', 'Every Brønsted acid becomes its conjugate base after donating a proton (p. 26).']]
  ]
};
