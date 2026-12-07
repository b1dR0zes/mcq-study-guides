/* 2.3 Official inorganic bases. Source: pp. 28–29. */
const S = (n) => `<sub>${n}</sub>`;
export default {
  slug: 'official-bases',
  number: '2.3',
  title: 'Official inorganic bases',
  pages: [28, 29],
  intro: { html: 'The book lists nine official bases. Several are caustic and need careful handling. Others build soda lime, effervescent mixtures and sodium salts of acidic drugs.', page: 28 },
  quick: [
    {
      type: 'table',
      id: 'base-table',
      title: 'The official bases',
      columns: [{ label: 'Base' }, { label: 'Synonyms', recall: true }, { label: 'Use', recall: true }, { label: 'Page', cls: 'pgc' }],
      rows: [
        [`Strong ammonia solution (NH${S(4)}OH)`, 'Ammonium hydroxide, stronger ammonia water', 'Brønsted base; makes nitric acid, sodium bicarbonate, aromatic ammonia spirit, ammoniacal silver nitrate', '28'],
        ['Diluted ammonia solution', 'Ammonia water, household ammonia', 'Circulatory stimulant (vapors inhaled); external counter-irritant', '28'],
        [`Calcium hydroxide (Ca(OH)${S(2)})`, 'Slaked lime, calcium hydrate', 'Fluid electrolyte, topical astringent; calcium soaps; soda lime', '28'],
        ['Potassium hydroxide (KOH)', 'Caustic potash, potassa', 'Veterinary caustic; saponifying agent', '29'],
        ['Sodium hydroxide (NaOH)', 'Caustic soda, soda lye', 'Same as KOH, but less deliquescent, milder, cheaper', '29'],
        [`Sodium carbonate (Na${S(2)}CO${S(3)}·H${S(2)}O)`, 'Monohydrated sodium carbonate', 'Forms sodium salts of acidic drugs', '29'],
        ['Soda lime', 'None given', 'Metabolism tests, anesthesia, O<sub>2</sub> therapy', '29'],
        [`Potassium bicarbonate (KHCO${S(3)})`, 'Potassium hydrogen carbonate, potassium acid carbonate', 'Buffering agent', '29'],
        [`Sodium bicarbonate (NaHCO${S(3)})`, 'Sodium hydrogen carbonate', 'Effervescent mixtures with tartaric or citric acid', '29']
      ]
    },
    {
      type: 'flow',
      id: 'slaking',
      title: 'Slaking: lime to calcium hydroxide',
      page: 28,
      steps: [
        { title: 'Add a little water', text: 'Water is added in limited amounts to lime (calcium oxide).' },
        { title: 'Avid absorption', text: 'The oxide soaks up water and gives off much heat.' },
        { title: 'Swelling', text: 'The calcium oxide lumps swell.' },
        { title: 'Fine powder', text: 'They finally fall apart into a fine powder.' }
      ]
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Strong ammonia solution: cool the container well before opening, cover the closure with a cloth, and do not taste or inhale the vapors.', page: 28 },
        { html: 'Sodium hydroxide <b>attacks soft glass</b>. Use hard glass with rubber stoppers, or spread a little petroleum or paraffin around a glass stopper.', page: 29 },
        { html: 'NaOH is preferred over KOH because it is <b>less deliquescent, milder and cheaper</b>.', page: 29 }
      ]
    }
  ],
  full: [
    {
      id: 'ammonia-solutions',
      title: 'Strong and diluted ammonia solution',
      page: 28,
      official: 'USP 38 / NF 33',
      groups: [
        ['Strong ammonia solution', [
          'Synonyms: ammonium hydroxide, stronger ammonia water.',
          'NF XV caution: handle with care because the solution is caustic and its vapor irritating. Cool the container well before opening, and cover the closure with a cloth or similar material while opening. Do not taste or inhale the vapors.',
          'Uses: Brønsted base; making nitric acid and sodium bicarbonate; preparing aromatic ammonia spirit (see <a href="@ch08/respiratory-stimulants#aromatic-ammonia-spirit">8.3</a>) and ammoniacal silver nitrate solution.'
        ]],
        ['Diluted ammonia solution', [
          'Prepared from strong ammonia solution; known as ammonia water or household ammonia.',
          'Used as a circulatory stimulant by inhaling the vapors.',
          'Externally, a counter-irritant.'
        ]]
      ]
    },
    {
      id: 'calcium-hydroxide',
      title: 'Calcium hydroxide',
      page: 28,
      official: 'USP 38 / NF 33',
      syn: 'slaked lime, calcium hydrate',
      groups: [
        ['Preparation', [
          'Made from lime (calcium oxide) by adding limited amounts of water in a slaking process.',
          'Slaking: the oxide avidly absorbs water with much heat, the lumps swell, and they finally break down into fine powder.'
        ]],
        ['Uses', [
          'Medicinally, a fluid electrolyte and topical astringent (see <a href="@ch01/alkaline-earth-metals#calcium">1.4 Calcium</a>).',
          'In preparations, used for its potentially high hydroxide ion concentration.',
          'Its alkalinity reacts with free fatty acids in oils (such as oleic acid) to form calcium soaps, which emulsify.',
          'Because it absorbs CO<sub>2</sub> from expired air in metabolic function tests, it is mixed with NaOH or KOH as soda lime.'
        ]]
      ]
    },
    {
      id: 'hydroxides',
      title: 'Potassium hydroxide and sodium hydroxide',
      page: 29,
      official: 'USP 38 / NF 33',
      groups: [
        ['Potassium hydroxide', [
          'Synonyms: caustic potash, potassa.',
          'Very deliquescent; rapidly absorbs moisture and carbon dioxide from the air.',
          'A very strong, caustic base that quickly destroys tissue, so handle it carefully.',
          'Uses: a caustic, mainly in veterinary practice; a saponifying agent that hydrolyzes fatty acid esters into their alcohols and potassium salt.'
        ]],
        ['Sodium hydroxide', [
          'Synonyms: caustic soda, soda lye.',
          'Attacks soft glass, so containers should be hard glass with rubber stoppers. Glass stoppers can be used if a little petroleum or paraffin is spread around them.',
          'Soft glass (not borosilicate) has high coefficients of thermal expansion, so it does not need a high temperature to soften.',
          'Uses: same as KOH, with the advantage of being less deliquescent, milder and cheaper.'
        ]]
      ]
    },
    {
      id: 'carbonates',
      title: 'Carbonates, bicarbonates and soda lime',
      page: 29,
      official: 'USP 38 / NF 33',
      groups: [
        ['Sodium carbonate', [`Monohydrated sodium carbonate (Na${S(2)}CO${S(3)}·H${S(2)}O). Its basicity forms sodium salts of acidic drugs.`]],
        ['Soda lime', ['A mixture of Ca(OH)<sub>2</sub> with NaOH, KOH or both, for metabolism tests, anesthesia and O<sub>2</sub> therapy.']],
        ['Potassium bicarbonate', [`KHCO${S(3)}; potassium hydrogen carbonate, potassium acid carbonate. A buffering agent for preparations.`]],
        ['Sodium bicarbonate', [
          `NaHCO${S(3)}; sodium hydrogen carbonate.`,
          'Preferred in effervescent mixtures with organic acids such as tartaric or citric acid. In water they react to free carbon dioxide, which disintegrates the tablet and causes effervescence.'
        ]]
      ]
    }
  ],
  summary: [
    'Strong ammonia solution: caustic; cool before opening, cover the closure, never taste or inhale. Diluted ammonia: circulatory stimulant, counter-irritant.',
    'Calcium hydroxide (slaked lime): from slaking lime; forms calcium soaps; absorbs CO<sub>2</sub>, so it goes into soda lime.',
    'KOH (caustic potash): very deliquescent, veterinary caustic, saponifier. NaOH (caustic soda): attacks soft glass; preferred as milder and cheaper.',
    'Soda lime: metabolism tests, anesthesia, O<sub>2</sub> therapy. KHCO<sub>3</sub>: buffer. NaHCO<sub>3</sub>: effervescent mixtures.'
  ],
  rapid: [
    ['Ammonium hydroxide, stronger ammonia water', 'strong ammonia solution', 28],
    ['Household ammonia use', 'circulatory stimulant (inhaled); counter-irritant', 28],
    ['Slaked lime', 'calcium hydroxide', 28],
    ['Calcium hydroxide with fatty acids forms', 'calcium soaps (emulsifiers)', 28],
    ['Caustic potash, potassa', 'potassium hydroxide', 29],
    ['Saponifying agent', 'potassium hydroxide', 29],
    ['Caustic soda, soda lye', 'sodium hydroxide', 29],
    ['Why NaOH is preferred to KOH', 'less deliquescent, milder, cheaper', 29],
    ['Container for NaOH', 'hard glass with rubber stoppers', 29],
    ['Soda lime contains', 'Ca(OH)<sub>2</sub> with NaOH and/or KOH', 29],
    ['Base used as a buffering agent', 'potassium bicarbonate', 29],
    ['Gas freed by effervescent mixtures', 'carbon dioxide', 29]
  ],
  questions: [
    ['ch02-base-ammonia-caution', 'r', 28, 'What does the NF XV caution say to do when opening strong ammonia solution?', ['Cool the container well and cover the closure with a cloth while opening', 'This is the NF XV caution, along with not tasting or inhaling the vapors (p. 28).'], ['Warm the container to release pressure', 'The caution says to cool it well first (p. 28).'], ['Inhale briefly to check strength', 'The caution says never to inhale the vapors (p. 28).'], ['Spread paraffin around the stopper', 'Paraffin around a glass stopper is advice for sodium hydroxide bottles (p. 29).']],
    ['ch02-base-soda-lime', 'u', 28, 'Why is calcium hydroxide combined with NaOH or KOH as soda lime?', ['It absorbs CO<sub>2</sub> from expired air in metabolic function tests', 'This ability is why it is used in soda lime (p. 28).'], ['It forms calcium soaps that emulsify', 'Calcium soaps are a separate use of its alkalinity (p. 28).'], ['It is a strong oxidizing agent', 'The book does not describe calcium hydroxide as an oxidizer (p. 28).'], ['It attacks soft glass', 'Sodium hydroxide attacks soft glass (p. 29).']],
    ['ch02-base-naoh-glass', 'r', 29, 'Which container is right for sodium hydroxide?', ['Hard glass with a rubber stopper', 'NaOH attacks soft glass (p. 29).'], ['Soft glass with a glass stopper', 'NaOH attacks soft glass, and a glass stopper needs petroleum or paraffin (p. 29).'], ['Any glass, since NaOH does not react with glass', 'NaOH attacks soft glass (p. 29).'], ['Light-resistant container only', 'Light resistance is required for silver compounds (p. 6).']],
    ['ch02-base-naoh-vs-koh', 'u', 29, 'Why is sodium hydroxide often preferred over potassium hydroxide for the same uses?', ['It is less deliquescent, milder and cheaper', 'These are the book’s three advantages (p. 29).'], ['It is a stronger caustic', 'The book calls NaOH milder (p. 29).'], ['It does not attack glass', 'NaOH attacks soft glass (p. 29).'], ['It absorbs more carbon dioxide', 'The book does not give this as an advantage (p. 29).']],
    ['ch02-base-potassa', 'r', 29, 'Which base is called caustic potash or potassa, and is a saponifying agent?', ['Potassium hydroxide', 'KOH hydrolyzes fatty acid esters (p. 29).'], ['Potassium bicarbonate', 'Potassium bicarbonate is a buffering agent (p. 29).'], ['Potassium carbonate', 'Potassium carbonate is potash, an alkalizer and diuretic (p. 4).'], ['Calcium hydroxide', 'Calcium hydroxide is slaked lime (p. 28).']],
    ['ch02-base-effervescent', 'r', 29, 'Which base is preferred in effervescent mixtures with tartaric or citric acid?', ['Sodium bicarbonate', 'In water it reacts with the acids to free CO<sub>2</sub> (p. 29).'], ['Potassium bicarbonate', 'Potassium bicarbonate is used as a buffering agent (p. 29).'], ['Sodium carbonate', 'Sodium carbonate forms sodium salts of acidic drugs (p. 29).'], ['Soda lime', 'Soda lime is for metabolism tests, anesthesia and O<sub>2</sub> therapy (p. 29).']],
    ['ch02-ev-naoh', 'ev', 29, 'Sodium hydroxide solution is stored in a soft-glass bottle with a plain glass stopper. The best judgment is:', ['Poor: NaOH attacks soft glass; use hard glass with a rubber stopper, or put petroleum or paraffin around a glass stopper', 'Stated in the storage caution (p. 29).'], ['Correct, because glass resists all bases', 'Sodium hydroxide attacks soft glass (p. 29).'], ['Correct, as long as the bottle is amber', 'The problem is the glass type and stopper, not light (p. 29).'], ['Poor, because NaOH must be stored as a gas', 'NaOH is stored as a solid or solution, in suitable glass (p. 29).']]
  ]
};
