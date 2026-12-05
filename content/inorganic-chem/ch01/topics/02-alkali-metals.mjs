/* 1.2 Alkali metals and ammonium. Source: pp. 3–4. */
const S = (n) => `<sub>${n}</sub>`;
export default {
  slug: 'alkali-metals',
  number: '1.2',
  title: 'Alkali metals and ammonium',
  pages: [3, 4],
  intro: { html: 'Group IA metals have one valence electron, so they form +1 cations and usually salts. Sodium and potassium give many everyday pharmacy salts. Ammonium behaves enough like them to be treated here.', page: 3 },
  quick: [
    {
      type: 'elements',
      id: 'alkali-tiles',
      title: 'Group IA / Group 1: the alkali metals',
      page: 3,
      items: [
        [3, 'Li', 'Lithium', 'Toxic; carbonate and citrate for manic states'],
        [11, 'Na', 'Sodium', 'Main cation of extracellular fluid'],
        [19, 'K', 'Potassium', 'Major cation of intracellular fluid'],
        [37, 'Rb', 'Rubidium', 'No use given in this chapter'],
        [55, 'Cs', 'Cesium', 'No use given in this chapter'],
        [87, 'Fr', 'Francium', 'No use given in this chapter']
      ],
      caption: 'One valence electron, +1 cations, the most reactive metals. Never found free in nature.'
    },
    {
      type: 'table',
      id: 'salt-names',
      title: 'Sodium and potassium salts: common names and uses',
      columns: [{ label: 'Compound' }, { label: 'Common name', recall: true }, { label: 'Use', recall: true }, { label: 'Page', cls: 'pgc' }],
      rows: [
        [`NaCl`, 'Freezing salt, rock salt, table salt', 'Electrolyte replenisher', '3'],
        [`Na${S(2)}CO${S(3)} (anhydrous)`, 'Soda ash', 'Sodium carbonate uses (see Full Notes)', '3'],
        [`Na${S(2)}CO${S(3)}·10H${S(2)}O`, 'Soda crystals, sal soda, washing soda', 'Water softener', '3–4'],
        [`NaHCO${S(3)}`, 'Baking soda', 'Systemic antacid: metabolic acidosis, some drug intoxications', '4'],
        [`NaOH`, 'Caustic soda, lye', 'Soap manufacture', '4'],
        [`Na${S(2)}B${S(4)}O${S(7)}·10H${S(2)}O`, 'Borax', 'Water softener, antiseptic; astringent in Dobell’s solution', '4'],
        [`K${S(2)}CO${S(3)}`, 'Potash', 'Alkalizer and diuretic', '4'],
        [`KNO${S(3)}`, 'Saltpeter', 'Meat preservative', '4'],
        [`KHC${S(4)}H${S(4)}O${S(6)}`, 'Cream of tartar', 'In laxatives', '4']
      ]
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Lithium has <b>no physiological role</b> because it is toxic, yet its carbonate and citrate treat manic states. Their mechanism is unknown.', page: 3 },
        { html: 'Sodium makes tissues <b>retain water</b>. Use it with caution in heart and kidney conditions, where edema may set in.', page: 3 },
        { html: 'Cream of tartar (potassium bitartrate) is the book’s example of a <b>water-insoluble</b> potassium salt.', page: 4 },
        { html: 'Hydroxides are strongly basic <b>except lithium hydroxide</b>.', page: 3 }
      ]
    }
  ],
  full: [
    {
      id: 'alkali-group',
      title: 'Group IA / Group 1: alkali metals',
      page: 3,
      groups: [
        ['Members', ['Lithium (Li, 3), sodium (Na, 11), potassium (K, 19), rubidium (Rb, 37), cesium (Cs, 55), francium (Fr, 87).']],
        ['Shared properties', [
          'One valence electron, so they occur as cations with a +1 oxidation state and usually form salts.',
          'Good reducing agents and the most reactive of all metallic elements.',
          'The cations are chemically stable, but the free elements are not found in nature because they are very active.',
          'They form strongly basic hydroxides (except lithium hydroxide), hydrides with hydrogen and halides with halogens.'
        ]]
      ]
    },
    {
      id: 'lithium',
      title: 'Lithium',
      page: 3,
      groups: [
        ['Facts', [
          'Name from Latin <i>lithos</i>, “stone”.',
          'No physiological role, because it is toxic.',
          `Lithium carbonate USP 38 / NF 33 (Li${S(2)}CO${S(3)}) and lithium citrate USP 38 / NF 33 treat hypomanic and manic states of bipolar disorder. Their mechanisms are unknown.`
        ]]
      ]
    },
    {
      id: 'sodium',
      title: 'Sodium',
      page: [3, 4],
      groups: [
        ['Facts', [
          ['Name from Latin <i>natrium</i>, “natural”.', 3],
          ['Main cation of the extracellular fluids.', 3],
          ['Often the cation of choice when optimizing organic medicines, such as naproxen sodium and warfarin sodium.', 3],
          ['Promotes water retention in tissues, so use it with caution in cardiac and renal conditions, where edema may set in.', 3],
          ['Edema: abnormal infiltration and excess build-up of serous fluid in connective tissue or a serous cavity.', 3],
          ['Deliquescent: strongly absorbs moisture from the air and liquefies on exposure.', 3]
        ]],
        ['Compounds', [
          ['Sodium chloride (NaCl), also freezing salt, rock salt or table salt: electrolyte replenisher.', 3],
          [`Sodium carbonate comes in three forms: anhydrous Na${S(2)}CO${S(3)} (soda ash); Na${S(2)}CO${S(3)}·2H${S(2)}O (trona); Na${S(2)}CO${S(3)}·10H${S(2)}O (soda crystals, sal soda, washing soda).`, 3],
          ['Sodium carbonate uses: topically for dermatitis, mouthwash and vaginal douche; in veterinary use as an emergency emetic; antacid; carbonating agent.', 3],
          [`Sodium bicarbonate USP 38 / NF 33 (NaHCO${S(3)}), baking soda: systemic antacid for metabolic acidosis and certain drug intoxications.`, 4],
          [`Sodium carbonate decahydrate (Na${S(2)}CO${S(3)}·10H${S(2)}O), sal soda: water softener.`, 4],
          ['Sodium hydroxide (NaOH), caustic soda or lye: used to make soap.', 4],
          [`Sodium tetraborate (Na${S(2)}B${S(4)}O${S(7)}·10H${S(2)}O), borax: water softener and antiseptic; astringent for nose and throat in Dobell’s solution.`, 4]
        ]]
      ]
    },
    {
      id: 'potassium',
      title: 'Potassium',
      page: 4,
      groups: [
        ['Facts', [
          'Name from Latin <i>kalium</i>.',
          'Major cation of the intracellular fluid.',
          'Less deliquescent than the corresponding sodium salt.',
          'Acts as a diuretic, increasing urine output.'
        ]],
        ['Compounds', [
          `Potassium carbonate (K${S(2)}CO${S(3)}), potash: alkalizer and diuretic.`,
          `Potassium nitrate USP 38 / NF 33 (KNO${S(3)}), saltpeter: preservative for meats.`,
          'Potassium nitrite: vasodilator, used with caution because of adverse effects such as hypotension.',
          `Potassium bitartrate (KHC${S(4)}H${S(4)}O${S(6)}), cream of tartar: in laxatives to ease bowel movement. An example of a water-insoluble potassium salt.`
        ]]
      ]
    },
    {
      id: 'ammonium',
      title: 'Ammonia and ammonium',
      page: 4,
      groups: [
        ['Facts', [
          `Ammonia (NH${S(3)}) is a “hypothetical alkali metal” because it shows many properties of the alkali metal ions.`,
          `Ammonium (NH${S(4)}<sup>+</sup>) salts used in therapy: carbonate, chloride and bromide.`,
          'Bromide salts are central nervous system depressants. The chloride and carbonate are ingredients of expectorants (see <a href="@ch08/expectorants-emetics#ammonium-chloride">8.4 Ammonium chloride</a>).',
          'In water, ammonia is a mild alkalizer.',
          `Household ammonia contains 10% NH${S(3)} and is known as 16° (degrees Baumé, a concentration term).`,
          `Ammonium carbonate ((NH${S(4)})${S(2)}CO${S(3)}·H${S(2)}O) is a reflex stimulant and an expectorant that helps cough out phlegm (see <a href="@ch08/respiratory-stimulants#ammonium-carbonate">8.3 Ammonium carbonate</a>).`
        ]]
      ]
    }
  ],
  summary: [
    'Alkali metals: one valence electron, +1 cations, most reactive metals, never free in nature; hydroxides strongly basic except LiOH.',
    'Li: toxic, no physiological role; carbonate and citrate for manic states. Na: main extracellular cation; causes water retention. K: main intracellular cation; diuretic.',
    'Names: soda ash, sal soda/washing soda, baking soda, lye, borax, potash, saltpeter, cream of tartar.',
    'Ammonium: bromide = CNS depressant; chloride and carbonate = expectorants. Household ammonia 10% NH<sub>3</sub> (16° Baumé).'
  ],
  rapid: [
    ['Valence electrons of alkali metals', 'one; they form +1 cations', 3],
    ['Alkali metal hydroxide that is not strongly basic', 'lithium hydroxide', 3],
    ['Lithium salts treat', 'hypomanic and manic states of bipolar disorder', 3],
    ['Main cation of extracellular fluid', 'sodium', 3],
    ['Major cation of intracellular fluid', 'potassium', 4],
    ['Baking soda', 'sodium bicarbonate; systemic antacid', 4],
    ['Dobell’s solution contains', 'borax (sodium tetraborate)', 4],
    ['Saltpeter', 'potassium nitrate; meat preservative', 4],
    ['Cream of tartar', 'potassium bitartrate; laxative; water-insoluble', 4],
    ['“Hypothetical alkali metal”', 'ammonia', 4],
    ['Household ammonia', '10% NH<sub>3</sub>, 16° Baumé', 4],
    ['Ammonium salt that is a CNS depressant', 'bromide', 4]
  ],
  questions: [
    ['ch01-am-ecf', 'r', 3, 'Which is the main cation of the extracellular fluids?', ['Sodium', 'The book calls sodium the main extracellular cation (p. 3).'], ['Potassium', 'Potassium is the major intracellular cation (p. 4).'], ['Magnesium', 'Magnesium is the second most abundant intracellular cation (p. 7).'], ['Lithium', 'Lithium has no physiological role (p. 3).']],
    ['ch01-am-edema', 'u', 3, 'Why should sodium be used with caution in cardiac and renal conditions?', ['It promotes water retention in tissues, so edema may set in', 'This is the book’s reason (p. 3).'], ['It is toxic and has no physiological role', 'That describes lithium (p. 3).'], ['It acts as a diuretic and increases urine output', 'That describes potassium (p. 4).'], ['It lowers blood pressure', 'Hypotension is an adverse effect of potassium nitrite (p. 4).']],
    ['ch01-am-tartar', 'r', 4, 'Which compound is cream of tartar, the book’s example of a water-insoluble potassium salt?', ['Potassium bitartrate', 'Cream of tartar is potassium bitartrate, used in laxatives (p. 4).'], ['Potassium nitrate', 'Potassium nitrate is saltpeter (p. 4).'], ['Potassium carbonate', 'Potassium carbonate is potash (p. 4).'], ['Antimony potassium tartrate', 'That is tartar emetic (p. 14).']],
    ['ch01-am-lithium', 'a', 3, 'A patient with bipolar disorder is started on lithium carbonate. What does the book say it treats?', ['Hypomanic and manic states', 'Lithium carbonate and citrate treat these states; their mechanisms are unknown (p. 3).'], ['Metabolic acidosis', 'Sodium bicarbonate treats metabolic acidosis (p. 4).'], ['Hypotension', 'Hypotension is an adverse effect of potassium nitrite, not a use of lithium (p. 4).'], ['Edema', 'Edema can follow sodium use in cardiac and renal conditions (p. 3).']],
    ['ch01-am-household', 'r', 4, 'Household ammonia contains how much NH<sub>3</sub>?', ['10%, known as 16° Baumé', 'The book gives 10% NH<sub>3</sub>, known as 16° (p. 4).'], ['16%, known as 10° Baumé', 'The figures are reversed: 10% NH<sub>3</sub>, 16° Baumé (p. 4).'], ['30–34%', '30–34% is the ammonia yield of ammonium carbonate NF XV (p. 104).'], ['3%, known as ten volume', 'Ten volume, 3%, describes hydrogen peroxide (p. 16).']]
  ]
};
