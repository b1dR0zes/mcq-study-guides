/*
 * Compound names (subjects with `compounds`): one page of every compound's formula, chemical name,
 * common names and use, grouped by element and by use, plus a mixed quiz and three drills.
 */
import { esc, pageLabel, rel } from './util.mjs';
import { icon } from './icons.mjs';
import { renderBlock } from './blocks.mjs';
import { layout, jsonScript } from './layout.mjs';
import { quizShell, setupForm } from './tools.mjs';
import { unit, annotateQuestion } from './formulas.mjs';

export const COMPOUND_DRILLS = [
  { slug: 'compounds-quiz', title: 'Compound quiz', kinds: ['f2c', 'f2n', 'n2f', 'use'], hint: 'All question kinds mixed: formula to chemical name, formula to common name, common name to formula, and uses.' },
  { slug: 'compounds-names', title: 'Drill: formula → common name', kinds: ['f2n'], hint: 'See the formula and chemical name, pick its common names.' },
  { slug: 'compounds-formulas', title: 'Drill: common name → formula', kinds: ['n2f'], hint: 'See a common name or synonym, pick the compound.' },
  { slug: 'compounds-uses', title: 'Drill: compound → use', kinds: ['use'], hint: 'See the compound, pick what it is used for.' }
];

export const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const fOrDash = (x) => x.f || '—';
/** "MgSO₄ (magnesium sulfate)", or the name alone when the book gives no formula. */
const label = (x) => (x.f ? `${x.f} (${x.name.charAt(0).toLowerCase()}${x.name.slice(1)})` : x.name);
const quizSyn = (x) => x.syn.filter((s) => !(x.noQuiz || []).includes(s));

export function subjectPage(subject, slug, title, main, extra = {}) {
  const dir = `${subject.slug}/${slug}`;
  return layout({
    dir,
    title: `${title} · ${subject.title}`,
    subject,
    crumbs: [
      { label: subject.title, to: subject.slug },
      { label: title, to: dir }
    ],
    main: `<div class="content">${main(dir)}</div>`,
    ...extra
  });
}

function table(id, title, list, extraCol) {
  return renderBlock({
    type: 'table',
    id,
    title,
    level: 3,
    columns: [
      { label: 'Formula' },
      { label: 'Chemical name', recall: true },
      { label: 'Common names and synonyms', recall: true },
      { label: 'Use', recall: true },
      ...(extraCol ? [{ label: extraCol }] : []),
      { label: 'Page' }
    ],
    rows: list.map((x) => unit([
      `<span class="cmp-f">${fOrDash(x)}</span>`,
      x.name,
      x.syn.length ? x.syn.join(', ') : { html: '<span class="muted">none given</span>', noRecall: true },
      x.use ? `${x.use}${x.note ? ` <span class="cmp-note">${icon('book')}<span class="sr-only">Source note: </span>${esc(x.note)}</span>` : ''}` : { html: '<span class="muted">none given</span>', noRecall: true },
      ...(extraCol ? [x.el] : []),
      String(x.page)
    ]))
  });
}

export function compoundsPage(site, subject) {
  const { list, elementOrder, useOrder, lookalikes } = subject.compounds;
  const byEl = elementOrder.map((g) => [g, list.filter((x) => x.el === g)]).filter(([, l]) => l.length);
  const byUse = useOrder.map((g) => [g, list.filter((x) => x.cats.includes(g))]).filter(([, l]) => l.length);
  const nSyn = list.reduce((a, x) => a + x.syn.length, 0);
  return subjectPage(subject, 'compounds', 'Compound names', (dir) => {
    const drills = COMPOUND_DRILLS.map((d) => `<li><a href="${rel(dir, `${subject.slug}/${d.slug}`)}">${icon('help')}<span>${d.title}</span></a></li>`).join('');
    const nav = (pre, groups) => `<nav class="cmp-jump" aria-label="Jump to a group"><ul>${groups.map(([g, l]) => `<li><a href="#${pre}-${slugify(g)}">${g} <span class="muted tnum">${l.length}</span></a></li>`).join('')}</ul></nav>`;
    return `<header class="tool-head"><h1 class="page-title">Compound names</h1><p class="lede">${list.length} compounds from the book with their formula, chemical name, ${nSyn} common names and synonyms, and uses. Press <b>Hide all answers</b> to test yourself from the formula; tap a hidden cell to check it.</p></header>
<ul class="tool-grid">${drills}</ul>
<aside class="block watch"><div class="box-label">${icon('alert')}<span>Look-alike names</span></div>${lookalikes.map((l) => `<p>${l.html} <span class="pg">${pageLabel(l.page)}</span></p>`).join('')}</aside>
<div class="cmp-views" data-views data-recall-scope>
  <div class="cmp-bar">
    <div class="seg" role="group" aria-label="Group compounds">
      <button class="btn btn-sm" type="button" data-view-btn="el" aria-pressed="true">By element</button>
      <button class="btn btn-sm" type="button" data-view-btn="use" aria-pressed="false">By use</button>
    </div>
    <button class="btn btn-ghost btn-sm" type="button" data-recall-all aria-pressed="false">${icon('eye-off')}<span>Hide all answers</span></button>
  </div>
  <section data-view="el" aria-label="By element">${nav('el', byEl)}${byEl.map(([g, l]) => table(`el-${slugify(g)}`, g, l)).join('')}</section>
  <section data-view="use" aria-label="By use" hidden><p class="small muted">A compound with more than one use shows in each of its groups. Grouping by use is a study arrangement, not the book’s.</p>${nav('use', byUse)}${byUse.map(([g, l]) => table(`use-${slugify(g)}`, g, l, 'Element group')).join('')}</section>
</div>`;
  });
}

/* ---------- Questions ---------- */

/** Pick `n` wrong entries: same group first (spread by rotation), then the rest in list order from i. */
export function pickWrong(pool, me, n, sameKey, ok) {
  const same = pool.filter((x) => x !== me && sameKey(x) === sameKey(me) && ok(x));
  const i = pool.indexOf(me);
  const rot = same.length ? i % same.length : 0;
  const rest = [...pool.slice(i + 1), ...pool.slice(0, i)].filter((x) => x !== me && sameKey(x) !== sameKey(me) && ok(x));
  const out = [];
  for (const x of [...same.slice(rot), ...same.slice(0, rot), ...rest]) if (out.length < n && !out.includes(x)) out.push(x);
  return out;
}

function compoundQuestions(subject, kinds) {
  const list = subject.compounds.list;
  const pre = subject.idPrefix || '';
  const qs = [];
  const base = (x, kind, sub = '') => ({
    id: `${pre}cmp-${kind}-${slugify(x.name + (x.f ? '-' + x.f : ''))}${sub}`,
    ch: 'compounds',
    chn: '',
    key: x.el,
    tn: '',
    tt: x.el,
    lv: 'r',
    ts: 'compounds',
    page: pageLabel(x.page)
  });
  const why = (x) => `${label(x)}${quizSyn(x).length ? `: ${quizSyn(x).join(', ')}` : ''} (${pageLabel(x.page)}).`;

  if (kinds.includes('f2c')) {
    const pool = list.filter((x) => x.f && !/ or |\+/.test(x.f));
    for (const x of pool) {
      const wrong = pickWrong(pool, x, 3, (y) => y.el, (y) => y.name !== x.name);
      if (wrong.length < 3) continue;
      qs.push({ ...base(x, 'f2c'), text: `What is <b>${x.f}</b>?`, options: [{ t: x.name, ok: true, why: why(x) }, ...wrong.map((w) => ({ t: w.name, ok: false, why: `That is ${w.f} (${pageLabel(w.page)}).` }))] });
    }
  }
  if (kinds.includes('f2n')) {
    const pool = list.filter((x) => quizSyn(x).length);
    for (const x of pool) {
      const wrong = pickWrong(pool, x, 3, (y) => y.el, () => true);
      qs.push({ ...base(x, 'f2n'), text: `<b>${label(x)}</b> is also called:`, options: [{ t: quizSyn(x).join(', '), ok: true, why: why(x) }, ...wrong.map((w) => ({ t: quizSyn(w).join(', '), ok: false, why: `Those are names for ${label(w)} (${pageLabel(w.page)}).` }))] });
    }
  }
  if (kinds.includes('n2f')) {
    const pool = list.filter((x) => quizSyn(x).length);
    for (const x of pool)
      for (const s of quizSyn(x)) {
        const clean = s.replace(/\s*\([^)]*\)$/, '');
        const wrong = pickWrong(pool, x, 3, (y) => y.el, (y) => !quizSyn(y).some((t) => t.toLowerCase() === s.toLowerCase()));
        qs.push({ ...base(x, 'n2f', '-' + slugify(clean)), text: `“${s}” is:`, options: [{ t: label(x), ok: true, why: why(x) }, ...wrong.map((w) => ({ t: label(w), ok: false, why: why(w) }))] });
      }
  }
  if (kinds.includes('use')) {
    const pool = list.filter((x) => x.use);
    for (const x of pool) {
      // Wrong uses come from compounds that share no use group, so only one answer fits.
      const wrong = pickWrong(pool, x, 3, (y) => y.el, (y) => !y.cats.some((g) => x.cats.includes(g)) && y.use !== x.use);
      if (wrong.length < 3) continue;
      qs.push({ ...base(x, 'use'), text: `What is <b>${label(x)}</b> used for?`, options: [{ t: x.use, ok: true, why: `${label(x)}: ${x.use} (${pageLabel(x.page)}).` }, ...wrong.map((w) => ({ t: w.use, ok: false, why: `That is ${label(w)} (${pageLabel(w.page)}).` }))] });
    }
  }
  return qs;
}

export function compoundDrillPage(site, subject, drill) {
  const qs = compoundQuestions(subject, drill.kinds);
  qs.forEach(annotateQuestion);
  return subjectPage(
    subject,
    drill.slug,
    drill.title,
    (dir) => `<header class="tool-head"><p class="eyebrow"><a href="${rel(dir, `${subject.slug}/compounds`)}">Compound names</a></p><h1 class="page-title">${drill.title}</h1><p class="lede">${drill.hint} ${qs.length} questions. Wrong choices come from the same element group first. Results are split by element group.</p></header>${quizShell({ setup: setupForm(null), title: 'Set up' })}`,
    { data: jsonScript('quiz-data', { scope: 'chapter', questions: qs }), scripts: ['assets/js/quiz.js'] }
  );
}
