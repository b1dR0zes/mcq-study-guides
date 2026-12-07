/*
 * 8.2 Inhalants. Source: Tan & See, printed pp. 101–104 (PDF pp. 111–114).
 * Every fact below is paraphrased from those pages. Mnemonics are marked as study aids.
 */

const O2 = 'O<sub>2</sub>';
const CO2 = 'CO<sub>2</sub>';
const N2O = 'N<sub>2</sub>O';
const N2 = 'N<sub>2</sub>';

// Cylinder colours as the book names them (drawn here as flat colours).
const GREEN = '#5d8b66';
const GRAY = '#99a1a7';
const BROWN = '#8a6a4f';
const BLACK = '#2a2e33';

/** Original cylinder drawing. A second colour paints the shoulder (two-tone cylinders). */
function cylinder(body, shoulder) {
  const outline = 'M10 42 Q10 22 30 22 Q50 22 50 42 V138 Q50 146 42 146 H18 Q10 146 10 138 Z';
  const top = 'M10 42 Q10 22 30 22 Q50 22 50 42 V52 H10 Z';
  return `<svg viewBox="0 0 60 156" focusable="false">
  <rect class="metal" x="22" y="4" width="16" height="7" rx="2"/>
  <rect class="metal" x="26" y="10" width="8" height="13" rx="1.5"/>
  <path class="paint" style="--c:${body}" d="${outline}"/>
  ${shoulder ? `<path class="paint" style="--c:${shoulder}" d="${top}"/>` : ''}
  <rect class="shine" x="16" y="46" width="5" height="88" rx="2.5"/>
  <path class="edge" d="${outline}"/>
</svg>`;
}

export default {
  slug: 'inhalants',
  number: '8.2',
  title: 'Inhalants',
  pages: [102, 104],
  quickMinutes: 2,
  intro: {
    html: 'Inhalants are agents, usually gases, used to manage conditions in which hypoxia is a symptom, or as respiratory stimulants. Some of these gases also give ampules and vials an inert atmosphere so the product does not oxidize.',
    page: 101
  },

  /* ---------------- Quick Review: must-memorize ---------------- */
  quick: [
    {
      type: 'table',
      id: 'five-gases',
      title: 'The five official gases',
      columns: [
        { label: 'Gas' },
        { label: 'Synonyms', recall: true, cls: 'syn' },
        { label: 'Main use', recall: true },
        { label: 'Page', cls: 'pgc' }
      ],
      rows: [
        [`Oxygen, ${O2}`, 'dephlogisticated air, aire vital, fire air, aire puro', 'Official inhalant. Relieves cyanosis and dyspnea. Given in poisoning by carbon monoxide, coal gas, nitrous oxide, chloroform and others.', '102'],
        [`Carbon dioxide, ${CO2}`, 'carbonic acid gas, carbonic anhydride', `Mixed with ${O2} and air: respiratory stimulant. As dry ice: destroys tissue by freezing.`, '102–103'],
        ['Helium, He', { html: '<span class="muted">none given</span>', noRecall: true }, `80 : 20 mix with ${O2} for difficult breathing. With ${O2} in high-pressure underwater diving.`, '103'],
        [`Nitrous oxide, ${N2O}`, 'laughing gas, nitrogen monoxide, dinitrogen monoxide', 'Momentary anesthesia, e.g. a dentist pulling teeth or opening abscesses.', '104'],
        [`Nitrogen, ${N2}`, 'azote', 'Pharmaceutical aid: displaces air to lengthen the shelf life of easily oxidized products.', '104']
      ]
    },
    {
      type: 'figureGrid',
      id: 'cylinder-colors',
      title: 'Cylinder colors',
      icon: 'cyl',
      recallLabel: 'Hide colors',
      items: [
        { label: `Oxygen`, value: 'green, or a green label', svg: cylinder(GREEN) },
        { label: `Carbon dioxide`, value: 'gray (metallic)', svg: cylinder(GRAY) },
        { label: `${CO2} up to 7% in ${O2}`, value: 'gray / green', svg: cylinder(GRAY, GREEN) },
        { label: 'Helium', value: 'brown', svg: cylinder(BROWN) },
        { label: `He with 20% or 40% ${O2}`, value: 'brown / green', svg: cylinder(BROWN, GREEN) },
        { label: 'Nitrogen', value: 'black', svg: cylinder(BLACK) }
      ],
      caption: 'Colors as the book gives them: oxygen p. 102, carbon dioxide p. 102, helium p. 103, nitrogen p. 104. Two-tone cylinders are drawn with the second color on the shoulder for illustration only. The book gives no cylinder color for nitrous oxide.'
    },
    {
      type: 'chips',
      id: 'combustion',
      title: 'Supports combustion?',
      icon: 'flame',
      groups: [
        { label: 'Yes', filled: true, chips: [{ html: O2 }, { html: N2O }] },
        { label: 'No', chips: [{ html: 'He' }, { html: N2 }] }
      ],
      notes: [
        { html: `${O2} supports combustion more energetically than air, so no smoking, open flames or sparks near it.`, page: 102 },
        { html: `${N2O} keeps things burning because it breaks down easily into its elements.`, page: 104 },
        { html: `Helium (non-combustible) and nitrogen (non-flammable) do not support combustion.`, page: '103–104' },
        { html: `The ${CO2} entry does not say whether it supports combustion.`, page: '102–103', muted: true }
      ]
    },
    {
      type: 'numbers',
      id: 'key-numbers',
      title: 'Key numbers',
      items: [
        { n: '80 : 20', label: `Helium : oxygen mix for difficult breathing. It has one third the density of air.`, page: 103 },
        { n: 'up to 7%', label: `${CO2} in oxygen, kept in gray/green cylinders.`, page: 102 },
        { n: '1–2 days', label: `Uninterrupted pure ${O2} for this long can cause lung edema if the dose is not regulated.`, page: 102 },
        { n: 'about −79 °C', label: `${CO2} cools to this and turns solid: dry ice.`, page: '102–103' }
      ]
    },
    {
      type: 'hook',
      id: 'color-hook',
      title: 'Memory hook · cylinder colors',
      items: [
        `${O2} = green: green leaves make oxygen.`,
        `${CO2} = gray: gray exhaust smoke.`,
        'He = brown: “Helium, hazelnut brown.”',
        `${N2} = black: “Nitrogen at Night.”`,
        `A mix with ${O2} adds green to the base color.`
      ]
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: `<b>${O2} vs ${N2O}:</b> both keep things burning. The book tells them apart with nitric acid: ${O2} gives reddish-brown vapors (NO<sub>2</sub> and N<sub>2</sub>O<sub>3</sub>), ${N2O} gives no reaction.`, page: 104 },
        { html: `<b>${CO2} and ${N2} as air displacers:</b> the USP allows both in parenteral and topical preparations, but only with a label statement. For CO<sub>2</sub> the label gives the proper precaution; for N<sub>2</sub> it says nitrogen is present.`, page: '103–104' }
      ]
    }
  ],

  /* ---------------- Full Notes: every other detail ---------------- */
  full: [
    {
      id: 'oxygen',
      title: 'Oxygen USP',
      formula: O2,
      page: 102,
      blocks: [
        {
          type: 'compound',
          id: 'oxygen-card',
          name: 'Oxygen',
          formula: O2,
          official: 'USP 38 / NF 33',
          page: 102,
          synonyms: 'dephlogisticated air, aire vital, fire air, aire puro',
          groups: [
            {
              id: 'oxygen-properties',
              label: 'Properties',
              items: [
                'Colorless, odorless and tasteless gas.',
                'Supports combustion more energetically than air does.',
                'At 20 °C and 760 mmHg, 1 volume dissolves in about 32 volumes of water and about 7 volumes of alcohol.',
                'Causes oxidative changes in paints, fats, oils and similar materials. That is why many materials and some medicines contain antioxidants or reducing agents.'
              ]
            },
            {
              id: 'oxygen-storage',
              label: 'Storage and safety',
              items: [
                'Commercial oxygen is kept in cylinders that are usually green or carry a green label.',
                'Because it supports rapid combustion: no smoking or open flames nearby.',
                'Guard against sparks from electrical appliances, clothing or bedding.'
              ]
            },
            {
              id: 'oxygen-uses',
              label: 'Uses',
              items: [
                'Official category: inhalant.',
                'Relieves conditions with cyanosis and dyspnea (difficulty in breathing), such as congestive heart failure, asthma and bronchopneumonia.',
                'Given by nasal tube, mask or tent.',
                'Give pure oxygen for a limited time only. One or two days of uninterrupted inhalation can harm, for example lung edema, if the dose is not regulated.',
                'Also given in poisoning by carbon monoxide, coal gas, nitrous oxide, chloroform and others.'
              ]
            }
          ],
          tags: ['Inhalant']
        }
      ]
    },
    {
      id: 'carbon-dioxide',
      title: 'Carbon dioxide USP',
      formula: CO2,
      page: '102–103',
      blocks: [
        {
          type: 'compound',
          id: 'co2-card',
          name: 'Carbon dioxide',
          formula: CO2,
          official: 'USP 38 / NF 33',
          page: '102–103',
          synonyms: 'carbonic acid gas, carbonic anhydride',
          groups: [
            {
              id: 'co2-properties',
              label: 'Properties',
              items: [
                'Odorless, colorless gas. Its water solutions are acid to litmus.',
                'One liter at 0 °C and 760 mmHg weighs 1.977 g.',
                'One volume dissolves in about an equal volume of water.',
                'Usually supplied in gray metallic cylinders.',
                'Given at up to 7% in oxygen, stored in gray/green cylinders.',
                'Can exist as a gas, liquid or solid, depending on temperature and pressure.'
              ]
            },
            {
              id: 'co2-dry-ice',
              label: 'How dry ice forms',
              blocks: [
                {
                  type: 'flow',
                  id: 'dry-ice-flow',
                  title: 'From gas to dry ice and back',
                  page: '102–103',
                  steps: [
                    { title: 'Liquefy', text: 'At 20 °C, a pressure of about 59 atmospheres liquefies it.' },
                    { title: 'Expand', text: 'The gas or liquid is allowed to expand or evaporate suddenly.' },
                    { title: 'Freeze', text: 'It cools to about −79 °C and turns solid: “dry ice”, sold as a refrigerant.' },
                    { title: 'Back to gas', text: 'Dry ice changes directly into gas using only heat taken from its surroundings.' }
                  ]
                }
              ]
            },
            {
              id: 'co2-uses',
              label: 'Uses',
              items: [
                'Mixed with oxygen and air, a respiratory stimulant for people with impaired breathing organs, as in pneumonia and asphyxiation.',
                'Dry ice treats skin conditions by destroying tissue through freezing: acne, angiomas (tumors made of lymph and blood vessels), corns and calluses, eczema, moles, psoriasis and warts.',
                'The soft drink industry uses its solutions to make carbonated drinks.',
                'Most effervescent preparations contain sodium carbonate and an acid, usually citric acid, which release CO<sub>2</sub> when mixed with water.',
                'The USP allows it to displace air in easily oxidized parenteral and topical preparations, provided the proper precaution is on the label.'
              ]
            }
          ],
          tags: ['Respiratory stimulant']
        }
      ]
    },
    {
      id: 'helium',
      title: 'Helium USP',
      formula: 'He',
      page: 103,
      blocks: [
        {
          type: 'compound',
          id: 'helium-card',
          name: 'Helium',
          formula: 'He',
          official: 'USP 38 / NF 33',
          page: 103,
          noSynonyms: 'The book lists no synonyms.',
          groups: [
            {
              id: 'helium-properties',
              label: 'Properties',
              items: [
                'Colorless, odorless, tasteless and non-combustible. It has the advantage of not supporting combustion.',
                'Very slightly soluble in water.',
                'Usually supplied in brown cylinders, and in brown/green cylinders as a mixture with 20% or 40% oxygen.'
              ]
            },
            {
              id: 'helium-breathing',
              label: 'Use in difficult breathing',
              items: [
                'Helium has a relatively low density and so a high diffusibility.',
                'A mix of 80 parts helium with 20 parts oxygen is used in respiratory diseases to overcome difficulty in breathing.',
                'This mix has only one third the density of air.',
                'How easily a gas passes through a small opening depends on its density, so the 80:20 mix gets through narrowed airways more easily than air.'
              ]
            },
            {
              id: 'helium-diving',
              label: 'Use in diving',
              items: [
                'Helium is much less soluble in water and fat than nitrogen, so helium–oxygen mixtures are used in high-pressure underwater diving.',
                'This lowers the risk of the bends (bubbles forming in the blood) and shortens decompression time when the diver comes up.',
                'Downside: being lighter than air, it raises the pitch of the voice, giving unintelligible “Donald Duck” speech.'
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'nitrous-oxide',
      title: 'Nitrous oxide USP',
      formula: N2O,
      page: 104,
      blocks: [
        {
          type: 'compound',
          id: 'n2o-card',
          name: 'Nitrous oxide',
          formula: N2O,
          official: 'USP 38 / NF 33',
          page: 104,
          synonyms: 'laughing gas, nitrogen monoxide, dinitrogen monoxide',
          groups: [
            {
              id: 'n2o-properties',
              label: 'Properties',
              items: [
                'Colorless, coercible (condensable) gas with a slightly agreeable odor and a sweetish taste.',
                'Quite soluble in water at low temperatures, which gives the solution its odor and taste.',
                'Like oxygen, it keeps many substances burning and revives their burning, because it breaks down easily into its elements.',
                'Test to tell it from oxygen: with nitric acid, oxygen forms reddish-brown vapors of NO<sub>2</sub> and N<sub>2</sub>O<sub>3</sub>; nitrous oxide gives no reaction.',
                'Small inhaled doses cause a kind of drunkenness (inebriation), hence “laughing gas”.',
                'Larger doses, or a mix with 1 volume of oxygen, act as an anesthetic.'
              ]
            },
            {
              id: 'n2o-uses',
              label: 'Uses',
              items: ['Inhaled when brief (momentary) anesthesia is wanted, as by a dentist extracting teeth or opening abscesses.']
            }
          ],
          tags: ['Anesthetic']
        }
      ]
    },
    {
      id: 'nitrogen',
      title: 'Nitrogen USP',
      formula: N2,
      page: 104,
      blocks: [
        {
          type: 'compound',
          id: 'n2-card',
          name: 'Nitrogen',
          formula: N2,
          official: 'USP 38 / NF 33',
          page: 104,
          synonyms: 'azote',
          groups: [
            {
              id: 'n2-properties',
              label: 'Properties',
              items: [
                'Colorless, odorless, tasteless and non-flammable. Does not support combustion.',
                'Sold in black cylinders.'
              ]
            },
            {
              id: 'n2-uses',
              label: 'Uses',
              items: [
                'Official as a pharmaceutical aid to displace air, usually to lengthen the shelf life of an easily oxidized product.',
                'See also <a href="@ch02/antioxidants#nitrogen-thiosulfate-nitrite">2.5 Antioxidants</a> and <a href="@ch01/titanium-nitrogen-vanadium#nitrogen">1.7 Nitrogen</a>.',
                'The USP allows it to displace air in parenteral and topical preparations as long as the label says it is present.'
              ]
            }
          ],
          tags: ['Pharmaceutical aid']
        }
      ]
    }
  ],

  summary: [
    'Five official gases: O<sub>2</sub>, CO<sub>2</sub>, He, N<sub>2</sub>O, N<sub>2</sub>.',
    'Cylinders: O<sub>2</sub> green, CO<sub>2</sub> gray, He brown, N<sub>2</sub> black; a mix with O<sub>2</sub> adds green.',
    'O<sub>2</sub> relieves cyanosis and dyspnea; 1–2 days uninterrupted can cause lung edema. CO<sub>2</sub> (up to 7% in O<sub>2</sub>) stimulates breathing; dry ice freezes tissue.',
    'He:O<sub>2</sub> 80:20 for difficult breathing and diving. N<sub>2</sub>O for momentary dental anesthesia. N<sub>2</sub> displaces air in oxidizable products.'
  ],
  rapid: [
    ['Oxygen synonyms', 'dephlogisticated air, aire vital, fire air, aire puro', 102],
    ['Cylinder color: oxygen', 'green, or a green label', 102],
    ['Cylinder color: carbon dioxide', 'gray (metallic)', 102],
    ['CO<sub>2</sub> in O<sub>2</sub>', 'up to 7%, gray/green cylinders', 102],
    ['Cylinder color: helium', 'brown; brown/green with 20% or 40% O<sub>2</sub>', 103],
    ['Cylinder color: nitrogen', 'black', 104],
    ['He:O<sub>2</sub> mix for difficult breathing', '80:20, one third the density of air', 103],
    ['Azote', 'nitrogen', 104],
    ['Laughing gas', 'nitrous oxide', 104],
    ['Telling O<sub>2</sub> from N<sub>2</sub>O', 'nitric acid: O<sub>2</sub> gives reddish-brown vapors, N<sub>2</sub>O no reaction', 104],
    ['Solid CO<sub>2</sub> forms at', 'about −79 °C (dry ice)', 102],
    ['N<sub>2</sub>O use', 'momentary anesthesia, e.g. tooth extraction', 104]
  ],

  /* ---------------- Practice questions ---------------- */
  questions: [
    {
      id: 'ch08-inh-o2-vs-n2o-test',
      kind: 'recall',
      page: 104,
      text: `Oxygen and nitrous oxide both support combustion. Which test does the book use to tell them apart?`,
      options: [
        { t: 'With nitric acid, oxygen forms reddish-brown vapors and nitrous oxide gives no reaction.', ok: true, why: 'This is the book’s test: oxygen gives reddish-brown NO<sub>2</sub> and N<sub>2</sub>O<sub>3</sub> vapors, nitrous oxide does not react (p. 104).' },
        { t: 'Only oxygen keeps a flame burning.', why: 'Nitrous oxide also maintains and revives combustion, because it breaks down easily into its elements (p. 104).' },
        { t: 'With nitric acid, nitrous oxide forms reddish-brown vapors and oxygen gives no reaction.', why: 'This reverses the test. Oxygen is the one that forms the reddish-brown vapors (p. 104).' },
        { t: 'Nitrous oxide is a brown gas, while oxygen is colorless.', why: 'Both are colorless gases (pp. 102, 104).' }
      ]
    },
    {
      id: 'ch08-inh-n2-cylinder',
      kind: 'recall',
      page: 104,
      text: `What color are nitrogen (N<sub>2</sub>) cylinders?`,
      options: [
        { t: 'Black', ok: true, why: 'Nitrogen is sold in black cylinders (p. 104).' },
        { t: 'Brown', why: 'Brown is for helium (p. 103).' },
        { t: 'Green', why: 'Green, or a green label, is for oxygen (p. 102).' },
        { t: 'Gray', why: 'Gray metallic cylinders are for carbon dioxide (p. 102).' }
      ]
    },
    {
      id: 'ch08-inh-heliox-density',
      kind: 'recall',
      page: 103,
      text: `Why does the book recommend an 80% helium–20% oxygen mixture for patients with narrowed airways?`,
      options: [
        { t: 'It has one third the density of air, so it passes through restricted airways more easily.', ok: true, why: 'Ease of passing through a small opening depends on density. The 80:20 mix has one third the density of air (p. 103).' },
        { t: 'It supports combustion more energetically than air.', why: 'That describes oxygen (p. 102). Helium does not support combustion (p. 103).' },
        { t: 'Helium dissolves readily in water and fat.', why: 'Helium is very slightly soluble in water and much less soluble in water and fat than nitrogen (p. 103).' },
        { t: 'It triggers a reflex sudden deep breath.', why: 'That is the action of the ingredients of aromatic ammonia spirit, a respiratory stimulant (p. 104).' }
      ]
    },
    {
      id: 'ch08-inh-azote',
      kind: 'recall',
      page: 104,
      text: `“Azote” is a synonym for which gas?`,
      options: [
        { t: 'Nitrogen', ok: true, why: 'Azote is the book’s synonym for nitrogen (p. 104).' },
        { t: 'Oxygen', why: 'Oxygen’s synonyms are dephlogisticated air, aire vital, fire air and aire puro (p. 102).' },
        { t: 'Nitrous oxide', why: 'Nitrous oxide is laughing gas, nitrogen monoxide or dinitrogen monoxide (p. 104).' },
        { t: 'Carbon dioxide', why: 'Carbon dioxide is carbonic acid gas or carbonic anhydride (p. 102).' }
      ]
    },
    {
      id: 'ch08-inh-n2o-synonyms',
      kind: 'recall',
      page: 104,
      text: `Which pair are <b>both</b> synonyms of nitrous oxide?`,
      options: [
        { t: 'Laughing gas and dinitrogen monoxide', ok: true, why: 'Nitrous oxide is laughing gas, nitrogen monoxide or dinitrogen monoxide (p. 104).' },
        { t: 'Carbonic acid gas and carbonic anhydride', why: 'These are synonyms of carbon dioxide (p. 102).' },
        { t: 'Fire air and aire vital', why: 'These are synonyms of oxygen (p. 102).' },
        { t: 'Azote and nitrogen monoxide', why: 'Nitrogen monoxide is nitrous oxide, but azote is nitrogen (p. 104).' }
      ]
    },
    {
      id: 'ch08-inh-o2-limit',
      kind: 'recall',
      page: 102,
      text: `Why should pure oxygen be given only for a limited time?`,
      options: [
        { t: 'One or two days of uninterrupted inhalation can cause harm such as lung edema if the dose is not regulated.', ok: true, why: 'The book warns of harmful effects such as lung edema after 1–2 days of uninterrupted inhalation (p. 102).' },
        { t: 'It produces momentary anesthesia.', why: 'Momentary anesthesia is the use of nitrous oxide (p. 104).' },
        { t: 'It raises the pitch of the voice.', why: 'That is a downside of helium (p. 103).' },
        { t: 'Its water solutions are acid to litmus.', why: 'That is a property of carbon dioxide (p. 102).' }
      ]
    },
    {
      id: 'ch08-inh-co2-percent',
      kind: 'recall',
      page: 102,
      text: `Carbon dioxide is given mixed with oxygen at what concentration?`,
      options: [
        { t: 'Up to 7%', ok: true, why: 'CO<sub>2</sub> is given at up to 7% in oxygen, in gray/green cylinders (p. 102).' },
        { t: 'Up to 20%', why: '20% is one oxygen content of the helium–oxygen mixtures in brown/green cylinders (p. 103).' },
        { t: 'Up to 40%', why: '40% is the other oxygen content of the helium–oxygen mixtures (p. 103).' },
        { t: 'Up to 80%', why: '80 is helium’s share in the 80:20 helium–oxygen mix (p. 103).' }
      ]
    },
    {
      id: 'ch08-inh-dentist',
      kind: 'recall',
      page: 104,
      text: `Which gas does the book name for brief anesthesia during dental extractions?`,
      options: [
        { t: 'Nitrous oxide', ok: true, why: 'Nitrous oxide is inhaled for momentary anesthesia, as by a dentist extracting teeth or opening abscesses (p. 104).' },
        { t: 'Oxygen', why: 'Oxygen relieves cyanosis and dyspnea and is given in some poisonings (p. 102).' },
        { t: 'Helium', why: 'Helium is mixed 80:20 with oxygen for difficult breathing and used in diving (p. 103).' },
        { t: 'Carbon dioxide', why: 'Mixed with oxygen and air, carbon dioxide is a respiratory stimulant (p. 103).' }
      ]
    },
    {
      id: 'ch08-inh-diving',
      kind: 'recall',
      page: 103,
      text: `Why are helium–oxygen mixtures used in high-pressure underwater diving?`,
      options: [
        { t: 'Helium is much less soluble in water and fat than nitrogen, which lowers the risk of the bends and shortens decompression.', ok: true, why: 'This is the reason the book gives (p. 103).' },
        { t: 'Helium supports combustion.', why: 'Helium does not support combustion (p. 103).' },
        { t: 'Helium is heavier than air.', why: 'Helium is lighter than air (p. 103).' },
        { t: 'The higher voice pitch makes speech underwater clearer.', why: 'The book calls the high-pitched speech unintelligible, a downside (p. 103).' }
      ]
    },
    {
      id: 'ch08-inh-dry-ice',
      kind: 'recall',
      page: 103,
      text: `What makes dry ice useful as a refrigerant?`,
      options: [
        { t: 'It changes directly into a gas using only heat taken from its surroundings.', ok: true, why: 'The book names this as its advantage (p. 103).' },
        { t: 'It melts into a liquid that cools as it evaporates.', why: 'The book says dry ice turns directly into gas (p. 103).' },
        { t: 'It breaks down easily into its elements.', why: 'Breaking down easily into its elements describes nitrous oxide (p. 104).' },
        { t: 'It supports combustion more energetically than air.', why: 'That describes oxygen (p. 102).' }
      ]
    },
    ['ch08-ap-cyl', 'ap', 103, 'A gas cylinder is brown with green. It most likely holds:', ['Helium with 20% or 40% oxygen', 'Helium is brown; with oxygen it is brown and green (pp. 102-103).'], ['Oxygen alone', 'Oxygen is green, or has a green label (pp. 102-103).'], ['Up to 7% CO₂ in oxygen', 'That cylinder is gray and green (pp. 102-103).'], ['Nitrogen', 'Nitrogen is black (pp. 102-103).']],
    ['ch08-an-o2n2o', 'an', 104, 'Two unlabeled gases both keep things burning. How can oxygen be told from nitrous oxide?', ['With nitric acid: oxygen gives reddish-brown vapors, nitrous oxide gives no reaction', 'This is how the book tells them apart (p. 104).'], ['By whether they support burning', 'Both keep things burning (p. 104).'], ['By density: oxygen is one third the density of air', 'One third the density of air is the helium–oxygen mix (p. 103).'], ['By freezing: oxygen forms dry ice', 'Dry ice is solid CO₂ (pp. 102-103).']]
  ]
};
