/* 1.1 Group I cations. Source: Exercise 1 post-lab report, pages 3–5 (background), 6–8 (reasons), 10–12 (results),
 * 13–14 (guide questions), 15 (conclusion). The mercury test was not performed (pages 12, 15). */
import { tube, C } from '../../../../lib/figures-lab.mjs';

export default {
  slug: 'group-1-cations',
  number: '1.1',
  title: 'Group I cations: Pb²⁺, Hg₂²⁺, Ag⁺',
  pages: [1, 1],
  intro: { html: 'Group I cations, the <b>insoluble chlorides</b>, are lead (Pb²⁺), mercury(I) (Hg₂²⁺) and silver (Ag⁺). They are identified by the insoluble precipitates they form when <b>hydrochloric acid</b> is added.', page: 'one:3' },
  quick: [
    {
      type: 'figureGrid',
      id: 'colours',
      title: 'What each test shows',
      page: 'one:10-12',
      cols: 3,
      items: [
        { svg: tube(null, C.white), label: 'Pb²⁺ + 6 M HCl', value: 'White precipitate, PbCl₂' },
        { svg: tube(null, C.yellow), label: 'Pb²⁺ + K₂CrO₄', value: 'Yellow precipitate, PbCrO₄' },
        { svg: tube(null, C.white), label: 'Ag⁺ + 6 M HCl', value: 'White precipitate, AgCl' },
        { svg: tube(null, null), label: 'AgCl + 6 M NH₃', value: 'Precipitate dissolves: [Ag(NH₃)₂]⁺' },
        { svg: tube(null, C.black), label: 'Hg₂Cl₂ + 6 M NH₃', value: 'Black precipitate: Hg + HgNH₂Cl' },
        { svg: tube(null, C.red), label: 'Hg₂²⁺ + K₂CrO₄, heated', value: 'Red precipitate, Hg₂CrO₄' }
      ],
      caption: 'Simplified tubes. The mercury tests were not performed; their results are the report’s expected results (page 12).'
    },
    {
      type: 'flow',
      id: 'silver',
      title: 'Confirming silver',
      page: 'one:11',
      steps: [
        { title: '6 M HCl', text: 'White precipitate of AgCl.' },
        { title: '6 M NH₃', text: 'The precipitate dissolves as [Ag(NH₃)₂]⁺.' },
        { title: '6 M HNO₃', text: 'The white AgCl precipitate reappears, confirming silver.' }
      ]
    },
    {
      type: 'table',
      id: 'reasons',
      title: 'Reasons for the important steps',
      page: 'one:6-8',
      columns: [{ label: 'Step' }, { label: 'Reason', recall: true }],
      rows: [
        ['6 M HCl to the sample', 'Precipitates Pb²⁺, Hg₂²⁺ and Ag⁺ as insoluble chlorides, separating them from cations that stay dissolved'],
        ['Hot water (for Pb²⁺)', 'PbCl₂ is soluble in hot water, unlike AgCl and Hg₂Cl₂'],
        ['6 M NH₃ (Ag⁺ and Hg₂²⁺)', 'AgCl dissolves as [Ag(NH₃)₂]⁺; Hg₂Cl₂ gives black Hg and Hg(NH₂)Cl'],
        ['0.5 M K₂CrO₄', 'Yellow PbCrO₄ confirms lead; red/brick-red Hg₂CrO₄ helps identify mercury'],
        ['Concentrated HNO₃', 'Redissolves precipitates and avoids ammonia or hydroxide complexes; re-precipitates AgCl from Ag(NH₃)₂⁺'],
        ['Fume hood', 'Some reagents give irritating fumes; the hood vents them away']
      ]
    },
    {
      type: 'table',
      id: 'mercury',
      title: 'Guide question: telling mercury(I) from mercury(II)',
      page: 'one:14',
      columns: [{ label: 'Ion' }, { label: 'With NaOH', recall: true }],
      rows: [
        ['Mercury(II), Hg²⁺', 'Yellow precipitate of HgO'],
        ['Mercury(I), Hg₂²⁺', 'Dark/black precipitate of Hg₂O']
      ]
    },
    {
      type: 'hook',
      items: ['What dissolves each chloride: <b>P</b>b in <b>P</b>iping-hot water, <b>A</b>g in <b>A</b>mmonia; Hg₂ turns black in ammonia.']
    },
    {
      type: 'booknote',
      html: 'The reasons slide heads the chromate step “for Pb²⁺ and Hg²⁺” and says “with Hg²⁺” forms Hg₂CrO₄. The product formula and the results slide (page 12) use mercury(I), Hg₂²⁺.',
      page: 'one:7'
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'The mercury test was <b>not performed</b> because mercury is toxic.', page: 'one:15' },
        { html: 'With lead, 6 M NH₃ in a 10-minute water bath still leaves a <b>white</b> precipitate (Pb(OH)₂): ammonia does not dissolve it.', page: 'one:10' }
      ]
    }
  ],
  full: [
    {
      id: 'background',
      title: 'Background',
      page: 1,
      groups: [
        ['The group', [['Pb²⁺, Hg₂²⁺ and Ag⁺; the insoluble chlorides; identified by insoluble precipitates on adding hydrochloric acid.', 'one:3'], ['Pb²⁺ forms white PbCl₂ and yellow PbCrO₄; Ag⁺ forms white AgCl that dissolves in ammonia; Hg₂²⁺ gives black precipitates with ammonia.', 'one:4'], ['Students learn to separate and confirm each ion, and the uses of heavy metals in medicine and industry.', 'one:5']]],
        ['Guide questions', [['Common characteristic: they form insoluble chlorides (precipitates) when hydrochloric acid is added. Other name: the “insoluble chlorides”.', 'one:13'], ['NaOH differentiates mercury(I) (black Hg₂O) from mercury(II) (yellow HgO).', 'one:14']]]
      ]
    },
    {
      id: 'results',
      title: 'Results and equations',
      page: 1,
      groups: [
        ['Lead', [['0.5 mL sample + 2 drops 6 M HCl: white PbCl₂. Then 5 drops 6 M NH₃ and 10 minutes in a water bath: white precipitate remains (Pb(OH)₂).', 'one:10'], ['Sample + 2 drops 0.5 M K₂CrO₄, then 6 M NaOH: yellow precipitate, PbCrO₄.', 'one:10']]],
        ['Silver', [['2 drops 6 M HCl: white AgCl. 5 drops 6 M NH₃: dissolves as [Ag(NH₃)₂]⁺. 2 drops 6 M HNO₃: white AgCl reappears.', 'one:11']]],
        ['Mercury (not performed)', [['Expected: HCl gives white Hg₂Cl₂; 5–10 drops 6 M NH₃ give a black precipitate (Hg + HgNH₂Cl); K₂CrO₄ heated 5 minutes in a water bath gives red Hg₂CrO₄.', 'one:12']]],
        ['Conclusion', [['Lead and silver gave the expected precipitates; mercury was not performed because of its toxicity. Recommendations: proper PPE, fresh reagents, repeat the experiment.', 'one:15']]]
      ]
    }
  ],
  summary: [
    'Group I = insoluble chlorides: Pb²⁺, Hg₂²⁺, Ag⁺, precipitated by 6 M HCl.',
    'PbCl₂ dissolves in hot water; AgCl dissolves in NH₃ as [Ag(NH₃)₂]⁺ and comes back with HNO₃; Hg₂Cl₂ turns black with NH₃.',
    'K₂CrO₄: yellow PbCrO₄, red Hg₂CrO₄. NaOH: yellow HgO (Hg²⁺) vs black Hg₂O (Hg₂²⁺).'
  ],
  rapid: [
    ['Other name of Group I cations', 'The insoluble chlorides', 'one:13'],
    ['Group I chloride that dissolves in hot water', 'PbCl₂', 'one:6'],
    ['Complex formed when AgCl dissolves in ammonia', '[Ag(NH₃)₂]⁺', 'one:7'],
    ['Colour of PbCrO₄', 'Yellow', 'one:10'],
    ['Reagent that tells mercury(I) from mercury(II)', 'NaOH: yellow HgO for Hg²⁺, black Hg₂O for Hg₂²⁺', 'one:14']
  ],
  questions: [
    ['lab1-g1-name', 'r', 'one:13', 'Group I cations are also called the:', ['Insoluble chlorides', 'Stated in the guide answer (Ex. 1 p. 13).'], ['Acid-insoluble sulfide group', 'That is Group II (Ex. 2 p. 12).'], ['Insoluble hydroxides', 'That is Group III (Ex. 3 p. 2).'], ['Silver group', 'The silver group is Group III anions (Ex. 8 p. 2).']],
    ['lab1-g1-ions', 'r', 'one:3', 'Which set lists the Group I cations?', ['Pb²⁺, Hg₂²⁺, Ag⁺', 'Stated in the background (Ex. 1 p. 3).'], ['Ba²⁺, Ca²⁺, Sr²⁺', 'Those are Group IV (Ex. 4 p. 3).'], ['Mg²⁺, K⁺, Na⁺', 'Those are Group V (Ex. 5 p. 2).'], ['Cu²⁺, Bi³⁺, Cd²⁺', 'Those are Group II (Ex. 2 p. 2).']],
    ['lab1-g1-hot', 'r', 'one:6', 'Heating the Group I precipitate in hot water helps confirm lead because:', ['PbCl₂ is soluble in hot water, unlike AgCl and Hg₂Cl₂', 'Stated in the reasons (Ex. 1 p. 6).'], ['AgCl is soluble in hot water', 'AgCl is not; PbCl₂ is (Ex. 1 p. 6).'], ['Hot water turns PbCl₂ yellow', 'Yellow PbCrO₄ comes from K₂CrO₄ (Ex. 1 p. 10).'], ['Hg₂Cl₂ dissolves in hot water', 'Hg₂Cl₂ is not; PbCl₂ is (Ex. 1 p. 6).']],
    ['lab1-g1-agnh3', 'r', 'one:7', 'AgCl dissolves in excess ammonia because it forms:', ['[Ag(NH₃)₂]⁺', 'Stated in the reasons (Ex. 1 p. 7).'], ['Ag₂O', 'The report names [Ag(NH₃)₂]⁺ (Ex. 1 p. 7).'], ['HgNH₂Cl', 'That forms from Hg₂Cl₂ (Ex. 1 p. 7).'], ['Pb(OH)₂', 'That forms from PbCl₂ with NH₃ (Ex. 1 p. 10).']],
    ['lab1-g1-hno3', 'r', 'one:11', 'After AgCl dissolves in NH₃, adding 6 M HNO₃:', ['Makes the white AgCl precipitate reappear', 'Stated in the silver results (Ex. 1 p. 11).'], ['Gives a black precipitate', 'Black is mercury with NH₃ (Ex. 1 p. 12).'], ['Gives a yellow precipitate', 'Yellow is PbCrO₄ (Ex. 1 p. 10).'], ['Gives no change', 'The white precipitate reappears (Ex. 1 p. 11).']],
    ['lab1-g1-pbcro4', 'r', 'one:10', 'Lead with 0.5 M K₂CrO₄ gives:', ['A yellow precipitate of PbCrO₄', 'Stated in the lead results (Ex. 1 p. 10).'], ['A red precipitate', 'Red is Hg₂CrO₄ (Ex. 1 p. 12).'], ['A black precipitate', 'Black is mercury with NH₃ (Ex. 1 p. 12).'], ['A white precipitate that dissolves in NH₃', 'That is AgCl (Ex. 1 p. 11).']],
    ['lab1-g1-hgnh3', 'r', 'one:7', 'Hg₂Cl₂ reacts with NH₃ to form a black precipitate of:', ['Metallic Hg and Hg(NH₂)Cl', 'Stated in the reasons (Ex. 1 p. 7).'], ['HgO', 'HgO is yellow, from Hg²⁺ with NaOH (Ex. 1 p. 14).'], ['[Ag(NH₃)₂]⁺', 'That is the soluble silver complex (Ex. 1 p. 7).'], ['PbCrO₄', 'PbCrO₄ is yellow (Ex. 1 p. 10).']],
    ['lab1-g1-naoh', 'r', 'one:14', 'Which reagent differentiates mercury(I) from mercury(II)?', ['Sodium hydroxide (NaOH)', 'Stated in the guide answer (Ex. 1 p. 14).'], ['Hydrochloric acid', 'HCl precipitates the whole group (Ex. 1 p. 6).'], ['Nitric acid', 'HNO₃ re-precipitates AgCl (Ex. 1 p. 8).'], ['Potassium chromate', 'K₂CrO₄ confirms lead (Ex. 1 p. 7).']],
    ['lab1-g1-hgo', 'r', 'one:14', 'Mercury(II) with NaOH gives:', ['A yellow precipitate of HgO', 'Stated in the guide answer (Ex. 1 p. 14).'], ['A black precipitate of Hg₂O', 'Black Hg₂O is mercury(I) (Ex. 1 p. 14).'], ['A white precipitate of HgCl₂', 'The answer gives yellow HgO (Ex. 1 p. 14).'], ['No precipitate', 'The answer gives yellow HgO (Ex. 1 p. 14).']]
  ]
};
