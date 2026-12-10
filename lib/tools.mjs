/*
 * Chapter tool pages (summary, Rapid Recall, coverage, quiz) and subject pages
 * (flashcards, combined exam). Most of their content is derived (see derive.mjs).
 */
import { esc, noteLabel, pageLabel, pageRef, pg, rel, strip, pgCell } from './util.mjs';
import { icon } from './icons.mjs';
import { renderBlock } from './blocks.mjs';
import { layout, jsonScript, topicKey, topicHref } from './layout.mjs';
import { bookNotes, cards, coverage } from './derive.mjs';

const pad2 = (n) => String(n).padStart(2, '0');

function toolHead(chapter, title, hint) {
  return `<header class="tool-head"><p class="eyebrow">Chapter ${chapter.number} · ${chapter.title}</p><h1 class="page-title">${title}</h1>${hint ? `<p class="lede">${hint}</p>` : ''}</header>`;
}

function chapterTool(subject, chapter, tool, title, main, extra = {}) {
  const chDir = `${subject.slug}/${chapter.slug}`;
  const dir = `${chDir}/${tool}`;
  return layout({
    dir,
    title: `${title} · Ch ${chapter.number}`,
    subject,
    chapter,
    activeTool: tool,
    crumbs: [
      { label: subject.title, to: subject.slug, hideSm: true },
      { label: `Ch ${chapter.number}`, to: chDir },
      { label: title, to: dir }
    ],
    main: `<div class="content">${main(dir)}</div>`,
    ...extra
  });
}

const topicLink = (dir, subject, chapter, t, hash = '') => topicHref(dir, subject, chapter, t, hash.replace(/^#/, ''));

/* ---------- One-page summary ---------- */
export function summaryPage(site, subject, chapter) {
  return chapterTool(subject, chapter, 'summary', 'One-page summary', (dir) => {
    const parts = chapter.topics
      .map(
        (t) => `<section class="sum-sec"><h2 class="sum-h"><span class="badge">${t.number}</span><a href="${topicLink(dir, subject, chapter, t)}">${t.title}</a> ${pg(t.pages)}</h2>
<ul class="sum-list">${t.summary.map((s) => `<li>${s}</li>`).join('')}</ul></section>`
      )
      .join('');
    return `${toolHead(chapter, 'One-page summary', 'The must-know points of each topic, on one page. Print it or read it the night before.')}<div class="sum-grid">${parts}</div>`;
  });
}

/* ---------- Rapid Recall ---------- */
export function recallPage(site, subject, chapter) {
  return chapterTool(subject, chapter, 'recall', 'Rapid Recall', (dir) => {
    const tables = chapter.topics
      .filter((t) => t.rapid.length)
      .map((t) =>
        renderBlock({
          type: 'table',
          id: `rr-${t.slug}`, level: 2,
          title: `<a class="plain" href="${topicLink(dir, subject, chapter, t)}">${t.number} ${t.title}</a>`,
          columns: [{ label: 'Prompt' }, { label: 'Answer', recall: true }, { label: 'Page', cls: 'pgc' }],
          rows: t.rapid.map(([f, b, p]) => [f, b, pgCell(p)])
        })
      )
      .join('');
    return `${toolHead(chapter, 'Rapid Recall', 'Cover the answers, say each one aloud, then tap to check.')}
<div class="sec-head"><div class="tools"><button class="btn btn-ghost btn-sm" type="button" data-recall-all aria-pressed="false">${icon('eye-off')}<span>Hide all answers</span></button></div></div>
<div class="layer">${tables}</div>`;
  });
}

/* ---------- Coverage checklist ---------- */
export function coveragePage(site, subject, chapter) {
  return chapterTool(subject, chapter, 'coverage', 'Coverage checklist', (dir) => {
    const items = coverage(chapter);
    const byPage = new Map();
    for (const it of items) {
      const k = pageLabel(it.page);
      if (!byPage.has(k)) byPage.set(k, []);
      byPage.get(k).push(it);
    }
    const groups = [...byPage]
      .map(
        ([p, list]) => `<section class="cov-sec"><h2 class="cov-h">${p}</h2><ul class="cov-list">${list
          .map(
            (it) => `<li><label><input type="checkbox" data-cov="${it.id}"><span>${it.html}</span></label><a class="cov-where" href="${topicLink(dir, subject, chapter, it.topic, `#${it.anchor}`)}">${it.topic.number} › ${strip(it.sec.title)}</a></li>`
          )
          .join('')}</ul></section>`
      )
      .join('');
    const notes = bookNotes(chapter);
    const notesHtml = notes.length
      ? `<aside class="block watch booknote"><div class="box-label">${icon('book')}<span>${noteLabel()}s in this chapter</span></div>${notes
          .map((n) => `<p>${n.html} ${pg(n.page)} <a href="${topicLink(dir, subject, chapter, n.topic, n.id ? `#${n.id}` : '')}">${n.topic.number}</a></p>`)
          .join('')}</aside>`
      : '';
    return `${toolHead(chapter, 'Coverage checklist', `Every fact from ${pageRef(chapter.pages).replace(/^Book/, 'book')}, in page order, with a link to where it is on this site. Tick what you know; ticks are saved in this browser.`)}
<p class="cov-count muted small" data-cov-count>${items.length} facts</p>
${notesHtml}${groups}`;
  });
}

/* ---------- Quiz shell (topic, chapter, exam) ---------- */
export function quizShell({ setup = '', title = 'Practice', hint = '', back = '' }) {
  return `<section class="quiz" id="quiz" aria-labelledby="quiz-h">
  <div class="quiz-head"><h2 id="quiz-h">${title}</h2>${hint ? `<span class="hint">${hint}</span>` : ''}</div>
  <noscript><p class="muted">Quizzes need JavaScript turned on.</p></noscript>
  ${setup}
  <div id="q-run" hidden>
    <div class="quiz-bar" aria-hidden="true"><span class="tnum" id="q-count"></span><div class="bar"><i id="q-bar"></i></div><span class="tnum" id="q-score"></span></div>
    <div class="q-tags" id="q-tags"></div>
    <h3 class="q-text" id="q-text" tabindex="-1"></h3>
    <ol class="opts" id="opts"></ol>
    <p class="sr-only" id="q-live" aria-live="polite"></p>
    <div class="q-foot"><span class="kbd-hint">Keys <kbd>1</kbd>–<kbd>4</kbd> answer · <kbd>Enter</kbd> next</span><button class="btn btn-primary" type="button" id="next-btn" disabled><span>Next question</span>${icon('arrow')}</button></div>
  </div>
  <div id="results" hidden>
    <div class="box-label">Result</div>
    <p class="result-score tnum" id="res-score" tabindex="-1"></p>
    <p class="muted" id="res-line"></p>
    <div class="table-wrap"><table class="t"><thead><tr><th scope="col" id="res-group">Topic</th><th scope="col">Score</th></tr></thead><tbody id="res-rows"></tbody></table></div>
    <ol class="review" id="review" hidden></ol>
    <div class="q-foot">${back}<button class="btn btn-primary" type="button" id="again-btn">${icon('reset')}<span>Go again</span></button></div>
  </div>
</section>`;
}

const MODES = [
  ['practice', 'Practice', 'Feedback after each question, with every option explained.'],
  ['timed', 'Timed exam', '60 seconds per question. No feedback until the end, then a full review.'],
  ['mistakes', 'Mistake review', 'Only questions you got wrong. Each repeats until you get it right twice.'],
  ['streak', 'Streak', 'Keep going until your first mistake.']
];

export function setupForm(chapters, blueprint) {
  const total = blueprint ? blueprint.rows.reduce((a, r) => a + r.n.reduce((x, y) => x + y, 0), 0) : 0;
  const setPick = blueprint
    ? `<fieldset class="fs"><legend>Question set</legend><div class="modes"><label class="mode"><input type="radio" name="set" value="tos" checked><span class="mode-t">${blueprint.title}</span><span class="mode-d">${total} items, the same number per topic and per level (remembering to evaluating) as the table of specifications.</span></label><label class="mode"><input type="radio" name="set" value="custom"><span class="mode-t">Custom</span><span class="mode-d">Pick chapters and a question count.</span></label></div></fieldset>`
    : '';
  const chapterPick = chapters
    ? `<fieldset class="fs"><legend>Chapters</legend><div class="pick">${chapters
        .map((c) => `<label class="pick-chip"><input type="checkbox" name="ch" value="${c.slug}" checked><span>Ch ${c.number}</span></label>`)
        .join('')}</div><p class="small muted">Questions are split evenly across the chapters you pick.</p></fieldset>`
    : '';
  return `<form class="setup" id="q-setup">
  ${setPick}
  <div id="custom-fs"${blueprint ? ' hidden' : ''}>${chapterPick}</div>
  <fieldset class="fs"><legend>Mode</legend><div class="modes">${MODES.map(
    ([v, l, d], i) => `<label class="mode"><input type="radio" name="mode" value="${v}"${i ? '' : ' checked'}><span class="mode-t">${l}</span><span class="mode-d">${d}</span></label>`
  ).join('')}</div></fieldset>
  <fieldset class="fs" id="count-fs"><legend>Questions</legend><div class="pick">${[10, 20, 40, 0]
    .map((n) => `<label class="pick-chip"><input type="radio" name="count" value="${n}"${n === (chapters ? 40 : 20) ? ' checked' : ''}><span>${n || 'All'}</span></label>`)
    .join('')}</div></fieldset>
  <p class="setup-msg small" id="setup-msg" role="status"></p>
  <button class="btn btn-primary" type="submit">Start${icon('arrow')}</button>
</form>`;
}

/** Question records for the quiz engine. */
export function quizRecords(subject, chapter, topic) {
  return topic.questions.map((q) => ({
    id: q.id,
    ch: chapter.slug,
    chn: chapter.number,
    key: topicKey(subject, chapter, topic),
    tn: topic.number,
    tt: strip(topic.title),
    lv: q.kind,
    ts: topic.slug,
    page: pageLabel(q.page),
    text: q.text,
    options: q.options.map((o) => ({ t: o.t, ok: Boolean(o.ok), why: o.why }))
  }));
}

export function chapterQuizPage(site, subject, chapter) {
  const qs = chapter.topics.flatMap((t) => quizRecords(subject, chapter, t));
  return chapterTool(
    subject,
    chapter,
    'quiz',
    'Chapter quiz',
    () => `${toolHead(chapter, 'Chapter quiz', `${qs.length} questions from every topic in this chapter.`)}${quizShell({ setup: setupForm(null), title: 'Set up', back: '' })}`,
    { data: jsonScript('quiz-data', { scope: 'chapter', questions: qs }), scripts: ['assets/js/quiz.js'] }
  );
}

/* ---------- Subject pages ---------- */
function subjectTool(subject, slugPart, title, main, extra = {}) {
  const dir = `${subject.slug}/${slugPart}`;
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

export function examPage(site, subject) {
  const qs = subject.chapters.flatMap((c) => c.topics.flatMap((t) => quizRecords(subject, c, t)));
  const chapters = subject.chapters.filter((c) => c.topics.some((t) => t.questions.length)).map((c) => ({ slug: c.slug, number: c.number, title: c.title }));
  return subjectTool(
    subject,
    'exam',
    'Combined exam',
    () => `<header class="tool-head"><h1 class="page-title">Combined exam</h1><p class="lede">${subject.blueprint ? 'A mock final built from the table of specifications, or' : 'Questions from'} the chapters you choose, with a score for each ${subject.blueprint ? 'topic and level' : 'chapter'}. ${qs.length} questions available.</p></header>${quizShell({ setup: setupForm(chapters, subject.blueprint), title: 'Set up' })}`,
    { data: jsonScript('quiz-data', { scope: 'exam', questions: qs, chapters, blueprint: subject.blueprint || null }), scripts: ['assets/js/quiz.js'] }
  );
}

/* ---------- Bonus law drill (subjects with lawDrill) ---------- */
export const LAW_DRILLS = [
  { slug: 'laws-by-description', title: 'Law drill: description → law', hint: 'Read what the law is, then pick its number.' },
  { slug: 'laws-by-number', title: 'Law drill: law → description', hint: 'Read the law number, then pick what it is.' }
];

/** Three wrong choices per law: same group first, then the nearest others in list order. Fixed at build time; the quiz shuffles the order. */
function lawDistractors(laws, i) {
  const me = laws[i];
  const same = laws.filter((l, j) => j !== i && l.group === me.group);
  const rest = laws
    .map((l, j) => ({ l, d: Math.abs(j - i) }))
    .filter((x) => x.l.group !== me.group)
    .sort((a, b) => a.d - b.d)
    .map((x) => x.l);
  // Spread same-group picks around the law rather than always taking the first ones.
  const rot = same.length ? i % same.length : 0;
  return [...same.slice(rot), ...same.slice(0, rot), ...rest].slice(0, 3);
}

export function lawDrillPage(site, subject, drill) {
  const laws = subject.lawDrill;
  const byDesc = drill.slug === 'laws-by-description';
  const qs = laws.map((l, i) => {
    const page = pageLabel(l.page);
    const wrong = lawDistractors(laws, i);
    return {
      id: `${subject.idPrefix || ''}${drill.slug}-${l.law.replace(/\W+/g, '')}`,
      ch: drill.slug,
      chn: '',
      key: l.group,
      tn: '',
      tt: l.group,
      lv: 'r',
      ts: drill.slug,
      page,
      text: byDesc ? `${l.desc}` : `What is <b>${l.law}</b>?`,
      options: [
        { t: byDesc ? l.law : l.desc, ok: true, why: `${l.law}: ${l.desc} (${page}).` },
        ...wrong.map((w) => ({ t: byDesc ? w.law : w.desc, ok: false, why: `${w.law} is ${w.desc} (${pageLabel(w.page)}).` }))
      ]
    };
  });
  const other = LAW_DRILLS.find((d) => d !== drill);
  return subjectTool(
    subject,
    drill.slug,
    drill.title,
    (dir) => `<header class="tool-head"><p class="eyebrow">Bonus</p><h1 class="page-title">${drill.title}</h1><p class="lede">${drill.hint} ${qs.length} laws, from the Unit 4 list and the two COVID-19 laws in Unit 1C. Wrong choices come from the same group first. <a href="${rel(dir, `${subject.slug}/${other.slug}`)}">Switch to ${other.title.replace('Law drill: ', '')}</a>.</p></header>${quizShell({ setup: setupForm(null), title: 'Set up' })}`,
    { data: jsonScript('quiz-data', { scope: 'chapter', questions: qs }), scripts: ['assets/js/quiz.js'] }
  );
}

export function flashcardsPage(site, subject) {
  const deck = subject.chapters.flatMap((c) => cards(subject, c).map((x) => ({ ...x, u: x.u ? rel(`${subject.slug}/flashcards`, `${subject.slug}/${c.slug}`) + x.u : '' })));
  const chapters = subject.chapters.filter((c) => deck.some((x) => x.ch === c.slug)).map((c) => ({ slug: c.slug, number: c.number }));
  return subjectTool(
    subject,
    'flashcards',
    'Flashcards',
    () => `<header class="tool-head"><h1 class="page-title">Flashcards</h1><p class="lede">Spaced repetition: cards you know come back later, cards you miss come back sooner. Progress is saved in this browser.</p></header>
<section class="cards" id="cards">
  <noscript><p class="muted">Flashcards need JavaScript turned on.</p></noscript>
  <div class="fc-bar">
    <div class="pick" id="fc-chapters" role="group" aria-label="Chapters">${chapters.map((c) => `<label class="pick-chip"><input type="checkbox" value="${c.slug}"><span>Ch ${c.number}</span></label>`).join('')}</div>
    <div class="fc-opts"><button class="btn btn-ghost btn-sm" type="button" id="fc-all">Select all</button><button class="btn btn-ghost btn-sm fc-toggle" type="button" id="fc-shuffle" aria-pressed="false">${icon('shuffle')}<span>Shuffle</span></button></div>
  </div>
  <p class="fc-stats muted small tnum" id="fc-stats" role="status"></p>
  <div class="fc" id="fc" hidden>
    <p class="fc-meta small muted" id="fc-meta"></p>
    <div class="fc-face" id="fc-front"></div>
    <div class="fc-face fc-back" id="fc-back" hidden></div>
    <div class="fc-actions">
      <button class="btn btn-primary" type="button" id="fc-flip">Show answer <kbd>Space</kbd></button>
      <div class="fc-grade" id="fc-grade" hidden><button class="btn btn-ghost" type="button" id="fc-again">${icon('x')}<span>Again</span> <kbd>1</kbd></button><button class="btn btn-primary" type="button" id="fc-good">${icon('check')}<span>Got it</span> <kbd>2</kbd></button></div>
    </div>
  </div>
  <div id="fc-done" hidden><p class="fc-done-t">Nothing due right now.</p><p class="muted small" id="fc-next"></p></div>
  <button class="btn btn-primary" type="button" id="fc-start" disabled>Study now${icon('arrow')}</button>
</section>`,
    { data: jsonScript('cards-data', { cards: deck }), scripts: ['assets/js/cards.js'] }
  );
}

export { pad2 };
