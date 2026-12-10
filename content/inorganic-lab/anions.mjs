/*
 * Anion tests: every anion test and its result from the Exercise 6 to 9 post-lab reports, one row each.
 * Facts and pages come from the same reports as Chapter 1. The colour grouping is a study arrangement.
 * Rows marked noQuiz carry a result the report states two ways; they show on the page with a source note
 * but are kept out of the quizzes.
 *
 * Each row: grp, an (anion name), ion, test (reagent or step), result, prod (product, '' if none given),
 * col (colour key for grouping), page, note, noQuiz.
 */
export const GROUPS = [
  { name: 'Group I', sub: 'carbonate, chromate, sulfite, oxalate, sulfide', page: 'six:3' },
  { name: 'Group II', sub: 'sulfate, phosphate', page: 'seven:2' },
  { name: 'Group III', sub: 'iodide, thiocyanate, bromide, chloride: the silver group', page: 'eight:2' },
  { name: 'Group IV', sub: 'nitrate, nitrite, chlorate, acetate: the soluble group', page: 'nine:3-4' }
];

/* Colour keys, in display order. `sw` is the swatch drawn next to the label (null = no swatch). */
export const COLOURS = [
  { key: 'White precipitate', sw: '#f4f4f2' },
  { key: 'Yellow precipitate', sw: '#e8c62e' },
  { key: 'Cream or pale-yellow precipitate', sw: '#efe2a6' },
  { key: 'Black precipitate', sw: '#151515' },
  { key: 'Pink', sw: '#e88fb4' },
  { key: 'Yellow-orange or orange', sw: '#e8902e' },
  { key: 'Red', sw: '#a3121f' },
  { key: 'Brown', sw: '#7a4a22' },
  { key: 'Blue, blue-black or violet', sw: '#3a3fa8' },
  { key: 'Yellow-green or yellow solution', sw: '#c9d04a' },
  { key: 'Gas or odour', sw: null },
  { key: 'Other', sw: null }
];

const r = (grp, an, ion, test, result, prod, col, page, extra = {}) => ({ grp, an, ion, test, result, prod, col, page, ...extra });

const ROWS = [
  // Group I
  r('Group I', 'Carbonate', 'CO₃²⁻', '1 M BaCl₂', 'White precipitate', 'BaCO₃', 'White precipitate', 'six:8'),
  r('Group I', 'Carbonate', 'CO₃²⁻', '6 M HCl on the barium precipitate', 'Precipitate dissolves; CO₂ gas', 'CO₂', 'Gas or odour', 'six:8'),
  r('Group I', 'Carbonate', 'CO₃²⁻', 'Phenolphthalein TS', 'Pink solution', '', 'Pink', 'six:8'),
  r('Group I', 'Carbonate', 'CO₃²⁻', 'MgSO₄, in the cold', 'White precipitate at once, in the cold', 'MgCO₃', 'White precipitate', 'six:15'),
  r('Group I', 'Hydrogen carbonate', 'HCO₃⁻', 'MgSO₄', 'No precipitate in the cold; white precipitate only on boiling', 'MgCO₃', 'White precipitate', 'six:15'),
  r('Group I', 'Chromate', 'CrO₄²⁻', '6 M HNO₃', 'Yellow-orange solution', 'Cr₂O₇²⁻', 'Yellow-orange or orange', 'six:9'),
  r('Group I', 'Chromate', 'CrO₄²⁻', '6 M HNO₃, then 3% H₂O₂', 'Deep blue solution', 'Chromium(VI) peroxide, CrO(O₂)₂ or CrO₅', 'Blue, blue-black or violet', 'six:9, 13', {
    note: 'The results equation ends in Cr³⁺; the guide answer (page 13) names the blue as chromium(VI) peroxide.'
  }),
  r('Group I', 'Sulfite', 'SO₃²⁻', '1 M BaCl₂, then 6 M HCl', 'White precipitate dissolves; pungent SO₂ gas', 'SO₂', 'Gas or odour', 'six:10'),
  r('Group I', 'Sulfite', 'SO₃²⁻', '1 M BaCl₂ and 6 M HCl, then 3% H₂O₂', 'White precipitate that stays, even in strong acid', 'BaSO₄', 'White precipitate', 'six:10, 5'),
  r('Group I', 'Oxalate', 'C₂O₄²⁻', '1 M CaCl₂, then 6 M acetic acid', 'White precipitate', '', 'White precipitate', 'six:11', {
    note: 'The equation prints the product as (COO)₂, with no calcium.'
  }),
  r('Group I', 'Oxalate', 'C₂O₄²⁻', 'Washed precipitate, 3 M H₂SO₄, boiled, then 0.02 M KMnO₄', 'Purple colour disappears (reasons slide) or black precipitate (results slide)', '', 'Other', 'six:11, 5', {
    noQuiz: true,
    note: 'The results slide records a black precipitate; the reasons slide (page 5) says the positive sign is decolorization.'
  }),
  r('Group I', 'Sulfide', 'S²⁻', '3 M H₂SO₄', 'H₂S gas, rotten-egg odour', 'H₂S', 'Gas or odour', 'six:12'),
  r('Group I', 'Sulfide', 'S²⁻', '0.1 M AgNO₃', 'Black precipitate', 'Ag₂S', 'Black precipitate', 'six:12'),

  // Group I guide question: metal sulfides with H₂S
  r('Group I', 'Hydrogen sulfide with Mn²⁺', 'H₂S', 'Manganese, Mn²⁺', 'Flesh or light pink precipitate', 'MnS', 'Pink', 'six:14', { guide: true }),
  r('Group I', 'Hydrogen sulfide with Cd²⁺', 'H₂S', 'Cadmium, Cd²⁺', 'Yellow precipitate', 'CdS', 'Yellow precipitate', 'six:14', { guide: true }),
  r('Group I', 'Hydrogen sulfide with Zn²⁺', 'H₂S', 'Zinc, Zn²⁺', 'White precipitate', 'ZnS', 'White precipitate', 'six:14', { guide: true }),

  // Group II
  r('Group II', 'Sulfate', 'SO₄²⁻', '6 M HCl, then 1 M BaCl₂', 'White precipitate', 'BaSO₄', 'White precipitate', 'seven:6'),
  r('Group II', 'Sulfate', 'SO₄²⁻', 'Lead(II) acetate', 'White precipitate that dissolves in hot ammonium acetate', '', 'White precipitate', 'seven:8'),
  r('Group II', 'Phosphate', 'PO₄³⁻', '6 M HNO₃ and ammonium molybdate, warmed at or below 40 °C', 'Yellow precipitate', 'Ammonium phosphomolybdate, (NH₄)₃PMo₁₂O₄₀', 'Yellow precipitate', 'seven:7'),

  // Group III
  r('Group III', 'Iodide', 'I⁻', '6 M acetic acid, KNO₂ and starch', 'Blue-black colour', '', 'Blue, blue-black or violet', 'eight:4, 10'),
  r('Group III', 'Iodide', 'I⁻', '0.1 M AgNO₃', 'Yellow, curdy precipitate', 'AgI', 'Yellow precipitate', 'eight:4, 12'),
  r('Group III', 'Iodide', 'I⁻', 'Chlorine water, then chloroform', 'Violet or purple chloroform layer', 'I₂', 'Blue, blue-black or violet', 'eight:4'),
  r('Group III', 'Thiocyanate', 'SCN⁻', '0.1 M AgNO₃, then ammonia', 'White, curdy precipitate', 'AgSCN', 'White precipitate', 'eight:5'),
  r('Group III', 'Thiocyanate', 'SCN⁻', '1 M FeCl₃', 'Blood-red colour', '[FeSCN]²⁺', 'Red', 'eight:5'),
  r('Group III', 'Bromide', 'Br⁻', '0.1 M AgNO₃', 'Curdy, cream or pale-yellow precipitate', 'AgBr', 'Cream or pale-yellow precipitate', 'eight:6, 12'),
  r('Group III', 'Bromide', 'Br⁻', 'Chlorine water added slowly, then chloroform', 'Orange-red (page 6) or orange-brown (page 11) chloroform layer', 'Br₂', 'Yellow-orange or orange', 'eight:6, 11', {
    noQuiz: true,
    note: 'Page 6 says orange-red; page 11 says orange-brown.'
  }),
  r('Group III', 'Bromide', 'Br⁻', 'Chromic acid or sodium persulfate, heated, with fuchsin paper (Magenta test)', 'Blue-violet colour', 'Br₂ vapour', 'Blue, blue-black or violet', 'eight:6, 12'),
  r('Group III', 'Chloride', 'Cl⁻', '0.1 M AgNO₃', 'White, curdy precipitate', 'AgCl', 'White precipitate', 'eight:7, 12'),
  r('Group III', 'Chloride', 'Cl⁻', 'Silver precipitate, then 0.5 M sodium arsenite', 'Yellow precipitate (results slide) or AgCl turns black (reasons slide)', 'Ag₃AsO₃', 'Other', 'eight:7, 11', {
    noQuiz: true,
    note: 'The results slide gives yellow Ag₃AsO₃; the reasons slide (page 11) says the AgCl turns black.'
  }),

  // Group IV
  r('Group IV', 'Nitrate', 'NO₃⁻', '10 drops concentrated H₂SO₄', 'Reddish-brown vapour', 'NO₂', 'Brown', 'nine:10'),
  r('Group IV', 'Nitrate', 'NO₃⁻', 'Fresh saturated FeSO₄, then concentrated H₂SO₄ poured slowly down the side', 'Brown ring where the layers meet', '[Fe(NO)]²⁺', 'Brown', 'nine:10, 6'),
  r('Group IV', 'Nitrite', 'NO₂⁻', '6 M H₂SO₄', 'Brown NO₂ fumes expected (results); no reaction seen (conclusion)', 'NO₂', 'Other', 'nine:11, 17', {
    noQuiz: true,
    note: 'The results expect brown NO₂ fumes (page 11), the guide answer gives a pungent nitric acid vapour (page 14), and the conclusion says no reaction was seen (page 17).'
  }),
  r('Group IV', 'Chlorate', 'ClO₃⁻', '6 M HNO₃, then 6 M FeSO₄', 'Pale yellow-green solution', '', 'Yellow-green or yellow solution', 'nine:12'),
  r('Group IV', 'Chlorate', 'ClO₃⁻', '6 M HNO₃, then 6 M KCl (as printed)', 'Yellow solution', '', 'Yellow-green or yellow solution', 'nine:12', {
    noQuiz: true,
    note: 'The step names KCl but its equation uses iodide.'
  }),
  r('Group IV', 'Chlorate', 'ClO₃⁻', 'Aniline sulfate', 'Violet complex (perchlorate: no reaction)', '', 'Blue, blue-black or violet', 'nine:14'),
  r('Group IV', 'Acetate', 'CH₃COO⁻', '6 M H₂SO₄, then smell', 'Vinegar odour', 'Acetic acid, CH₃COOH', 'Gas or odour', 'nine:13'),
  r('Group IV', 'Acetate', 'CH₃COO⁻', 'Concentrated H₂SO₄ and 96% ethanol', 'Fruity odour', 'Ethyl acetate, CH₃COOC₂H₅', 'Gas or odour', 'nine:13, 8')
];


/*
 * Drawing for each row above, in the same order: [kind, colour, colour] with colour names from C in
 * lib/figures-lab.mjs. tube = [solution, precipitate]; layers = [top, bottom]; gas = [fume]; ring = brown ring.
 * null = nothing drawn (the report gives two results).
 */
const FIGS = [
  ['tube', null, 'white'], ['gas', null], ['tube', 'pink', null], ['tube', null, 'white'], ['tube', null, 'white'],
  ['tube', 'yellowOrange', null], ['tube', 'deepBlue', null],
  ['gas', null], ['tube', null, 'white'],
  ['tube', null, 'white'], null,
  ['gas', null], ['tube', null, 'black'],
  ['tube', null, 'lightPink'], ['tube', null, 'yellow'], ['tube', null, 'white'],
  ['tube', null, 'white'], ['tube', null, 'white'], ['tube', null, 'yellow'],
  ['tube', 'blueBlack', null], ['tube', null, 'yellow'], ['layers', null, 'violet'],
  ['tube', null, 'white'], ['tube', 'bloodRed', null],
  ['tube', null, 'paleYellow'], ['layers', null, 'orange'], ['tube', 'violet', null],
  ['tube', null, 'white'], null,
  ['gas', 'reddishBrown'], ['ring'],
  null,
  ['tube', 'yellowGreen', null], ['tube', 'yellow', null], ['tube', 'violet', null],
  ['gas', null], ['gas', null]
];
if (FIGS.length !== ROWS.length) throw new Error(`anions.mjs: ${FIGS.length} drawings for ${ROWS.length} rows`);
export default ROWS.map((x, i) => ({ ...x, fig: FIGS[i], card: x.guide ? 'Hydrogen sulfide with metal ions' : x.an, cardIon: x.guide ? 'H₂S' : x.ion }));

/* Memory aids. Each line restates report facts; the grouping and wording are study aids. */
export const HOOKS = [
  '<b>Silver ladder</b>: shades get darker down the halogens. AgCl <b>white</b>, AgBr <b>cream / pale yellow</b>, AgI <b>yellow</b>. Ag₂S is <b>black</b>.',
  '<b>Two whites with silver</b>: Cl⁻ and SCN⁻ both give a white curdy precipitate. SCN⁻ is the one that also turns <b>blood-red</b> with Fe³⁺.',
  '<b>Barium bags it white</b>: BaCO₃, BaSO₃ and BaSO₄ are all white. HCl dissolves the carbonate (CO₂) and sulfite (SO₂); only BaSO₄ stays.',
  '<b>Molybdate makes phosphate mold yellow</b>: ammonium phosphomolybdate.',
  '<b>Blues and violets</b>: chromate + H₂O₂ deep blue · iodide + starch blue-black · iodide in chloroform violet · bromide on fuchsin paper blue-violet · chlorate + aniline sulfate violet.',
  '<b>Brown = nitrogen</b>: nitrate gives reddish-brown NO₂ vapour and the <b>brown ring</b> [Fe(NO)]²⁺.',
  '<b>Smell them</b>: rotten egg = H₂S (sulfide) · pungent, burning sulfur = SO₂ (sulfite) · vinegar = acetate · fruity = acetate + ethanol (ethyl acetate).',
  '<b>H₂S sulfides “Pink-Yellow-White-Black” = Mn-Cd-Zn-Ag</b>: MnS pink, CdS yellow, ZnS white, Ag₂S black.'
];
