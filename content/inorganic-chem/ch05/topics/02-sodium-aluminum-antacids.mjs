/* 5.2 Sodium and aluminum antacids. Source: pp. 71–72. */
const S = (n) => `<sub>${n}</sub>`;
export default {
  slug: 'sodium-aluminum-antacids',
  number: '5.2',
  title: 'Sodium and aluminum antacids',
  pages: [71, 72],
  intro: { html: 'Sodium bicarbonate acts fast but briefly and can be absorbed. Aluminum antacids are not absorbed and cause no systemic alkalosis, but they constipate and can deplete phosphate.', page: 71 },
  quick: [
    {
      type: 'table',
      id: 'na-al-antacids',
      title: 'Sodium and aluminum antacids compared',
      page: [71, 72],
      columns: [{ label: 'Antacid' }, { label: 'Key points', recall: true }, { label: 'Usual dose', recall: true }],
      rows: [
        [`Sodium bicarbonate (NaHCO${S(3)})`, 'Rapid onset, short duration; CO₂ causes belching and flatulence; sodium retention; may cause systemic alkalosis; blocks tetracycline absorption', '300 mg to 2 g four times daily'],
        [`Aluminum hydroxide (Al(OH)${S(3)})`, 'Hyperchlorhydria, peptic ulcer, intestinal toxemia; no systemic alkalosis; precipitates phosphate', '15 mL (300 mg) four to six times a day'],
        [`Aluminum phosphate (AlPO${S(4)})`, 'Releases phosphate anion; for patients whose phosphate loss is a problem', '15–30 mL every two hours'],
        ['Dihydroxyaluminum aminoacetate', 'Better than dried aluminum hydroxide gel; constipation, phosphate depletion', '500 mg to 1 g four times a day'],
        ['Dihydroxyaluminum sodium carbonate', 'Rapid onset, then prolonged action and buffering; drawbacks: sodium, CO₂, aluminum problems', '300 to 600 mg or as required']
      ]
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Sodium bicarbonate is <b>not for sodium-restricted patients</b>: it is readily absorbed and causes retention.', page: 71 },
        { html: 'Aluminum hydroxide <b>precipitates phosphate</b>; aluminum phosphate suits patients for whom phosphate loss is a problem.', page: 71 },
        { html: 'Sodium bicarbonate inhibits GI absorption of <b>tetracycline</b>.', page: 71 }
      ]
    }
  ],
  full: [
    {
      id: 'sodium-bicarbonate-antacid',
      title: 'Sodium bicarbonate (NaHCO₃)',
      page: 71,
      official: 'USP 38 / NF 33',
      groups: [
        ['Action', [
          'Highly water-soluble with a rapid onset, but a relatively short duration.',
          'It raises gastric pH sharply. CO₂ released in acid causes belching and flatulence.',
          'Its main use is reacting with acid to release CO₂, which gives a “sparkling” flavor to salty-tasting preparations (see <a href="@ch04/acid-base-therapy#acetates-bicarbonates">4.6 Sodium bicarbonate</a>).'
        ]],
        ['Cautions and dose', [
          'Readily absorbed and causes retention, so it is not for patients who need sodium restriction.',
          'It inhibits absorption of tetracycline from the GI tract.',
          'Absorbable and able to cause systemic alkalosis, so it should be used with precaution.',
          'Usual dose: 300 mg to 2 g four times daily.'
        ]]
      ]
    },
    {
      id: 'aluminum-antacids',
      title: 'Aluminum-containing antacids',
      page: [71, 72],
      official: 'USP 38 / NF 33',
      groups: [
        [`Aluminum hydroxide (Al(OH)${S(3)})`, [
          ['Forms: aluminum hydroxide gel and dried aluminum hydroxide gel (see <a href="@ch01/boron-carbon#aluminum">1.6 Aluminum</a>).', 71],
          ['Treats hyperchlorhydria, peptic ulcer and intestinal toxemia.', 71],
          ['Does not produce systemic alkalosis.', 71],
          ['Usual dose: 15 mL four to six times a day, equal to 300 mg of aluminum hydroxide four to six times a day.', 71],
          ['It can precipitate phosphate and so interferes with its absorption.', 71]
        ]],
        [`Aluminum phosphate (AlPO${S(4)})`, [
          ['Its acid-conserving ability rests on the release of phosphate anion.', 71],
          ['Prescribed for patients whose phosphate loss may be a problem during antacid therapy.', 71],
          ['Usual dose: 15–30 mL every two hours.', 71]
        ]],
        ['Dihydroxyaluminum aminoacetate', [
          [`Formula: NH${S(2)}CH${S(2)}COO-Al(OH)${S(2)}·xH${S(2)}O.`, 72],
          ['Usual dose: 500 mg to 1 g four times a day.', 72],
          ['Regarded as more effective than dried aluminum hydroxide gel.', 72],
          ['Side effects: constipation and phosphate depletion.', 72]
        ]],
        ['Dihydroxyaluminum sodium carbonate', [
          [`Formula: (HO)${S(2)}AlOCO${S(2)}Na·xH${S(2)}O.`, 72],
          ['Reported to act rapidly, followed by a more prolonged reaction and a buffering action.', 72],
          ['Drawbacks: its sodium, CO₂ release, and the usual problems of aluminum antacids.', 72],
          ['Usual dose: 300 to 600 mg, or as required.', 72]
        ]]
      ]
    }
  ],
  summary: [
    'Sodium bicarbonate: rapid but short; CO₂ belching; absorbed, so sodium retention and systemic alkalosis; blocks tetracycline; 300 mg to 2 g four times daily.',
    'Aluminum hydroxide: hyperchlorhydria, peptic ulcer, intestinal toxemia; no systemic alkalosis; precipitates phosphate.',
    'Aluminum phosphate: releases phosphate; for patients at risk of phosphate loss.',
    'Dihydroxyaluminum aminoacetate: constipation, phosphate depletion. Dihydroxyaluminum sodium carbonate: fast then prolonged; sodium and CO₂ drawbacks.'
  ],
  rapid: [
    ['Sodium bicarbonate onset and duration', 'rapid onset, relatively short duration', 71],
    ['Why sodium bicarbonate causes belching', 'CO₂ evolves when it meets acid', 71],
    ['Sodium bicarbonate usual dose', '300 mg to 2 g four times daily', 71],
    ['Aluminum hydroxide forms', 'aluminum hydroxide gel, dried aluminum hydroxide gel', 71],
    ['Basis of aluminum phosphate’s acid-conserving ability', 'release of phosphate anion', 71],
    ['Aluminum phosphate usual dose', '15–30 mL every two hours', 71],
    ['Dihydroxyaluminum aminoacetate dose', '500 mg to 1 g four times a day', 72],
    ['Drawbacks of dihydroxyaluminum sodium carbonate', 'sodium, CO₂ release, aluminum antacid problems', 72]
  ],
  questions: [
    ['ch05-na-onset', 'r', 71, 'Which describes sodium bicarbonate as an antacid?', ['Rapid onset with a relatively short duration', 'This is the book’s description (p. 71).'], ['Slow onset with a long duration', 'It has a rapid onset and short duration (p. 71).'], ['Not absorbed from the GI tract', 'It is readily absorbed (p. 71).'], ['Releases no gas in acid', 'CO₂ release causes belching and flatulence (p. 71).']],
    ['ch05-na-restrict', 'r', 71, 'Which antacid is not indicated on a sodium-restricted diet?', ['Sodium bicarbonate', 'It is readily absorbed and causes retention (p. 71).'], ['Aluminum hydroxide', 'The book raises no sodium concern for it; it does not cause systemic alkalosis (p. 71).'], ['Aluminum phosphate', 'It suits patients whose phosphate loss is a problem (p. 71).'], ['Magnesium trisilicate', 'It is a gastric antacid for peptic ulcer (p. 74).']],
    ['ch05-na-tetracycline', 'r', 71, 'Sodium bicarbonate inhibits the GI absorption of which drug?', ['Tetracycline', 'The book states this (p. 71).'], ['Digitalis', 'KCl is the antidote in digitalis intoxication (p. 61).'], ['Phosphate', 'Aluminum hydroxide interferes with phosphate absorption (p. 71).'], ['Calcium', 'Sodium citrate chelates serum calcium (p. 65).']],
    ['ch05-al-phosphate', 'u', 71, 'Why can aluminum hydroxide cause a phosphate problem?', ['It precipitates phosphate and interferes with its absorption', 'This is the book’s explanation (p. 71).'], ['It releases phosphate anion', 'Aluminum phosphate releases phosphate anion (p. 71).'], ['It causes systemic alkalosis', 'Aluminum hydroxide does not produce systemic alkalosis (p. 71).'], ['It contains sodium', 'Sodium is a drawback of dihydroxyaluminum sodium carbonate (p. 72).']],
    ['ch05-al-alpo4', 'r', 71, 'Which aluminum antacid is used when phosphate loss during antacid therapy is a concern?', ['Aluminum phosphate', 'It is prescribed when phosphate loss may be a problem (p. 71).'], ['Aluminum hydroxide', 'It precipitates phosphate (p. 71).'], ['Dihydroxyaluminum aminoacetate', 'It causes phosphate depletion (p. 72).'], ['Dihydroxyaluminum sodium carbonate', 'Its drawbacks are sodium, CO₂ and aluminum problems (p. 72).']],
    ['ch05-al-aminoacetate', 'r', 72, 'What are the side effects of dihydroxyaluminum aminoacetate?', ['Constipation and phosphate depletion', 'These are its listed side effects (p. 72).'], ['Diarrhea and magnesium poisoning', 'These come with magnesium antacids (pp. 71, 73).'], ['Belching from CO₂', 'CO₂ belching is a sodium bicarbonate effect (p. 71).'], ['Systemic alkalosis', 'Sodium bicarbonate may cause systemic alkalosis (p. 71).']],
    ['ch05-al-hydroxide-uses', 'r', 71, 'Aluminum hydroxide treats which conditions?', ['Hyperchlorhydria, peptic ulcer and intestinal toxemia', 'These are its listed uses (p. 71).'], ['Achlorhydria', 'Dilute hydrochloric acid treats achlorhydria (p. 70).'], ['Reflux esophagitis', 'Alginic acid–sodium bicarbonate was made for reflux esophagitis (p. 75).'], ['Arsenic poisoning', 'Magnesium oxide is the arsenic antidote (p. 73).']],
    ['ch05-an-po4', 'an', 71, 'A patient on long-term aluminum hydroxide develops phosphate depletion. The cause, and a better aluminum antacid, are:', ['Al(OH)₃ precipitates phosphate; aluminum phosphate suits patients whose phosphate loss is a problem', 'Stated for the two aluminum antacids (p. 71).'], ['Al(OH)₃ causes systemic alkalosis; sodium bicarbonate is better', 'Al(OH)₃ causes no systemic alkalosis (p. 71).'], ['Al(OH)₃ blocks tetracycline; dihydroxyaluminum aminoacetate is better', 'Tetracycline is blocked by sodium bicarbonate, and the aminoacetate also depletes phosphate (pp. 71-72).'], ['Al(OH)₃ releases phosphate; aluminum hydroxide gel is better', 'Al(OH)₃ precipitates phosphate (p. 71).']]
  ]
};
