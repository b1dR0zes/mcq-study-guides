/* 1.2 Group II cations. Source: Exercise 2 post-lab report, pages 2–3 (background), 4–5 (reasons), 7–11 (results),
 * 12–13 (guide questions), 14 (deviation, conclusion). */
import { tube, C } from '../../../../lib/figures-lab.mjs';

export default {
  slug: 'group-2-cations',
  number: '1.2',
  title: 'Group II cations: the sulfide group',
  pages: [2, 2],
  intro: { html: 'Group II cations, the <b>acid-insoluble sulfide group</b>, precipitate as insoluble sulfides with hydrogen sulfide (H₂S) in an acidic medium such as dilute HCl. In the lab, <b>12% thioacetamide</b> supplies the sulfide.', page: 'two:2' },
  quick: [
    {
      type: 'table',
      id: 'subgroups',
      title: 'The two sub-groups',
      page: 'two:2',
      columns: [{ label: 'Sub-group' }, { label: 'Ions', recall: true }, { label: 'Sulfide in ammonium polysulphide', recall: true }],
      rows: [
        ['Copper sub-group', 'Mercury(II), lead(II), bismuth(III), copper(II), cadmium(II)', 'Insoluble'],
        ['Arsenic sub-group', 'Arsenic(III), arsenic(V), antimony(III), antimony(V), tin(II), tin(IV)', 'Dissolves, forming thiosalts']
      ]
    },
    {
      type: 'figureGrid',
      id: 'sulfides',
      title: 'Sulfide colours with thioacetamide (heated 5 minutes)',
      page: 'two:7-11',
      cols: 5,
      items: [
        { svg: tube(null, C.black), label: 'Hg²⁺', value: 'Black HgS' },
        { svg: tube(null, C.darkBrown), label: 'Bi³⁺', value: 'Dark brown Bi₂S₃' },
        { svg: tube(null, C.black), label: 'Cu²⁺', value: 'Black CuS' },
        { svg: tube(null, C.yellow), label: 'Sn⁴⁺', value: 'Yellow SnS₂' },
        { svg: tube(null, C.orange), label: 'Sb³⁺', value: 'Orange Sb₂S₃' }
      ],
      caption: 'Simplified tubes. Cadmium was not tested; the background gives yellow CdS (page 3).'
    },
    {
      type: 'table',
      id: 'confirm',
      title: 'Confirmatory tests',
      page: 'two:7-11',
      columns: [{ label: 'Ion' }, { label: 'Reagent' }, { label: 'Result', recall: true }],
      rows: [
        ['Hg²⁺', '6 M NaOH, then excess', 'Yellow HgO; no change in excess'],
        ['Hg²⁺', '0.1 M KI down the side at 45°, no shaking; then excess KI', 'Red/orange HgI₂; dissolves in excess as colourless [HgI₄]²⁻'],
        ['Bi³⁺', 'Base (6 M), then excess', 'White Bi(OH)₃; remains in excess'],
        ['Bi³⁺', '0.1 M KI at 45°, then more KI', 'Black precipitate; then a yellow solution, [BiI₄]⁻'],
        ['Cu²⁺', '6 M NH₃, then excess', 'Pale blue Cu(OH)₂; then a deep blue solution, [Cu(NH₃)₄]²⁺'],
        ['Sn⁴⁺', '6 M NaOH, then excess', 'White precipitate; no change in excess'],
        ['Sb³⁺', 'Small pinch of iron shavings', 'Black precipitate of metallic Sb']
      ]
    },
    {
      type: 'figureGrid',
      id: 'copper',
      title: 'Copper with ammonia',
      page: 'two:9',
      cols: 2,
      items: [
        { svg: tube(null, C.paleBlue), label: '5 drops 6 M NH₃', value: 'Pale blue precipitate, Cu(OH)₂' },
        { svg: tube(C.deepBlue, null), label: '5 more drops (excess)', value: 'Deep blue solution, [Cu(NH₃)₄]²⁺' }
      ]
    },
    {
      type: 'hook',
      items: ['Sulfide colours: “<b>Bl</b>ack for <b>H</b>g and <b>C</b>u, <b>B</b>rown for <b>B</b>i, <b>S</b>unny yellow for <b>S</b>n, <b>O</b>range for antim<b>o</b>ny.”']
    },
    {
      type: 'booknote',
      html: 'The bismuth results say “6 M sodium hydroxide”, but the equations and the reasons slide (page 5) use 6 M NH₃.',
      page: 'two:8'
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Add KI <b>slowly along the side at 45°, without shaking</b>, so the red/orange HgI₂ develops clearly at the interface.', page: 'two:4' },
        { html: 'The tin result <b>did not match</b> the theoretical result (deviation).', page: 'two:14' },
        { html: 'Mercury and cadmium are toxic: PPE and a fume hood are needed.', page: 'two:3' }
      ]
    }
  ],
  full: [
    {
      id: 'background',
      title: 'Background',
      page: 2,
      groups: [
        ['The group', [['Acid-insoluble sulfide group; copper and arsenic sub-groups, divided by the solubility of the sulphides in ammonium polysulphide.', 'two:2'], ['The ions precipitate as insoluble sulfides with H₂S in an acidic medium (such as dilute HCl).', 'two:2']]],
        ['Each ion', [['Cu²⁺: black CuS, deep/dark blue complex with NH₃. Bi³⁺: dark/black Bi₂S₃, white Bi(OH)₃ with NH₃. Cd²⁺: yellow CdS. Hg²⁺: black HgS, red/orange HgI₂ with KI.', 'two:3'], ['Sn²⁺/Sn⁴⁺ form soluble complexes such as SnCl₆²⁻ in chloride and hydroxide complexes in base; antimony chloride dissolves in HCl; the sulfides can dissolve in hot HCl.', 'two:3']]]
      ]
    },
    {
      id: 'reasons-notes',
      title: 'Reasons for the important steps',
      page: 2,
      groups: [
        ['Precipitating', [['12% thioacetamide generates sulfide ions that precipitate Group II. Heating speeds the reaction and helps sulfide formation.', 'two:4'], ['6 M NaOH provides OH⁻ to form precipitates; excess NaOH tests the solubility of HgO.', 'two:4']]],
        ['Mercury and bismuth', [['Excess KI forms soluble [HgI₄]²⁻, dissolving HgI₂.', 'two:5'], ['NH₃ provides OH⁻, giving white Bi(OH)₃; excess NH₃ checks whether it dissolves. Distilled water lowers the iodide concentration so bismuth iodide can precipitate again.', 'two:5']]],
        ['Antimony and safety', [['Metal shavings provide a reducing environment that reduces Sb³⁺ to metallic antimony. The fume hood prevents exposure to toxic substances.', 'two:5']]]
      ]
    },
    {
      id: 'results',
      title: 'Results',
      page: 2,
      groups: [
        ['Mercury', [['Thioacetamide: black HgS. NaOH: yellow HgO, unchanged in excess. KI: red/orange HgI₂; excess KI: colourless [HgI₄]²⁻.', 'two:7']]],
        ['Bismuth and copper', [['Bi: dark brown Bi₂S₃; white Bi(OH)₃ that remains; KI gives black, then a yellow solution.', 'two:8'], ['Cu: black CuS; NH₃ gives pale blue Cu(OH)₂, then deep blue [Cu(NH₃)₄]²⁺.', 'two:9']]],
        ['Tin and antimony', [['Sn⁴⁺: yellow SnS₂; NaOH white Sn(OH)₄, no change in excess.', 'two:10'], ['Sb³⁺: orange Sb₂S₃; iron shavings give black Sb.', 'two:11']]],
        ['Deviation and conclusion', [['Tin did not match: reagent concentration, possible contamination, procedural errors. PPE, preparation and knowing each chemical’s function keep the lab safe.', 'two:14']]]
      ]
    },
    {
      id: 'guide',
      title: 'Guide questions',
      page: 2,
      groups: [
        ['Answers', [['Other name: acid-insoluble sulfide group. Common characteristic: insoluble sulfide precipitates with H₂S. H₂S safety: avoid inhaling the gas and direct contact.', 'two:12'], ['Thioacetamide hydrolysis: CH₃CSNH₂ + H₂O → CH₃CONH₂ + H₂S. In excess ammonia, some Group II precipitates stay insoluble while others dissolve.', 'two:12'], ['Pentavalent antimony reacts with rhodamine. Nessler’s reagent (alkaline potassium tetraiodomercurate(II)) detects NH₃ or NH₄⁺. Aqua regia dissolves black HgS.', 'two:13']]]
      ]
    }
  ],
  summary: [
    'Group II = acid-insoluble sulfide group; thioacetamide (12%) supplies H₂S in acid.',
    'Copper sub-group sulfides are insoluble in ammonium polysulphide; arsenic sub-group sulfides dissolve as thiosalts.',
    'Sulfides: HgS and CuS black, Bi₂S₃ dark brown, SnS₂ yellow, Sb₂S₃ orange, CdS yellow.',
    'Cu²⁺ + NH₃: pale blue Cu(OH)₂, then deep blue [Cu(NH₃)₄]²⁺. Hg²⁺ + KI: red HgI₂, dissolving in excess as [HgI₄]²⁻.'
  ],
  rapid: [
    ['Other name of Group II cations', 'The acid-insoluble sulfide group', 'two:12'],
    ['Basis of the copper/arsenic sub-group division', 'Solubility of the sulphides in ammonium polysulphide', 'two:2'],
    ['Thioacetamide hydrolysis', 'CH₃CSNH₂ + H₂O → CH₃CONH₂ + H₂S', 'two:12'],
    ['Reagent that dissolves black HgS', 'Aqua regia', 'two:13'],
    ['Form of antimony that reacts with rhodamine', 'Pentavalent antimony', 'two:13']
  ],
  questions: [
    ['lab1-g2-name', 'r', 'two:12', 'Group II cations are also called the:', ['Acid-insoluble sulfide group', 'Stated in the guide answer (Ex. 2 p. 12).'], ['Insoluble chlorides', 'That is Group I (Ex. 1 p. 13).'], ['Soluble group', 'That is Group IV anions (Ex. 9 p. 3).'], ['Insoluble hydroxides', 'That is Group III (Ex. 3 p. 2).']],
    ['lab1-g2-basis', 'r', 'two:2', 'The copper and arsenic sub-groups are divided by the solubility of their sulphides in:', ['Ammonium polysulphide', 'Stated in the background (Ex. 2 p. 2).'], ['Dilute HCl', 'HCl is the acidic medium for precipitation (Ex. 2 p. 2).'], ['Excess ammonia', 'The background names ammonium polysulphide (Ex. 2 p. 2).'], ['Hot water', 'Hot water dissolves PbCl₂ in Group I (Ex. 1 p. 6).']],
    ['lab1-g2-cusub', 'r', 'two:2', 'Which ion belongs to the copper sub-group?', ['Bismuth(III)', 'Listed in the copper sub-group (Ex. 2 p. 2).'], ['Tin(IV)', 'Tin is in the arsenic sub-group (Ex. 2 p. 2).'], ['Antimony(III)', 'Antimony is in the arsenic sub-group (Ex. 2 p. 2).'], ['Arsenic(V)', 'Arsenic is in the arsenic sub-group (Ex. 2 p. 2).']],
    ['lab1-g2-thio', 'r', 'two:12', 'Thioacetamide produces hydrogen sulfide by:', ['Hydrolysis: CH₃CSNH₂ + H₂O → CH₃CONH₂ + H₂S', 'Stated in the guide answer (Ex. 2 p. 12).'], ['Oxidation by nitric acid', 'The answer gives hydrolysis (Ex. 2 p. 12).'], ['Reaction with ammonia', 'The answer gives hydrolysis (Ex. 2 p. 12).'], ['Heating alone, with no water', 'The answer gives hydrolysis with water (Ex. 2 p. 12).']],
    ['lab1-g2-sb2s3', 'r', 'two:11', 'Antimony(III) with thioacetamide gives a precipitate that is:', ['Orange (Sb₂S₃)', 'Stated in the antimony results (Ex. 2 p. 11).'], ['Black (HgS)', 'Black HgS is mercury (Ex. 2 p. 7).'], ['Yellow (SnS₂)', 'Yellow SnS₂ is tin (Ex. 2 p. 10).'], ['Dark brown (Bi₂S₃)', 'Dark brown is bismuth (Ex. 2 p. 8).']],
    ['lab1-g2-cu', 'r', 'two:9', 'Copper(II) with excess 6 M NH₃ gives:', ['A deep blue solution of [Cu(NH₃)₄]²⁺', 'Stated in the copper results (Ex. 2 p. 9).'], ['A yellow precipitate', 'Copper gives pale blue, then deep blue (Ex. 2 p. 9).'], ['A white precipitate that remains', 'That is bismuth (Ex. 2 p. 8).'], ['A red precipitate', 'Red/orange HgI₂ is mercury with KI (Ex. 2 p. 7).']],
    ['lab1-g2-ki', 'r', 'two:4', 'KI is added to the mercury sample slowly along the side at 45° without shaking so that:', ['The red/orange HgI₂ colour develops clearly at the interface', 'Stated in the reasons (Ex. 2 p. 4).'], ['The precipitate dissolves at once', 'Excess KI dissolves it (Ex. 2 p. 4).'], ['H₂S is released', 'Thioacetamide supplies H₂S (Ex. 2 p. 12).'], ['The solution turns deep blue', 'Deep blue is copper with NH₃ (Ex. 2 p. 9).']],
    ['lab1-g2-sbfe', 'r', 'two:5', 'Iron shavings confirm antimony because the metal:', ['Reduces Sb³⁺ to metallic antimony', 'Stated in the reasons (Ex. 2 p. 5).'], ['Oxidizes Sb³⁺ to Sb⁵⁺', 'The metal provides a reducing environment (Ex. 2 p. 5).'], ['Forms a blue complex', 'The result is a black precipitate (Ex. 2 p. 11).'], ['Releases H₂S', 'Thioacetamide releases H₂S (Ex. 2 p. 12).']],
    ['lab1-g2-nessler', 'r', 'two:13', 'Nessler’s reagent is commonly used to detect:', ['Ammonia or ammonium ions', 'Stated in the guide answer (Ex. 2 p. 13).'], ['Sulfide ions', 'The answer names NH₃ or NH₄⁺ (Ex. 2 p. 13).'], ['Pentavalent antimony', 'Rhodamine reacts with pentavalent antimony (Ex. 2 p. 13).'], ['Copper(II)', 'The answer names NH₃ or NH₄⁺ (Ex. 2 p. 13).']],
    ['lab1-g2-hgs', 'r', 'two:13', 'Which reagent dissolves the black precipitate of HgS?', ['Aqua regia', 'Stated in the guide answer (Ex. 2 p. 13).'], ['Excess KI', 'Excess KI dissolves HgI₂, not HgS (Ex. 2 p. 7).'], ['Excess NaOH', 'Excess NaOH leaves HgO unchanged (Ex. 2 p. 7).'], ['Distilled water', 'The answer gives aqua regia (Ex. 2 p. 13).']]
  ]
};
