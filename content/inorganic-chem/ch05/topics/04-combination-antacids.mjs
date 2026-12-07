/* 5.4 Combination antacids. Source: pp. 74–75. */
const S = (n) => `<sub>${n}</sub>`;
export default {
  slug: 'combination-antacids',
  number: '5.4',
  title: 'Combination antacids',
  pages: [74, 75],
  intro: { html: 'Mixing antacids balances magnesium’s laxative effect against the constipation of calcium and aluminum. Mixtures also neutralize better. Know each brand by its contents.', page: 74 },
  quick: [
    {
      type: 'diagram',
      id: 'antacid-balance',
      art: 'seesaw',
      title: 'Why antacids are combined',
      page: 74,
      caption: 'Each side offsets the other’s effect on the bowel.',
      labels: { left: 'Calcium and aluminum antacids', leftText: 'Constipation', right: 'Magnesium antacids', rightText: 'Laxative effect', combo: 'Combined: the effects offset each other, and the mixture neutralizes more effectively' }
    },
    {
      type: 'table',
      id: 'combos',
      title: 'Combination products',
      page: [74, 75],
      columns: [{ label: 'Product' }, { label: 'Contents', recall: true }, { label: 'Note', recall: true }],
      rows: [
        ['Maalox', `Al(OH)${S(3)} gel and Mg(OH)${S(2)}`, 'Suspension 15 mL four to six times daily; tablets once or twice daily'],
        ['Gelusil', `Al(OH)${S(3)} gel and magnesium trisilicate`, 'Trisilicate claimed to protect the stomach lining'],
        ['Magaldrate', 'Hydrated magnesium aluminate', '400 to 800 mg, between meals and at bedtime'],
        ['Alginic acid–sodium bicarbonate', 'Alginic acid and sodium bicarbonate', 'Made for symptomatic relief of reflux esophagitis'],
        ['Tums', 'Calcium carbonate', 'None given'],
        ['Kremil-S', `Al(OH)${S(3)}, Mg(OH)${S(2)} and simethicone`, 'None given'],
        ['Gaviscon', 'Sodium alginate, sodium bicarbonate, calcium carbonate', 'None given']
      ]
    },
    {
      type: 'flow',
      id: 'simethicone-flow',
      title: 'How simethicone eases gas',
      page: 74,
      steps: [
        { title: 'Lowers surface tension', text: 'Simethicone reduces the surface tension of gas bubbles.' },
        { title: 'Bubbles merge', text: 'Small bubbles combine into larger ones in the stomach.' },
        { title: 'Gas passes', text: 'Larger bubbles pass out more easily, and less foaming eases gas pain.' },
        { title: 'Limit', text: 'Gas leaves faster, but its formation is not prevented.' }
      ]
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Pairing a fast-acting antacid with a long-acting one calls for a <b>lower dose of each</b>, to limit adverse effects.', page: 74 },
        { html: 'Simethicone speeds gas out but <b>does not prevent</b> gas from forming.', page: 74 },
        { html: 'Gelusil pairs aluminum hydroxide with magnesium <b>trisilicate</b>; Maalox pairs it with magnesium <b>hydroxide</b>.', page: 74 }
      ]
    }
  ],
  full: [
    {
      id: 'combination-rationale',
      title: 'Why combine antacids',
      page: 74,
      groups: [
        ['Rationale', [
          'To offset the constipating effect of calcium and aluminum with the laxative effect of magnesium.',
          'To neutralize more effectively.',
          'A mixture of a fast-onset antacid and a supposedly longer-acting one should use a lower dose of each, to lessen adverse effects.'
        ]]
      ]
    },
    {
      id: 'combination-products',
      title: 'The products',
      page: [74, 75],
      groups: [
        ['Aluminum and magnesium mixtures', [
          [`Al(OH)${S(3)} gel–Mg(OH)${S(2)} (Maalox): suspension 15 mL four to six times daily; tablets once or twice daily.`, 74],
          [`Al(OH)${S(3)} gel–magnesium trisilicate (Gelusil): the claim is that magnesium trisilicate protects the stomach lining.`, 74],
          ['Magaldrate (hydrated magnesium aluminate): 400 to 800 mg, preferably between meals and at bedtime.', 74],
          [`Al(OH)${S(3)}–Mg(OH)${S(2)} and simethicone (Kremil-S).`, 75]
        ]],
        ['Simethicone-containing antacids', [
          ['Simethicone lowers the surface tension of gas bubbles, so they combine into larger bubbles that pass out of the stomach more easily.', 74],
          ['It speeds the exit of gas but does not prevent gas formation.', 74],
          ['By decreasing foaming, it can relieve the pain of intestinal gas and ease flatulence.', 74]
        ]],
        ['Alginate and calcium products', [
          ['Alginic acid–sodium bicarbonate: made for symptomatic relief of reflux esophagitis, an inflammation of the esophagus from regurgitated stomach contents.', 75],
          ['Calcium carbonate antacid (Tums) (see <a href="@ch05/calcium-magnesium-antacids#calcium-antacids">5.3</a>).', 75],
          ['Sodium alginate, sodium bicarbonate and calcium carbonate (Gaviscon).', 75]
        ]]
      ]
    }
  ],
  summary: [
    'Combine antacids to offset calcium and aluminum constipation with magnesium’s laxative effect, and to neutralize better; lower each dose.',
    'Maalox: Al(OH)₃ gel + Mg(OH)₂. Gelusil: Al(OH)₃ gel + magnesium trisilicate. Magaldrate: hydrated magnesium aluminate.',
    'Simethicone merges gas bubbles so they pass, but does not stop gas forming. Kremil-S adds it to Al(OH)₃–Mg(OH)₂.',
    'Alginic acid–sodium bicarbonate: reflux esophagitis. Gaviscon: sodium alginate, sodium bicarbonate, calcium carbonate.'
  ],
  rapid: [
    ['Maalox suspension dose', '15 mL four to six times daily', 74],
    ['Gelusil claim', 'magnesium trisilicate protects the stomach lining', 74],
    ['Magaldrate dose', '400 to 800 mg, between meals and at bedtime', 74],
    ['Simethicone limit', 'speeds gas out but does not prevent it forming', 74],
    ['Gaviscon contents', 'sodium alginate, sodium bicarbonate, calcium carbonate', 75],
    ['Tums contents', 'calcium carbonate', 75]
  ],
  questions: [
    ['ch05-co-rationale', 'r', 74, 'What are the reasons for combining antacids?', ['To offset calcium and aluminum constipation with magnesium’s laxative effect, and to neutralize more effectively', 'These are the two reasons given (p. 74).'], ['To allow a higher dose of each antacid', 'The book says each should have a lowered dose (p. 74).'], ['To make the antacid absorbable', 'An ideal antacid should not be absorbable (p. 70).'], ['To release more gas', 'An ideal antacid should not release much gas (p. 70).']],
    ['ch05-co-maalox', 'r', 74, 'What does Maalox combine?', ['Aluminum hydroxide gel and magnesium hydroxide', 'This is the book’s Maalox (p. 74).'], ['Aluminum hydroxide gel and magnesium trisilicate', 'That is Gelusil (p. 74).'], ['Sodium alginate, sodium bicarbonate and calcium carbonate', 'That is Gaviscon (p. 75).'], ['Aluminum hydroxide, magnesium hydroxide and simethicone', 'That is Kremil-S (p. 75).']],
    ['ch05-co-gelusil', 'r', 74, 'Which product combines aluminum hydroxide gel with magnesium trisilicate?', ['Gelusil', 'This is the book’s Gelusil (p. 74).'], ['Maalox', 'Maalox pairs aluminum hydroxide gel with magnesium hydroxide (p. 74).'], ['Kremil-S', 'Kremil-S adds simethicone to aluminum and magnesium hydroxides (p. 75).'], ['Gaviscon', 'Gaviscon contains sodium alginate, sodium bicarbonate and calcium carbonate (p. 75).']],
    ['ch05-co-simethicone', 'u', 74, 'How does simethicone help a patient with gas?', ['It lowers the surface tension of gas bubbles so they merge and pass more easily', 'This is the book’s mechanism (p. 74).'], ['It prevents gas from forming', 'It does not prevent gas formation (p. 74).'], ['It forms a protective silica layer', 'That is magnesium trisilicate (p. 74).'], ['It adsorbs bacterial toxins', 'Adsorbent-protectives adsorb toxins (p. 75).']],
    ['ch05-co-reflux', 'r', 75, 'Which combination was formulated for the symptomatic relief of reflux esophagitis?', ['Alginic acid–sodium bicarbonate', 'The book gives this purpose (p. 75).'], ['Magaldrate', 'Magaldrate is hydrated magnesium aluminate taken between meals and at bedtime (p. 74).'], ['Maalox', 'The book gives only Maalox’s contents and doses (p. 74).'], ['Bismuth subsalicylate', 'It treats diarrhea and helps eradicate H. pylori (p. 76).']],
    ['ch05-co-magaldrate', 'r', 74, 'What is magaldrate?', ['Hydrated magnesium aluminate', 'The book defines it this way (p. 74).'], ['Magnesium trisilicate', 'Magnesium trisilicate is Gelusil’s partner (p. 74).'], ['Calcined magnesia', 'Calcined magnesia is magnesium oxide (p. 73).'], ['Bismuth magma', 'Bismuth magma is milk of bismuth (p. 76).']],
    ['ch05-co-kremil', 'r', 75, 'What does Kremil-S contain?', ['Aluminum hydroxide, magnesium hydroxide and simethicone', 'This is the book’s Kremil-S (p. 75).'], ['Calcium carbonate only', 'That is Tums (p. 75).'], ['Sodium alginate, sodium bicarbonate and calcium carbonate', 'That is Gaviscon (p. 75).'], ['Aluminum hydroxide gel and magnesium trisilicate', 'That is Gelusil (p. 74).']],
    ['ch05-ap-maalox', 'ap', 74, 'A patient on aluminum hydroxide alone becomes constipated. Which product pairs it with an ingredient that offsets this?', ['Maalox, with magnesium hydroxide', 'Magnesium antacids cause diarrhea and aluminum ones constipation (p. 71); Maalox pairs them (p. 74).'], ['Tums', 'Tums is calcium carbonate, which also constipates (pp. 71-75).'], ['Dihydroxyaluminum aminoacetate', 'It also causes constipation (p. 72).'], ['Aluminum phosphate', 'It is another aluminum antacid (p. 71).']]
  ]
};
