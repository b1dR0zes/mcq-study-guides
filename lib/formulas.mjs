/*
 * Formula names. At build time every known chemical formula in the chemistry subjects gets its name beside it,
 * once per unit (a question, a table row, a note line): "CO₃²⁻ (carbonate)".
 *
 * Content files are not changed; this runs on the loaded site after validation.
 * Names follow the sources' own wording where they give one; otherwise the standard name.
 *
 * Not annotated:
 *   - equations (a clause with →, ⇌ or =), where names would bury the reaction;
 *   - a formula already inside parentheses, which nearly always follows its own name ("Calcium chloride (CaCl₂)");
 *   - a formula whose name or synonym already appears in the same unit;
 *   - question stems and options that would give the answer away (see annotateQuestion);
 *   - titles, diagram labels, SVG and other attribute-like fields.
 */
import { strip } from './util.mjs';

export const FX_SUBJECTS = new Set(['inorganic-chem', 'inorganic-lab']);

/* [formula, name shown, ...other names that count as "already named"] */
const LIST = [
  // Acids
  ['HCl', 'hydrochloric acid'],
  ['H₂SO₄', 'sulfuric acid'],
  ['HNO₃', 'nitric acid'],
  ['HNO₂', 'nitrous acid'],
  ['H₂CO₃', 'carbonic acid'],
  ['H₃PO₄', 'phosphoric acid'],
  ['H₃BO₃', 'boric acid'],
  ['HOCl', 'hypochlorous acid'],
  ['HCN', 'hydrocyanic acid'],
  ['HPH₂O₂', 'hypophosphorous acid'],
  ['CH₃COOH', 'acetic acid'],
  ['HC₂H₃O₂', 'acetic acid'],
  ['C₆H₈O₇', 'citric acid'],
  // Bases and hydroxides
  ['NaOH', 'sodium hydroxide', 'caustic soda'],
  ['KOH', 'potassium hydroxide', 'caustic potash'],
  ['LiOH', 'lithium hydroxide'],
  ['NH₃', 'ammonia'],
  ['NH₄OH', 'ammonium hydroxide', 'ammonia solution'],
  ['Mg(OH)₂', 'magnesium hydroxide', 'milk of magnesia'],
  ['Al(OH)₃', 'aluminum hydroxide'],
  ['Ca(OH)₂', 'calcium hydroxide', 'slaked lime'],
  // Gases and elements
  ['CO₂', 'carbon dioxide'],
  ['CO', 'carbon monoxide'],
  ['O₂', 'oxygen'],
  ['O₃', 'ozone'],
  ['N₂', 'nitrogen'],
  ['N₂O', 'nitrous oxide', 'laughing gas'],
  ['NO', 'nitric oxide'],
  ['NO₂', 'nitrogen dioxide'],
  ['N₂O₃', 'dinitrogen trioxide'],
  ['SO₂', 'sulfur dioxide'],
  ['SO₃', 'sulfur trioxide'],
  ['H₂S', 'hydrogen sulfide'],
  ['Cl₂', 'chlorine'],
  ['Br₂', 'bromine'],
  ['I₂', 'iodine'],
  ['H₂O', 'water'],
  ['H₂O₂', 'hydrogen peroxide'],
  ['CH₃OH', 'methanol', 'methyl alcohol'],
  ['NH₂Cl', 'monochloramine'],
  ['NHCl₂', 'dichloramine'],
  ['NCl₃', 'nitrogen trichloride'],
  // Anions
  ['CO₃²⁻', 'carbonate'],
  ['HCO₃⁻', 'bicarbonate', 'hydrogen carbonate'],
  ['HCO₃', 'bicarbonate', 'hydrogen carbonate'],
  ['CrO₄²⁻', 'chromate'],
  ['Cr₂O₇²⁻', 'dichromate'],
  ['SO₃²⁻', 'sulfite'],
  ['SO₄²⁻', 'sulfate'],
  ['S²⁻', 'sulfide'],
  ['C₂O₄²⁻', 'oxalate'],
  ['PO₄³⁻', 'phosphate'],
  ['Cl⁻', 'chloride'],
  ['Br⁻', 'bromide'],
  ['I⁻', 'iodide'],
  ['F⁻', 'fluoride'],
  ['SCN⁻', 'thiocyanate'],
  ['NO₃⁻', 'nitrate'],
  ['NO₂⁻', 'nitrite'],
  ['ClO₃⁻', 'chlorate'],
  ['OCl⁻', 'hypochlorite'],
  ['CH₃COO⁻', 'acetate'],
  ['OH⁻', 'hydroxide'],
  ['CN⁻', 'cyanide'],
  ['Se²⁻', 'selenide'],
  ['AsO₃³⁻', 'arsenite'],
  ['HC₄H₄O₆⁻', 'bitartrate', 'hydrogen tartrate'],
  // Cations
  ['H⁺', 'hydrogen ion'],
  ['H₃O⁺', 'hydronium ion'],
  ['Li⁺', 'lithium ion'],
  ['Na⁺', 'sodium ion'],
  ['K⁺', 'potassium ion'],
  ['NH₄⁺', 'ammonium ion'],
  ['Ag⁺', 'silver ion'],
  ['Au⁺', 'gold(I) ion'],
  ['Cu⁺', 'cuprous ion', 'copper(i)'],
  ['Cu²⁺', 'cupric ion', 'copper(ii)'],
  ['Mg²⁺', 'magnesium ion'],
  ['Ca²⁺', 'calcium ion'],
  ['Sr²⁺', 'strontium ion'],
  ['Ba²⁺', 'barium ion'],
  ['Zn²⁺', 'zinc ion'],
  ['Cd²⁺', 'cadmium ion'],
  ['Hg²⁺', 'mercuric ion', 'mercury(ii)'],
  ['Hg₂²⁺', 'mercurous ion', 'mercury(i)'],
  ['Mn²⁺', 'manganese(II) ion', 'manganous'],
  ['Fe²⁺', 'ferrous ion', 'iron(ii)'],
  ['Fe³⁺', 'ferric ion', 'iron(iii)'],
  ['Ni²⁺', 'nickel(II) ion'],
  ['Ni⁴⁺', 'nickel(IV) ion'],
  ['Cr²⁺', 'chromium(II) ion', 'chromous'],
  ['Cr³⁺', 'chromium(III) ion', 'chromic'],
  ['Mo⁴⁺', 'molybdenum(IV) ion'],
  ['Mo⁶⁺', 'molybdenum(VI) ion'],
  ['Al³⁺', 'aluminum ion'],
  ['Pb²⁺', 'lead(II) ion', 'plumbous'],
  ['Pb⁴⁺', 'lead(IV) ion', 'plumbic'],
  ['Sb³⁺', 'antimony(III) ion'],
  ['Sb⁵⁺', 'antimony(V) ion'],
  ['Fe(SCN)²⁺', 'iron(III) thiocyanate complex', 'thiocyanate'],
  ['[FeSCN]²⁺', 'iron(III) thiocyanate complex', 'thiocyanate'],
  // Salts: sodium
  ['NaCl', 'sodium chloride', 'table salt'],
  ['NaF', 'sodium fluoride'],
  ['NaBr', 'sodium bromide'],
  ['NaI', 'sodium iodide'],
  ['NaHCO₃', 'sodium bicarbonate', 'baking soda', 'sodium hydrogen carbonate'],
  ['Na₂CO₃', 'sodium carbonate', 'washing soda', 'soda ash'],
  ['Na₂CO₃·H₂O', 'sodium carbonate monohydrate', 'sodium carbonate'],
  ['Na₂CO₃·10H₂O', 'sodium carbonate decahydrate', 'sodium carbonate', 'washing soda'],
  ['Na₂SO₄', 'sodium sulfate'],
  ['NaNO₂', 'sodium nitrite'],
  ['NaNO₃', 'sodium nitrate'],
  ['NaClO₃', 'sodium chlorate'],
  ['NaOCl', 'sodium hypochlorite'],
  ['NaClO', 'sodium hypochlorite'],
  ['Na₂S₂O₃', 'sodium thiosulfate'],
  ['Na₂S₂O₃·5H₂O', 'sodium thiosulfate pentahydrate', 'sodium thiosulfate'],
  ['Na₂S₂O₄', 'sodium hyposulfite'],
  ['NaHSO₃', 'sodium bisulfite'],
  ['Na₂S₂O₅', 'sodium metabisulfite'],
  ['Na₂HPO₄', 'sodium phosphate', 'dibasic sodium phosphate'],
  ['NaH₂PO₄', 'sodium biphosphate', 'monobasic sodium phosphate'],
  ['Na₂PO₃F', 'sodium monofluorophosphate'],
  ['Na₂B₄O₇', 'sodium borate', 'borax'],
  ['Na₂B₄O₇·10H₂O', 'sodium borate decahydrate', 'borax', 'sodium borate'],
  ['Na₂O', 'sodium oxide'],
  ['CH₃COONa', 'sodium acetate'],
  ['CH₃COONa·3H₂O', 'sodium acetate trihydrate', 'sodium acetate'],
  ['C₃H₅NaO₃', 'sodium lactate'],
  ['Na₃C₆H₅O₇', 'sodium citrate', 'trisodium citrate'],
  ['Na₃(C₆H₅O₇)', 'sodium citrate'],
  // Potassium
  ['KCl', 'potassium chloride'],
  ['KBr', 'potassium bromide'],
  ['KI', 'potassium iodide'],
  ['KNO₂', 'potassium nitrite'],
  ['KNO₃', 'potassium nitrate', 'saltpeter'],
  ['KClO₃', 'potassium chlorate'],
  ['KMnO₄', 'potassium permanganate'],
  ['K₂CO₃', 'potassium carbonate'],
  ['KHCO₃', 'potassium bicarbonate'],
  ['K₂SO₄', 'potassium sulfate'],
  ['K₂Cr₂O₇', 'potassium dichromate'],
  ['CH₃COOK', 'potassium acetate'],
  ['KHC₄H₄O₆', 'potassium bitartrate', 'cream of tartar'],
  ['KNaC₄H₄O₆', 'potassium sodium tartrate', 'rochelle salt'],
  ['K₃(C₆H₅O₇)', 'potassium citrate'],
  ['K₂Sb₂(C₄H₂O₆)₂', 'antimony potassium tartrate'],
  ['KAl(SO₄)₂', 'potassium alum', 'alum'],
  // Ammonium
  ['NH₄Cl', 'ammonium chloride'],
  ['NH₄Br', 'ammonium bromide'],
  ['NH₄NO₃', 'ammonium nitrate'],
  ['NH₄HCO₃', 'ammonium bicarbonate'],
  ['NH₂CO₂NH₄', 'ammonium carbamate'],
  ['(NH₄)₂CO₃', 'ammonium carbonate'],
  ['(NH₄)₂CO₃·H₂O', 'ammonium carbonate'],
  ['(NH₄)₂MoO₄', 'ammonium molybdate'],
  ['(NH₄)₃PMo₁₂O₄₀', 'ammonium phosphomolybdate'],
  ['(NH₄)₂Al(SO₄)₂', 'ammonium alum', 'alum'],
  // Lithium, magnesium, calcium, strontium, barium
  ['Li₂CO₃', 'lithium carbonate'],
  ['MgSO₄', 'magnesium sulfate', 'epsom salt'],
  ['MgSO₄·7H₂O', 'magnesium sulfate heptahydrate', 'epsom salt', 'magnesium sulfate'],
  ['MgCO₃', 'magnesium carbonate'],
  ['MgCl₂', 'magnesium chloride'],
  ['MgO', 'magnesium oxide', 'magnesia'],
  ['C₆H₆MgO₇', 'magnesium citrate', 'citrate of magnesia'],
  ['Mg₃(OH)₂Si₄O₁₀', 'magnesium silicate', 'talc'],
  ['CaCl₂', 'calcium chloride'],
  ['CaCO₃', 'calcium carbonate', 'chalk'],
  ['CaO', 'calcium oxide', 'lime', 'quicklime'],
  ['Ca₃(C₆H₅O₇)₂', 'calcium citrate'],
  ['Ca₃(PO₄)₂', 'calcium phosphate'],
  ['Ca₅(OH)(PO₄)₃', 'calcium phosphate', 'hydroxyapatite'],
  ['SrCl₂', 'strontium chloride'],
  ['SrBr₂', 'strontium bromide'],
  ['BaSO₄', 'barium sulfate'],
  ['BaSO₃', 'barium sulfite'],
  ['BaCO₃', 'barium carbonate'],
  ['BaCl₂', 'barium chloride'],
  // Silver
  ['AgNO₃', 'silver nitrate', 'lunar caustic'],
  ['AgCl', 'silver chloride'],
  ['AgBr', 'silver bromide'],
  ['AgI', 'silver iodide'],
  ['AgSCN', 'silver thiocyanate'],
  ['Ag₂S', 'silver sulfide'],
  ['Ag₂O', 'silver oxide'],
  ['Ag₃AsO₃', 'silver arsenite'],
  // Zinc, cadmium, mercury
  ['ZnO', 'zinc oxide'],
  ['ZnS', 'zinc sulfide'],
  ['ZnCl₂', 'zinc chloride'],
  ['ZnSO₄', 'zinc sulfate'],
  ['Zn(C₁₈H₃₅O₂)₂', 'zinc stearate'],
  ['ZnO·Fe₂O₃', 'calamine'],
  ['CdS', 'cadmium sulfide'],
  ['CdSO₄', 'cadmium sulfate'],
  ['HgO', 'mercuric oxide'],
  ['HgCl₂', 'mercuric chloride'],
  ['Hg₂Cl₂', 'mercurous chloride', 'calomel'],
  ['HgNH₂Cl', 'ammoniated mercury'],
  // Iron, copper, cobalt, nickel, manganese, chromium
  ['FeSO₄', 'ferrous sulfate'],
  ['FeCl₃', 'ferric chloride'],
  ['Fe₂O₃', 'ferric oxide'],
  ['CuSO₄', 'cupric sulfate', 'copper(ii) sulfate'],
  ['CuSO₄·5H₂O', 'cupric sulfate pentahydrate', 'cupric sulfate', 'blue vitriol'],
  ['CoCl₂', 'cobaltous chloride'],
  ['NiBr₂', 'nickel bromide'],
  ['NiCO₃', 'nickel carbonate'],
  ['NiSO₄', 'nickel sulfate'],
  ['MnS', 'manganese sulfide'],
  ['MnSO₄', 'manganese sulfate'],
  ['MnCl₂', 'manganese chloride'],
  ['CrO₅', 'chromium(VI) peroxide', 'chromium peroxide'],
  ['CrO(O₂)₂', 'chromium(VI) peroxide', 'chromium peroxide'],
  ['[Fe(NO)]²⁺', 'nitrosyl iron complex', 'nitrosyl'],
  ['Cr₂(SO₄)₃', 'chromium(III) sulfate'],
  // Aluminum, silicon, boron, tin, lead, bismuth, titanium, others
  ['Al₂O₃', 'aluminum oxide'],
  ['AlPO₄', 'aluminum phosphate'],
  ['Al₂(SO₄)₃', 'aluminum sulfate'],
  ['C₄H₇AlO₅', 'aluminum subacetate'],
  ['Al₂Si₂O₅(OH)₄', 'kaolin'],
  ['SiO₂', 'silicon dioxide', 'silica'],
  ['B₂O₃', 'boron oxide'],
  ['SnF₂', 'stannous fluoride'],
  ['SnO₂', 'tin dioxide'],
  ['PbO', 'lead oxide'],
  ['PbCl₂', 'lead chloride'],
  ['Pb(CH₃COO)₂', 'lead acetate'],
  ['Bi₂O₂(CO₃)', 'bismuth subcarbonate'],
  ['C₇H₆BiO₄', 'bismuth subsalicylate'],
  ['TiO₂', 'titanium dioxide'],
  ['TiO', 'titanium oxide'],
  ['Ti₂O₃', 'titanium trioxide'],
  ['As₂O₃', 'arsenic trioxide'],
  ['SeS₂', 'selenium sulfide', 'selenium disulfide'],
  ['B(OCH₃)₃', 'trimethyl borate']
];

const SUBS = '₀₁₂₃₄₅₆₇₈₉';
const SUPS = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹', '+': '⁺', '-': '⁻', '−': '⁻' };
const TAG = '\u0001'; // stands for any other HTML tag in the flattened text

const NAMES = new Map(LIST.map(([f, name, ...aka]) => [f, { name, aka: [name, ...aka].map((a) => a.toLowerCase()) }]));
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const KEYS = [...NAMES.keys()].sort((a, b) => b.length - a.length);
const NOT_BEFORE = '[A-Za-z0-9₀-₉⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻)\\]·]';
const NOT_AFTER = '[A-Za-z0-9₀-₉⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻(\\[·]';
const FX = new RegExp(`(?<!${NOT_BEFORE})(?:${KEYS.map(esc).join('|')})(?!${NOT_AFTER})`, 'gu');

/**
 * Flatten HTML for matching: <sub>3</sub> becomes ₃, <sup>2−</sup> becomes ²⁻, other tags become one marker.
 * map[i] = [start, end) of flat char i in the original string.
 */
function flatten(html) {
  let flat = '';
  const map = [];
  const re = /<sub>(\d+)<\/sub>|<sup>([0-9+\-−]+)<\/sup>|<[^>]*>/g;
  let last = 0;
  let m;
  const push = (ch, a, b) => {
    flat += ch;
    map.push([a, b]);
  };
  while ((m = re.exec(html))) {
    for (let i = last; i < m.index; i++) push(html[i], i, i + 1);
    const end = m.index + m[0].length;
    if (m[1]) for (const d of m[1]) push(SUBS[d], m.index, end);
    else if (m[2]) for (const d of m[2]) push(SUPS[d], m.index, end);
    else push(TAG, m.index, end);
    last = end;
  }
  for (let i = last; i < html.length; i++) push(html[i], i, i + 1);
  return { flat, map };
}

/** Plain lower-case text of some HTML, with sub/superscripts as Unicode, for "already named" checks. */
function plain(html) {
  return flatten(String(html ?? '')).flat.replaceAll(TAG, ' ').toLowerCase();
}

/** Formulas (dictionary keys) found in some HTML. */
export function formulasIn(html) {
  return [...flatten(String(html ?? '')).flat.matchAll(FX)].map((m) => m[0]);
}

function clauseHasEquation(flat, i, j) {
  let a = i;
  let b = j;
  while (a > 0 && !/[;:]/.test(flat[a - 1]) && !(flat[a - 1] === ' ' && flat[a - 2] === '.')) a--;
  while (b < flat.length && !/[;:]/.test(flat[b]) && !(flat[b] === '.' && (flat[b + 1] === ' ' || b + 1 === flat.length))) b++;
  return /[→⇌⟶⇄]|\s=\s/.test(flat.slice(a, b));
}

/** Parenthesis depth at position i, ignoring parentheses that are part of formulas. */
function depthAt(flat, matches, i) {
  let d = 0;
  let k = 0;
  for (let p = 0; p < i; p++) {
    while (k < matches.length && matches[k].index + matches[k][0].length <= p) k++;
    if (k < matches.length && p >= matches[k].index) continue;
    if (flat[p] === '(') d++;
    else if (flat[p] === ')') d = Math.max(0, d - 1);
  }
  return d;
}

/** Find the next "(" or ")" that is not inside a known formula, after position j: used to skip formulas in parentheses. */
function inParens(flat, matches, m) {
  return depthAt(flat, matches, m.index) > 0;
}

/**
 * Annotate one string. `ctx` is the unit's shared state: { text (lower-case plain text of the whole unit), seen (Set) }.
 * Returns the new string.
 */
function annotate(html, ctx) {
  if (typeof html !== 'string' || !html) return html;
  const { flat, map } = flatten(html);
  const matches = [...flat.matchAll(FX)];
  if (!matches.length) return html;
  const inserts = [];
  for (const m of matches) {
    const f = m[0];
    if (ctx.seen.has(f)) continue;
    const info = NAMES.get(f);
    if (info.aka.some((a) => ctx.text.includes(a))) {
      ctx.seen.add(f);
      continue;
    }
    if (clauseHasEquation(flat, m.index, m.index + f.length)) continue;
    if (inParens(flat, matches, m)) continue;
    // Insert after the formula and after any closing inline tags that wrap it.
    let at = map[m.index + f.length - 1][1];
    const rest = html.slice(at);
    const close = rest.match(/^(?:<\/(?:b|i|strong|em|sub|sup)>)+/);
    if (close) at += close[0].length;
    ctx.seen.add(f);
    inserts.push([at, ` <span class="fx-n">(${info.name})</span>`]);
  }
  let out = html;
  for (const [at, s] of inserts.sort((a, b) => b[0] - a[0])) out = out.slice(0, at) + s + out.slice(at);
  return out;
}

/** Annotate a list of strings that form one unit. Cells may be { html } objects. */
export function unit(strings, extra = '') {
  const text = strings.map((s) => plain(s && typeof s === 'object' ? s.html : s)).join(' | ') + ' | ' + plain(extra);
  const ctx = { text, seen: new Set() };
  return strings.map((s) => {
    if (s && typeof s === 'object' && typeof s.html === 'string') return { ...s, html: annotate(s.html, ctx) };
    return annotate(s, ctx);
  });
}

/* Stems that ask for a name, a formula or a synonym: naming anything in them would answer the question. */
const ASKS_NAME = /formula|symbol|called|known as|\bname|synonym|also known|refers to|is termed|identify the (compound|salt|anion|ion)/i;

/* Formula-like tokens (with a subscript, superscript or charge) that the dictionary does not cover. */
const LIKE = /[A-Z([][A-Za-z0-9₀-₉⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻()[\]·]*[₀-₉⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻][A-Za-z0-9₀-₉⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻()[\]·]*/gu;
function hasUnknown(html) {
  const flat = flatten(String(html ?? '')).flat;
  const known = [...flat.matchAll(FX)];
  return [...flat.matchAll(LIKE)].some((m) => !known.some((k) => k.index <= m.index && k.index + k[0].length >= m.index + m[0].length) && !/^\(?[A-Z][a-z]?\)?$/.test(m[0]));
}

export function annotateQuestion(q) {
  const parts = [q.text, ...q.options.map((o) => o.t)];
  const all = plain(parts.join(' | '));
  const fs = parts.flatMap((p) => formulasIn(p));
  // Give-away check: the stem asks for a name or formula, or any formula's name already appears among stem and options.
  const giveaway = ASKS_NAME.test(strip(q.text)) || fs.some((f) => NAMES.get(f).aka.some((a) => all.includes(a)));
  if (!giveaway) {
    q.text = unit([q.text])[0];
    // Options are named only when every option has a known formula and none has an unknown one,
    // so a name never singles out one option. Each option is named on its own.
    const even = q.options.every((o) => formulasIn(o.t).length && !hasUnknown(o.t));
    if (even) q.options.forEach((o) => (o.t = unit([o.t])[0]));
  }
  // Explanations show only after answering, so each one is named on its own.
  q.options.forEach((o) => (o.why = unit([o.why])[0]));
}

const SKIP = new Set(['eq', 'svg', 'id', 'slug', 'page', 'pages', 'art', 'icon', 'type', 'cls', 'title', 'label', 'labels', 'formula', 'name', 'file', 'href', 'src', 'alt', 'number', 'anchors', 'kind', 'level', 'align', 'columns', 'tags']);

function block(b, extra = '') {
  if (!b || typeof b !== 'object') return;
  switch (b.type) {
    case 'table':
      b.rows = b.rows.map((r) => unit(r, extra));
      if (b.caption) b.caption = unit([b.caption])[0];
      return;
    case 'chips':
      for (const g of b.groups) {
        const strs = [g.label, ...g.chips.flatMap((c) => [c.html, c.note || ''])];
        const out = unit(strs, extra);
        g.label = out[0];
        g.chips.forEach((c, i) => {
          c.html = out[1 + i * 2];
          if (c.note) c.note = out[2 + i * 2];
        });
      }
      for (const n of b.notes || []) n.html = unit([n.html])[0];
      return;
    case 'figureGrid':
      for (const it of b.items) [it.label, it.value] = unit([it.label, it.value], extra);
      if (b.caption) b.caption = unit([b.caption])[0];
      return;
    case 'diagram':
      if (b.caption) b.caption = unit([b.caption])[0];
      return;
    case 'compound': {
      const cardCtx = `${b.name} ${b.synonyms || ''} ${b.formula || ''}`;
      if (b.synonyms) b.synonyms = unit([b.synonyms], b.name)[0];
      for (const g of b.groups) {
        g.items = (g.items || []).map((i) => (i && typeof i === 'object' ? { ...i, html: unit([i.html], cardCtx)[0] } : unit([i], cardCtx)[0]));
        for (const x of g.blocks || []) block(x, cardCtx);
      }
      return;
    }
    case 'flow':
      for (const s of b.steps) s.text = unit([s.text], extra)[0];
      return;
    default:
      walk(b, extra);
  }
}

/** Generic walk: each string is its own unit; known block shapes are handled by block(). */
function walk(o, extra = '') {
  if (Array.isArray(o)) {
    o.forEach((x, i) => {
      if (typeof x === 'string') o[i] = unit([x], extra)[0];
      else if (x && typeof x === 'object' && x.type) block(x, extra);
      else walk(x, extra);
    });
    return;
  }
  if (!o || typeof o !== 'object') return;
  for (const [k, v] of Object.entries(o)) {
    if (SKIP.has(k)) continue;
    if (typeof v === 'string') o[k] = unit([v], extra)[0];
    else if (v && typeof v === 'object' && v.type) block(v, extra);
    else walk(v, extra);
  }
}

/** Annotate every chemistry subject in the loaded site, in place. */
export function annotateSite(site) {
  for (const s of site.subjects) {
    if (!FX_SUBJECTS.has(s.slug)) continue;
    for (const c of s.chapters) {
      if (c.intro) c.intro.html = unit([c.intro.html])[0];
      c.objectives = c.objectives.map((o) => unit([o])[0]);
      c.terms = c.terms.map(([t, d, p]) => [...unit([t, d]), p]);
      if (c.overview) for (const b of c.overview.blocks) block(b);
      for (const t of c.topics) {
        if (t.intro) t.intro.html = unit([t.intro.html])[0];
        for (const b of t.quick || []) block(b);
        for (const sec of t.full || []) for (const b of sec.blocks || []) block(b);
        t.summary = t.summary.map((x) => (typeof x === 'string' ? unit([x])[0] : (walk(x), x)));
        t.rapid = t.rapid.map(([f, b, p]) => [...unit([f, b]), p]);
        for (const q of t.questions) annotateQuestion(q);
      }
    }
  }
}

/** Remove the added names again: ids hashed from text must not change. */
export function unFx(html) {
  return String(html ?? '').replace(/ <span class="fx-n">\(.*?\)<\/span>/g, '');
}
