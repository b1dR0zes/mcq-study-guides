/* 4.6 Acid-base therapy and combination infusions. Source: pp. 64–66. */
const S = (n) => `<sub>${n}</sub>`;
export default {
  slug: 'acid-base-therapy',
  number: '4.6',
  title: 'Acid-base therapy and combination infusions',
  pages: [64, 66],
  intro: { html: 'Sodium salts that yield bicarbonate treat metabolic acidosis. Ammonium salts treat metabolic alkalosis. Fixed mixtures such as Ringer’s Injection maintain or replace water and electrolytes.', page: 64 },
  quick: [
    {
      type: 'table',
      id: 'therapy-salts',
      title: 'The eight acid-base salts',
      page: [64, 66],
      columns: [{ label: 'Salt' }, { label: 'Main uses', recall: true }],
      rows: [
        [`Sodium acetate (CH${S(3)}COONa·3H${S(2)}O)`, 'Metabolic acidosis of acute cholera, uremic acidosis; diuretic, diaphoretic, mild cathartic, systemic alkalizer'],
        [`Potassium acetate (CH${S(3)}COOK)`, 'Diaphoretic, diuretic, alkalizer; part of potassium triplex'],
        [`Sodium bicarbonate (NaHCO${S(3)})`, 'Acid neutralizer; gastric hyperacidity; drug of choice for systemic acidosis; urine alkalinizer; methyl alcohol antidote'],
        [`Potassium bicarbonate (KHCO${S(3)})`, 'Electrolyte replenisher; in K-Lyte; antacid for sodium-restricted patients'],
        [`Sodium citrate (Na${S(3)}(C${S(6)}H${S(5)}O${S(7)}))`, 'Anticoagulant for whole blood; bicarbonate-reserve restorer in chronic acidosis; diuretic'],
        [`Potassium citrate (K${S(3)}(C${S(6)}H${S(5)}O${S(7)}))`, 'Systemic alkalizer, diuretic, diaphoretic, expectorant, laxative, gastric antacid'],
        [`Sodium lactate (C${S(3)}H${S(5)}NaO${S(3)})`, 'Fluid and electrolyte replenisher in metabolic acidosis'],
        [`Ammonium chloride (NH${S(4)}Cl)`, 'Acid-base equilibrium, especially combating alkalosis']
      ]
    },
    {
      type: 'table',
      id: 'combination-infusions',
      title: 'Official combination infusions',
      page: 66,
      columns: [{ label: 'Product' }, { label: 'Contains or does', recall: true }],
      rows: [
        ['Ringer’s Injection', 'Sodium chloride, potassium chloride, calcium chloride'],
        ['Lactated Ringer’s Injection', 'Sodium chloride, potassium chloride, calcium chloride, sodium lactate'],
        ['Oral electrolyte solutions', 'Maintenance water and electrolytes once usual intake stops; replace mild to moderate losses, as from diarrhea']
      ]
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: '<b>Sodium</b> salts treat metabolic acidosis; <b>ammonium</b> salts treat metabolic alkalosis.', page: 64 },
        { html: 'Potassium bicarbonate suits sodium-restricted patients, but prolonged use risks <b>hyperpotassemia</b>.', page: 65 },
        { html: 'Every maintenance solution should contain <b>at least 5% dextrose</b>.', page: 66 }
      ]
    }
  ],
  full: [
    {
      id: 'therapy-principles',
      title: 'Principles',
      page: 64,
      groups: [
        ['Treating each imbalance', [
          'Metabolic acidosis is treated with the sodium salts of bicarbonate, lactate, acetate and citrate.',
          'Carbon dioxide from the tricarboxylic acid cycle and carbonic anhydrase together form bicarbonate, which reduces the bicarbonate deficit.',
          'Metabolic alkalosis is treated with ammonium salts, which act in the kidneys to slow the sodium-hydrogen exchange.'
        ]]
      ]
    },
    {
      id: 'acetates-bicarbonates',
      title: 'Acetates and bicarbonates',
      page: [64, 65],
      official: 'USP 38 / NF 33',
      groups: [
        ['Sodium acetate and potassium acetate', [
          [`Sodium acetate (CH${S(3)}COONa·3H${S(2)}O): metabolic acidosis of acute cholera and uremic acidosis; also a diuretic, diaphoretic, mild cathartic and systemic alkalizer.`, 64],
          [`Potassium acetate (CH${S(3)}COOK): a diaphoretic, diuretic and alkalizer.`, 64],
          ['With potassium citrate and bicarbonate, potassium acetate makes up potassium triplex.', 64]
        ]],
        [`Sodium bicarbonate (NaHCO${S(3)})`, [
          ['An acid neutralizer, a cure for gastric hyperacidity, and a treatment for systemic acidosis.', 65],
          ['By mouth it makes the urine less acid, or even alkaline. This lowers the chance of drugs crystallizing in the kidneys or urinary tract.', 65],
          ['A current drug of choice for systemic acidosis, given parenterally and orally.', 65],
          ['An antidote to methyl alcohol poisoning. For its antacid use, see <a href="@ch05/sodium-aluminum-antacids#sodium-bicarbonate-antacid">5.2</a>.', 65],
          ['Used to make effervescent salts, baking powders, fire extinguishers, carbonated drinks and cleaning mixtures.', 65]
        ]],
        [`Potassium bicarbonate (KHCO${S(3)})`, [
          ['An electrolyte replenisher.', 65],
          ['With potassium acetate and citrate (potassium triplex), part of an oral effervescent potassium replacement solution (K-Lyte).', 65],
          ['An antacid for people who must restrict sodium, with a risk of hyperpotassemia in prolonged use.', 65]
        ]]
      ]
    },
    {
      id: 'citrates-lactate-ammonium',
      title: 'Citrates, lactate and ammonium chloride',
      page: [65, 66],
      official: 'USP 38 / NF 33',
      groups: [
        ['Citrates', [
          ['Sodium citrate: an anticoagulant for whole blood. It chelates serum calcium, removing one of the components of blood clotting.', 65],
          ['Sodium citrate is also a bicarbonate-reserve restorer in chronic acidosis, and a diuretic.', 65],
          ['Potassium citrate: a systemic alkalizer, diuretic, diaphoretic, expectorant, laxative and gastric antacid.', 65]
        ]],
        ['Sodium lactate and ammonium chloride', [
          [`Sodium lactate (C${S(3)}H${S(5)}NaO${S(3)}): a fluid and electrolyte replenisher in metabolic acidosis.`, 66],
          ['Ammonium chloride (NH₄Cl), synonym muriate of Hartshorn: important in keeping the body’s acid-base equilibrium, especially in combating alkalosis (see <a href="@ch08/expectorants-emetics#ammonium-chloride">8.4 Ammonium chloride</a>).', 66]
        ]]
      ]
    },
    {
      id: 'combination-therapy',
      title: 'Electrolyte combination therapy',
      page: 66,
      groups: [
        ['Two aims', [
          'Fluid maintenance: supplies normal water and electrolyte needs to patients who cannot take them by mouth.',
          'All maintenance solutions should contain at least 5% dextrose, to limit the build-up of starvation metabolites such as urea, phosphate and ketone bodies.',
          'Electrolyte replacement: needed after heavy loss of water and electrolytes in prolonged fever, severe vomiting and diarrhea.'
        ]],
        ['Official combination infusions', [
          'Ringer’s Injection: sodium chloride, potassium chloride and calcium chloride.',
          'Lactated Ringer’s Injection: sodium chloride, potassium chloride, calcium chloride and sodium lactate.',
          'Oral electrolyte solutions: supply maintenance water and electrolytes once usual food and drink stop, before serious losses occur.',
          'They also replace mild to moderate fluid losses from diarrhea and other conditions.'
        ]]
      ]
    }
  ],
  summary: [
    'Metabolic acidosis: sodium salts of bicarbonate, lactate, acetate, citrate. Metabolic alkalosis: ammonium salts, which slow the sodium-hydrogen exchange.',
    'Sodium bicarbonate: drug of choice for systemic acidosis; urine alkalinizer; methyl alcohol antidote.',
    'Potassium triplex: potassium acetate, bicarbonate and citrate. KHCO₃ antacid for sodium restriction risks hyperpotassemia. Sodium citrate chelates calcium.',
    'Maintenance solutions: at least 5% dextrose. Lactated Ringer’s adds sodium lactate to the sodium, potassium and calcium chlorides of Ringer’s.'
  ],
  rapid: [
    ['Salts that treat metabolic acidosis', 'sodium bicarbonate, lactate, acetate, citrate', 64],
    ['Salts that treat metabolic alkalosis', 'ammonium salts', 64],
    ['Sodium acetate uses', 'acidosis of acute cholera, uremic acidosis; diuretic, diaphoretic, cathartic, alkalizer', 64],
    ['K-Lyte', 'oral effervescent potassium replacement with potassium bicarbonate', 65],
    ['How sodium citrate stops clotting', 'chelates serum calcium', 65],
    ['Potassium citrate uses', 'alkalizer, diuretic, diaphoretic, expectorant, laxative, antacid', 65],
    ['Minimum dextrose in maintenance solutions', 'at least 5%', 66],
    ['Ringer’s Injection contents', 'sodium chloride, potassium chloride, calcium chloride', 66]
  ],
  questions: [
    ['ch04-th-acidosis-salts', 'r', 64, 'Which salts does the book use to treat metabolic acidosis?', ['Sodium salts of bicarbonate, lactate, acetate and citrate', 'These are the book’s salts (p. 64).'], ['Ammonium salts', 'Ammonium salts treat metabolic alkalosis (p. 64).'], ['Calcium salts', 'Calcium salts are for calcium replacement (p. 61).'], ['Magnesium sulfate', 'Magnesium sulfate is a CNS depressant for eclampsia (p. 62).']],
    ['ch04-th-alkalosis', 'u', 64, 'How do ammonium salts treat metabolic alkalosis?', ['They act in the kidneys to slow the sodium-hydrogen exchange', 'This is the book’s mechanism (p. 64).'], ['They add bicarbonate to the blood', 'Adding bicarbonate is how acidosis is treated (p. 64).'], ['They chelate serum calcium', 'Sodium citrate chelates calcium (p. 65).'], ['They make the lungs retain CO₂', 'CO₂ retention is the lungs’ response in metabolic alkalosis, not a drug action (p. 63).']],
    ['ch04-th-triplex', 'r', 65, 'Which salts make up potassium triplex?', ['Potassium acetate, bicarbonate and citrate', 'The book names these three (pp. 64–65).'], ['Sodium chloride, potassium chloride and calcium chloride', 'These make up Ringer’s Injection (p. 66).'], ['Sodium acetate, citrate and lactate', 'These are sodium salts for acidosis (pp. 64–66).'], ['Potassium chloride, iodide and citrate', 'The book’s triplex has acetate, bicarbonate and citrate (pp. 64–65).']],
    ['ch04-th-methanol', 'a', 65, 'A patient has methyl alcohol poisoning. Which electrolyte does the book name as an antidote?', ['Sodium bicarbonate', 'The book gives this use (p. 65).'], ['Sodium chloride', 'Sodium chloride is the silver antidote (p. 60).'], ['Potassium chloride', 'KCl is the antidote in digitalis intoxication (p. 61).'], ['Ammonium chloride', 'Ammonium chloride combats alkalosis (p. 66).']],
    ['ch04-th-citrate', 'u', 65, 'How does sodium citrate work as an anticoagulant for whole blood?', ['It chelates serum calcium, removing one component of clotting', 'This is the book’s mechanism (p. 65).'], ['It restores the bicarbonate reserve', 'That is its separate use in chronic acidosis (p. 65).'], ['It acts as a diuretic', 'Diuresis is a separate use (p. 65).'], ['It slows the sodium-hydrogen exchange', 'That is how ammonium salts act (p. 64).']],
    ['ch04-th-khco3', 'a', 65, 'A patient must restrict sodium and needs an antacid. Which salt does the book suggest, and with what risk?', ['Potassium bicarbonate, with a risk of hyperpotassemia in prolonged use', 'This is the book’s use and caution (p. 65).'], ['Sodium bicarbonate, with no risk', 'The book gives KHCO₃ for sodium-restricted patients (p. 65).'], ['Potassium citrate, with a risk of hypocalcemia', 'The book names no such risk for potassium citrate (p. 65).'], ['Sodium citrate, with a risk of bleeding', 'Sodium citrate is an anticoagulant, bicarbonate restorer and diuretic (p. 65).']],
    ['ch04-th-dextrose', 'r', 66, 'What is the least dextrose every maintenance solution should contain?', ['5%', 'At least 5%, to limit starvation metabolites (p. 66).'], ['10%', 'The book says at least 5% (p. 66).'], ['2%', 'The book says at least 5% (p. 66).'], ['50%', 'The book says at least 5% (p. 66).']],
    ['ch04-th-lactated', 'r', 66, 'What does Lactated Ringer’s Injection contain that Ringer’s Injection does not?', ['Sodium lactate', 'Both have sodium, potassium and calcium chloride; only the lactated form adds sodium lactate (p. 66).'], ['Potassium chloride', 'Both contain potassium chloride (p. 66).'], ['Calcium chloride', 'Both contain calcium chloride (p. 66).'], ['Dextrose', 'The book gives dextrose for maintenance solutions, not as a Ringer’s ingredient (p. 66).']]
  ]
};
