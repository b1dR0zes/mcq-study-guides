/* 2.2 Official inorganic acids. Source: pp. 26–28. */
const S = (n) => `<sub>${n}</sub>`;
export default {
  slug: 'official-acids',
  number: '2.2',
  title: 'Official inorganic acids',
  pages: [26, 28],
  intro: { html: 'The book lists eight official acids (acetic acid included). Most serve as acidifying agents. Learn each one’s synonyms and its single most testable use.', page: 26 },
  quick: [
    {
      type: 'table',
      id: 'acid-table',
      title: 'The official acids',
      columns: [{ label: 'Acid' }, { label: 'Synonyms', recall: true }, { label: 'Use', recall: true }, { label: 'Page', cls: 'pgc' }],
      rows: [
        [`Boric acid (H${S(3)}BO${S(3)})`, 'Boracic acid, hydrogen borate, orthoboric acid; native form sassolite', 'Weak bacteriostatic antiseptic; 2% w/v eyewash; ophthalmic buffer', '26'],
        ['Hydrochloric acid (HCl)', 'Chlorhydric acid, spirit of sea salt, muriatic acid', 'Acidifying agent', '26–27'],
        ['Diluted hydrochloric acid', 'None given', 'Achlorhydria and hypochlorhydria', '27'],
        [`Nitric acid (HNO${S(3)})`, 'Spirit of nitre, aquafortis, aqua fuerte', 'Makes sulfuric acid, dyes, explosives; removes chancres and warts', '27'],
        [`Phosphoric acid (H${S(3)}PO${S(4)})`, 'Orthophosphoric acid, acido orthofosforico', 'Acidifying agent', '27'],
        ['Diluted phosphoric acid', 'None given', 'Tonic and stimulant to gastric mucosa; works with pepsin', '27'],
        [`Sulfuric acid (H${S(2)}SO${S(4)})`, 'Oil of vitriol, vitriolic acid, aceite de vitriole', 'Dehydrating agent in making pyroxylin', '27–28'],
        ['Acetic acid (CH<sub>3</sub>COOH)', 'Glacial acetic acid', 'Irrigation solution with some bacteriostatic action', '28']
      ]
    },
    {
      type: 'flow',
      id: 'sulfuric-process',
      title: 'Making sulfuric acid (contact and lead chamber processes share this principle)',
      page: 28,
      steps: [
        { title: 'Sulfur dioxide', text: 'The starting gas.' },
        { title: 'Oxidized to sulfur trioxide', text: 'In the catalytic process, vanadium and platinized silica gels are the catalysts.' },
        { title: 'Water added', text: 'Enough water turns it into sulfuric acid.' }
      ]
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Boric acid is too toxic to be taken orally.', page: 26 },
        { html: 'Nitric acid oxidizes common metals to their nitrates, <b>except gold and platinum</b>.', page: 27 },
        { html: 'The yellow stain of nitric acid on skin is the <b>xanthoproteic test</b>.', page: 27 }
      ]
    }
  ],
  full: [
    {
      id: 'boric-acid',
      title: 'Boric acid',
      page: 26,
      official: 'USP 38 / NF 33',
      syn: 'boracic acid, hydrogen borate, orthoboric acid',
      groups: [
        ['Occurrence and properties', [
          'Found in seawater, certain plants, nearly all fruits and some volcanic steam jets. Native boric acid is called sassolite.',
          'Three crystalline forms: colorless, odorless, pearly scales; six-sided triclinic crystals; a white, odorless powder with a soapy feel.'
        ]],
        ['Uses', [
          'Antiseptic, as a weak bacteriostatic agent.',
          'A 2% w/v solution is an eyewash; also a buffer in ophthalmic solutions (see <a href="@ch01/boron-carbon#boron-group">1.6 Boron</a>).',
          'Too toxic to be taken orally.'
        ]]
      ]
    },
    {
      id: 'hydrochloric-acid',
      title: 'Hydrochloric acid and diluted hydrochloric acid',
      page: [26, 27],
      official: 'USP 38 / NF 33',
      groups: [
        ['Hydrochloric acid', [
          ['Synonyms: chlorhydric acid, spirit of sea salt, muriatic acid.', 26],
          ['Use: pharmaceutical aid as an acidifying agent.', 27]
        ]],
        ['Diluted hydrochloric acid', [
          ['Present in normal gastric juice. It helps convert pepsinogen into pepsin and proteins into peptones, and acts as a gastric antiseptic.', 27],
          ['Used for gastric achlorhydria (no HCl in the stomach) and hypochlorhydria (too little HCl made by the stomach).', 27]
        ]]
      ]
    },
    {
      id: 'nitric-acid',
      title: 'Nitric acid',
      page: 27,
      official: 'USP 38 / NF 33',
      syn: 'spirit of nitre, aquafortis, aqua fuerte',
      groups: [
        ['Properties', [
          'Stains animal tissue yellow by nitrating the aromatic amino acids in skin proteins (printed as phenylamine, tyrosine and tryptophan). This is the xanthoproteic test.',
          'A strong monoprotic acid, and an oxidizing and nitrating agent.',
          'Oxidizes common metals, except gold and platinum, to the metal’s nitrate salt.'
        ], [{ type: 'booknote', id: 'phenylamine-note', html: 'The book lists “phenylamine” among the aromatic amino acids. The site keeps the book’s wording, and no question tests this name.', page: 27 }]],
        ['Uses', [
          'Making sulfuric acid, coal tar dyes and explosives.',
          'Nitrating agent in Pyroxylin USP XVIII.',
          'Source of nitrate ion in preparing milk of bismuth.',
          'Externally, to remove chancres and warts.'
        ]]
      ]
    },
    {
      id: 'phosphoric-acid',
      title: 'Phosphoric acid and diluted phosphoric acid',
      page: 27,
      official: 'USP 38 / NF 33',
      groups: [
        ['Phosphoric acid', [
          'Synonyms: orthophosphoric acid, acido orthofosforico.',
          'Use: acidifying agent.'
        ]],
        ['Diluted phosphoric acid', [
          'A tonic and stimulant to the gastric mucous membranes.',
          'Works synergistically with pepsin and helps form peptones.'
        ]]
      ]
    },
    {
      id: 'sulfuric-acetic',
      title: 'Sulfuric acid and acetic acid',
      page: [27, 28],
      official: 'USP 38 / NF 33',
      groups: [
        ['Sulfuric acid', [
          ['Synonyms: oil of vitriol, vitriolic acid, aceite de vitriole.', 27],
          ['Two processes: the contact (catalytic) process and the lead chamber process.', 27],
          ['Both oxidize sulfur dioxide to sulfur trioxide, then add enough water to form sulfuric acid.', '27–28'],
          ['In the catalytic process, vanadium and platinized silica gels are the catalysts.', 28],
          ['Use: dehydrating agent in preparing pyroxylin USP XX.', 28]
        ]],
        ['Acetic acid', [
          ['Synonym: glacial acetic acid.', 28],
          ['Use: irrigation solution with some bacteriostatic properties.', 28]
        ]]
      ]
    }
  ],
  summary: [
    'Boric acid: sassolite; weak bacteriostatic; 2% w/v eyewash and ophthalmic buffer; too toxic to take orally.',
    'HCl: muriatic acid, spirit of sea salt; diluted HCl for achlorhydria and hypochlorhydria.',
    'Nitric acid: aquafortis, spirit of nitre; xanthoproteic yellow stain; oxidizes metals except Au and Pt.',
    'Sulfuric acid: oil of vitriol; contact or lead chamber process; dehydrating agent for pyroxylin. Acetic acid: glacial; irrigation.'
  ],
  rapid: [
    ['Native boric acid', 'sassolite', 26],
    ['Boric acid eyewash strength', '2% w/v', 26],
    ['Muriatic acid, spirit of sea salt', 'hydrochloric acid', 26],
    ['Diluted HCl treats', 'achlorhydria and hypochlorhydria', 27],
    ['Aquafortis, spirit of nitre', 'nitric acid', 27],
    ['Xanthoproteic test', 'yellow stain of skin proteins by nitric acid', 27],
    ['Metals nitric acid does not oxidize', 'gold and platinum', 27],
    ['Nitric acid in milk of bismuth', 'source of nitrate ion', 27],
    ['Oil of vitriol', 'sulfuric acid', 27],
    ['Catalysts in the contact process', 'vanadium and platinized silica gels', 28],
    ['Glacial acetic acid use', 'irrigation solution', 28]
  ],
  questions: [
    ['ch02-acid-sassolite', 'r', 26, 'What is native boric acid called?', ['Sassolite', 'The book names native boric acid sassolite (p. 26).'], ['Muriatic acid', 'Muriatic acid is hydrochloric acid (p. 26).'], ['Aquafortis', 'Aquafortis is nitric acid (p. 27).'], ['Oil of vitriol', 'Oil of vitriol is sulfuric acid (p. 27).']],
    ['ch02-acid-achlorhydria', 'a', 27, 'A patient’s stomach produces no hydrochloric acid. Which official acid does the book name for this condition?', ['Diluted hydrochloric acid', 'It is used for achlorhydria and hypochlorhydria (p. 27).'], ['Diluted phosphoric acid', 'Diluted phosphoric acid is a gastric tonic and stimulant (p. 27).'], ['Boric acid', 'Boric acid is too toxic to take orally (p. 26).'], ['Acetic acid', 'Acetic acid is an irrigation solution (p. 28).']],
    ['ch02-acid-xantho', 'u', 27, 'Why does nitric acid stain skin yellow?', ['It nitrates the aromatic amino acids in skin proteins', 'This reaction is the xanthoproteic test (p. 27).'], ['It dehydrates the skin', 'Sulfuric acid is the dehydrating agent (p. 28).'], ['It oxidizes gold in the skin', 'Nitric acid does not oxidize gold (p. 27).'], ['It releases nascent oxygen', 'Hydrogen peroxide releases nascent oxygen (p. 16).']],
    ['ch02-acid-metals', 'r', 27, 'Which metals does nitric acid not oxidize to their nitrates?', ['Gold and platinum', 'It oxidizes common metals except gold and platinum (p. 27).'], ['Silver and copper', 'The book names only gold and platinum as exceptions (p. 27).'], ['Iron and zinc', 'The book names only gold and platinum as exceptions (p. 27).'], ['Mercury and silver', 'Mercury and silver are exceptions to oxygen’s reactions, not nitric acid’s (p. 16).']],
    ['ch02-acid-vitriol', 'r', 27, 'Which acid is oil of vitriol?', ['Sulfuric acid', 'Oil of vitriol, vitriolic acid and aceite de vitriole are sulfuric acid (p. 27).'], ['Nitric acid', 'Nitric acid is spirit of nitre or aquafortis (p. 27).'], ['Hydrochloric acid', 'Hydrochloric acid is muriatic acid (p. 26).'], ['Phosphoric acid', 'Phosphoric acid is orthophosphoric acid (p. 27).']],
    ['ch02-acid-sulfuric-step', 'u', 28, 'What principle do the contact and lead chamber processes share?', ['Sulfur dioxide is oxidized to sulfur trioxide, which forms sulfuric acid with water', 'Both processes use this principle (pp. 27–28).'], ['Sulfur trioxide is reduced to sulfur dioxide', 'The process oxidizes SO<sub>2</sub> to SO<sub>3</sub> (pp. 27–28).'], ['Nitric acid is distilled from saltpeter', 'The book does not describe this for sulfuric acid (pp. 27–28).'], ['Lead is dissolved in water', 'The book gives SO<sub>2</sub> oxidation as the shared principle (pp. 27–28).']]
  ]
};
