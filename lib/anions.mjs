/*
 * Anion tests (subjects with `anions`): one page of every anion test and its result, grouped by anion
 * group and by colour, plus a mixed quiz and three drills.
 */
import { esc, pageLabel, rel } from './util.mjs';
import { icon } from './icons.mjs';
import { renderBlock } from './blocks.mjs';
import { jsonScript } from './layout.mjs';
import { quizShell, setupForm } from './tools.mjs';
import { subjectPage, pickWrong, slugify } from './compounds.mjs';
import { unit } from './formulas.mjs';
import { tube, gas, layers, ring, C } from './figures-lab.mjs';

/** Each formula gets its name beside it ("MgSO₄ (magnesium sulfate)"); every field is named on its own. */
const named = (list) =>
  list.map((x) => ({
    ...x,
    rawTest: x.test,
    test: unit([x.test], `${x.an} ${x.ion}`)[0],
    result: unit([x.result], `${x.an} ${x.ion}`)[0],
    prod: x.prod ? unit([x.prod])[0] : ''
  }));

export const ANION_DRILLS = [
  { slug: 'anions-quiz', title: 'Anion quiz', kinds: ['t2r', 'r2a', 'p2c'], hint: 'All question kinds mixed: test to result, result to anion, and precipitate colours.' },
  { slug: 'anions-results', title: 'Drill: test → result', kinds: ['t2r'], hint: 'See the anion and the reagent, pick what you observe.' },
  { slug: 'anions-identify', title: 'Drill: result → anion', kinds: ['r2a'], hint: 'See the test and what happened, pick the anion.' },
  { slug: 'anions-colours', title: 'Drill: precipitate → colour', kinds: ['p2c'], hint: 'See the precipitate, pick its colour.' }
];

const anionLabel = (x) => `${x.an}, ${x.ion}`;
const swatch = (sw) => (sw ? `<span class="sw" style="background:${sw}" aria-hidden="true"></span>` : '');

/** Test-tube drawing for a row; colours are the ones the reports record. */
function drawing(fig) {
  if (!fig) return '<span class="an-nofig">?</span>';
  const [kind, a, b] = fig;
  const c = (k) => (k ? C[k] : null);
  if (kind === 'tube') return tube(c(a), c(b));
  if (kind === 'layers') return layers(c(a), c(b));
  if (kind === 'gas') return gas(c(a));
  if (kind === 'ring') return ring();
  throw new Error(`anions: unknown drawing ${kind}`);
}

const noteHtml = (x) => (x.note ? `<span class="cmp-note">${icon('book')}<span class="sr-only">Source note: </span>${esc(x.note)}</span>` : '');

/** Picture board: one card per anion, one tile per test, with the tube drawn in the recorded colour. */
function board(groups, list) {
  return groups
    .map((g) => {
      const rows = list.filter((x) => x.grp === g.name);
      const cards = [...new Set(rows.map((x) => x.card))].map((card) => {
        const tests = rows.filter((x) => x.card === card);
        const tiles = tests
          .map(
            (x) => `<li class="an-t"><span class="an-fig" aria-hidden="true">${drawing(x.fig)}</span><div class="an-tx">
<span class="an-reag"><span class="an-plus" aria-hidden="true">+</span> ${x.test}</span>
<span class="an-res rc"><span class="v">${x.result}</span></span>
${x.prod ? `<span class="an-prod rc"><span class="v">${x.prod}</span></span>` : ''}
${noteHtml(x)}<span class="pg">${pageLabel(x.page)}</span></div></li>`
          )
          .join('');
        return `<article class="an-card" id="pic-${slugify(card)}" data-recall-zone><header class="an-head"><span class="an-big">${tests[0].cardIon}</span><span class="an-name">${card}</span></header><ul class="an-tests">${tiles}</ul></article>`;
      });
      return `<h2 class="an-grp" id="pic-${slugify(g.name)}">${g.name} <span class="muted">${g.sub}</span></h2><div class="an-board">${cards.join('')}</div>`;
    })
    .join('');
}

function table(id, title, rows, colours, byColour) {
  const sw = Object.fromEntries(colours.map((c) => [c.key, c.sw]));
  return renderBlock({
    type: 'table',
    id,
    title,
    level: 3,
    columns: [{ label: 'Anion' }, { label: 'Test' }, { label: 'Result', recall: true }, { label: 'Product', recall: true }, ...(byColour ? [{ label: 'Group' }] : []), { label: 'Page' }],
    rows: rows.map((x, i) => [
      !byColour && i > 0 && rows[i - 1].an === x.an ? '' : `<b>${x.an}</b> <span class="an-ion">${x.ion}</span>`,
      x.test,
      { html: `${byColour ? '' : swatch(sw[x.col])}${x.result}${x.note ? ` ${noteHtml(x)}` : ''}` },
      x.prod ? x.prod : { html: '<span class="muted">none given</span>', noRecall: true },
      ...(byColour ? [x.grp] : []),
      pageLabel(x.page)
    ])
  });
}

export function anionsPage(site, subject) {
  const { groups, colours, hooks } = subject.anions;
  const list = named(subject.anions.list);
  const byGrp = groups.map((g) => [g, list.filter((x) => x.grp === g.name)]);
  const byCol = colours.map((c) => [c, list.filter((x) => x.col === c.key)]).filter(([, l]) => l.length);
  return subjectPage(subject, 'anions', 'Anion tests', (dir) => {
    const drills = ANION_DRILLS.map((d) => `<li><a href="${rel(dir, `${subject.slug}/${d.slug}`)}">${icon('help')}<span>${d.title}</span></a></li>`).join('');
    const nav = (pre, items) => `<nav class="cmp-jump" aria-label="Jump to a group"><ul>${items.map(([id, label, n]) => `<li><a href="#${pre}-${slugify(id)}">${label} <span class="muted tnum">${n}</span></a></li>`).join('')}</ul></nav>`;
    return `<header class="tool-head"><h1 class="page-title">Anion tests</h1><p class="lede">Every anion test from Exercises 6 to 9, one row per test: the reagent, what you see, and the product. Press <b>Hide all answers</b> to blank the results, products and tube colours; tap a test to check it. <b>Pictures</b> shows each anion as a card of test tubes in the recorded colours; <b>By colour</b> puts all the whites, yellows and blacks together.</p></header>
<ul class="tool-grid">${drills}</ul>
${renderBlock({ type: 'hook', title: 'Memory aids', items: hooks.map((h) => unit([h])[0]) })}
<div class="cmp-views" data-views data-recall-scope>
  <div class="cmp-bar">
    <div class="seg" role="group" aria-label="Group tests">
      <button class="btn btn-sm" type="button" data-view-btn="pic" aria-pressed="true">Pictures</button>
      <button class="btn btn-sm" type="button" data-view-btn="grp" aria-pressed="false">Table</button>
      <button class="btn btn-sm" type="button" data-view-btn="col" aria-pressed="false">By colour</button>
    </div>
    <button class="btn btn-ghost btn-sm" type="button" data-recall-all aria-pressed="false">${icon('eye-off')}<span>Hide all answers</span></button>
  </div>
  <section data-view="pic" aria-label="Pictures">${nav('pic', byGrp.map(([g, l]) => [g.name, g.name, l.length]))}${board(groups, list)}<p class="small muted">Simplified drawings in the colours the reports record. A <b>?</b> marks a test the report gives two results for.</p></section>
  <section data-view="grp" aria-label="Table by anion group" hidden>${nav('grp', byGrp.map(([g, l]) => [g.name, g.name, l.length]))}${byGrp
    .map(([g, l]) => table(`grp-${slugify(g.name)}`, `${g.name}: ${g.sub}`, l, colours, false))
    .join('')}</section>
  <section data-view="col" aria-label="By colour" hidden><p class="small muted">Grouping by colour is a study arrangement, not the report’s. Rows marked with a source note are stated two ways in the report.</p>${nav('col', byCol.map(([c, l]) => [c.key, `${swatch(c.sw)}${c.key}`, l.length]))}${byCol
    .map(([c, l]) => table(`col-${slugify(c.key)}`, c.key, l, colours, true))
    .join('')}</section>
</div>`;
  });
}

/* ---------- Questions ---------- */

const PPT = ['White', 'Cream or pale yellow', 'Yellow', 'Black', 'Flesh or light pink'];
const pptColour = (x) => ({ 'White precipitate': 'White', 'Cream or pale-yellow precipitate': 'Cream or pale yellow', 'Yellow precipitate': 'Yellow', 'Black precipitate': 'Black', Pink: 'Flesh or light pink' })[x.col];
/** Lower-case the first letter of a sentence, but not of a formula such as H₂S or CO₂. */
const lc = (s) => (/^[A-Z][a-z]/.test(s) ? s.charAt(0).toLowerCase() + s.slice(1) : s);

function anionQuestions(subject, kinds) {
  const pre = subject.idPrefix || '';
  const all = named(subject.anions.list);
  const list = all.filter((x) => !x.noQuiz && x.col !== 'Other');
  const qs = [];
  const base = (x, kind, sub) => ({
    id: `${pre}an-${kind}-${slugify(`${x.an}-${sub}`.replace(/<[^>]+>/g, ''))}`,
    ch: 'anions',
    chn: '',
    key: x.grp,
    tn: '',
    tt: x.grp,
    lv: 'r',
    ts: 'anions',
    page: pageLabel(x.page)
  });
  const fact = (x) => `${anionLabel(x)} + ${x.test}: ${lc(x.result)}${x.prod ? ` (${x.prod})` : ''} (${pageLabel(x.page)}).`;

  if (kinds.includes('t2r')) {
    for (const x of list) {
      // Wrong results: a different colour class, not this anion's own other results, no repeated text.
      const wrong = [];
      for (const y of pickWrong(list, x, list.length, (z) => z.grp, (z) => z.col !== x.col && z.an !== x.an))
        if (wrong.length < 3 && !wrong.some((w) => w.result === y.result)) wrong.push(y);
      const who = x.guide ? `<b>H₂S</b> + <b>${x.test}</b>` : `<b>${anionLabel(x)}</b> + ${x.test}`;
      qs.push({ ...base(x, 't2r', x.rawTest), text: `${who} gives:`, options: [{ t: x.result, ok: true, why: fact(x) }, ...wrong.map((w) => ({ t: w.result, ok: false, why: `That is ${fact(w)}` }))] });
    }
  }
  if (kinds.includes('r2a')) {
    const anions = [...new Map(list.filter((x) => !x.guide).map((x) => [x.an, x])).values()];
    for (const x of list.filter((y) => !y.guide)) {
      const sameCol = new Set(all.filter((y) => y.col === x.col).map((y) => y.an));
      const wrong = pickWrong(anions, anions.find((a) => a.an === x.an), 3, (y) => y.grp, (y) => !sameCol.has(y.an));
      if (wrong.length < 3) continue;
      qs.push({
        ...base(x, 'r2a', x.rawTest),
        text: `Test: <b>${x.test}</b><br>Result: <b>${lc(x.result)}</b><br>Which anion is present?`,
        options: [{ t: anionLabel(x), ok: true, why: fact(x) }, ...wrong.map((w) => ({ t: anionLabel(w), ok: false, why: `${anionLabel(w)} does not give this result (${pageLabel(w.page)}).` }))]
      });
    }
  }
  if (kinds.includes('p2c')) {
    const seen = new Set();
    for (const x of list) {
      const c = pptColour(x);
      const key = x.prod.replace(/<[^>]+>/g, '');
      if (!c || !x.prod || seen.has(key)) continue;
      seen.add(key);
      const i = PPT.indexOf(c);
      const wrong = PPT.filter((p) => p !== c).sort((a, b) => Math.abs(PPT.indexOf(a) - i) - Math.abs(PPT.indexOf(b) - i)).slice(0, 3);
      const from = x.guide ? `H₂S with ${x.test}` : `${anionLabel(x)} with ${x.test}`;
      qs.push({
        ...base(x, 'p2c', x.prod.replace(/ <span class="fx-n">.*?<\/span>/g, '')),
        text: `What colour is the <b>${x.prod}</b> precipitate (from ${from})?`,
        options: [{ t: c, ok: true, why: fact(x) }, ...wrong.map((w) => ({ t: w, ok: false, why: `${x.prod} is ${lc(c)} (${pageLabel(x.page)}).` }))]
      });
    }
  }
  return qs;
}

export function anionDrillPage(site, subject, drill) {
  const qs = anionQuestions(subject, drill.kinds);
  return subjectPage(
    subject,
    drill.slug,
    drill.title,
    (dir) => `<header class="tool-head"><p class="eyebrow"><a href="${rel(dir, `${subject.slug}/anions`)}">Anion tests</a></p><h1 class="page-title">${drill.title}</h1><p class="lede">${drill.hint} ${qs.length} questions. Results are split by anion group. Tests the report states two ways are left out.</p></header>${quizShell({ setup: setupForm(null), title: 'Set up' })}`,
    { data: jsonScript('quiz-data', { scope: 'chapter', questions: qs }), scripts: ['assets/js/quiz.js'] }
  );
}
