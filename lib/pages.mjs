import { esc, pageLabel, pageRef, pageWord, pg, rel, srcNoun, strip, pgCell } from './util.mjs';
import { icon } from './icons.mjs';
import { renderBlocks } from './blocks.mjs';
import { layout, topicKey, topicHref, chapterPager, SITE_NAME, TOOLS } from './layout.mjs';
import { renderBlock } from './blocks.mjs';

const pad2 = (n) => String(n).padStart(2, '0');

/* ---------- Home ---------- */
export function homePage(site) {
  const dir = '';
  const list = site.subjects
    .map((s) => {
      const topicCount = s.chapters.reduce((n, c) => n + c.topics.length, 0);
      return `<li class="row-link"><a href="${rel(dir, s.slug)}"><img class="subj-panda" data-panda src="${rel(dir, 'assets/img/panda/p1.png')}" width="40" height="40" alt=""><span class="rl-body"><span class="rl-title">${s.title}</span><span class="rl-meta">${s.chapters.length} chapter${s.chapters.length === 1 ? '' : 's'} · ${topicCount} topic${topicCount === 1 ? '' : 's'} written</span></span>${icon('chev-r', 'icon rl-chev')}</a></li>`;
    })
    .join('');
  const main = `<div class="content">
  <h1 class="page-title">${SITE_NAME}</h1>
  <p class="lede">Study notes and multiple-choice practice, built from each subject's own source. Every fact shows its page or slide.</p>
  <div class="maker"><img src="${rel(dir, 'assets/img/panda.png')}" width="88" height="72" alt="Crying panda meme"><p><span>made by rose</span><span>i hate USC</span></p></div>
  <h2 class="list-title">Subjects</h2>
  <ul class="rows">${list}</ul>
</div>`;
  return layout({ dir, title: 'Home', main, subject: site.subjects[0], footer: 'Facts come only from each subject’s own source: its textbook or lecture slides. Mnemonics are study aids, not from the source.' });
}

/* ---------- Subject ---------- */
export function subjectPage(site, subject) {
  const dir = subject.slug;
  const list = subject.chapters
    .map(
      (c) => `<li class="row-link"><a href="${rel(dir, `${subject.slug}/${c.slug}`)}"><span class="rl-num">${pad2(c.number)}</span><span class="rl-body"><span class="rl-title">${c.title}</span><span class="rl-meta">${pageRef(c.pages)} · ${c.topics.length} of ${c.plan.length} topics written</span></span>${icon('chev-r', 'icon rl-chev')}</a></li>`
    )
    .join('');
  const main = `<div class="content">
  <h1 class="page-title">${subject.title}</h1>
  <p class="lede">Source: <i>${subject.book.title}</i>${subject.book.authors ? `, ${subject.book.authors}` : ''}${subject.book.edition ? ` (${subject.book.edition})` : ''}.</p>
  <ul class="tool-grid"><li><a href="${rel(dir, `${dir}/exam`)}">${icon('help')}<span>Combined exam</span></a></li><li><a href="${rel(dir, `${dir}/flashcards`)}">${icon('layers')}<span>Flashcards</span></a></li>${subject.anions ? `<li><a href="${rel(dir, `${dir}/anions`)}">${icon('flask')}<span>Anion tests</span></a></li><li><a href="${rel(dir, `${dir}/anions-quiz`)}">${icon('help')}<span>Anion quiz</span></a></li>` : ''}${subject.compounds ? `<li><a href="${rel(dir, `${dir}/compounds`)}">${icon('flask')}<span>Compound names</span></a></li><li><a href="${rel(dir, `${dir}/compounds-quiz`)}">${icon('help')}<span>Compound quiz</span></a></li>` : ''}${subject.lawDrill ? `<li><a href="${rel(dir, `${dir}/laws-by-description`)}">${icon('help')}<span>Law drill: description → law</span></a></li><li><a href="${rel(dir, `${dir}/laws-by-number`)}">${icon('help')}<span>Law drill: law → description</span></a></li>` : ''}</ul>
  <h2 class="list-title">Chapters</h2>
  <ul class="rows">${list}</ul>
</div>`;
  return layout({
    dir,
    title: subject.title,
    subject,
    crumbs: [{ label: subject.title, to: dir }],
    main
  });
}

/* ---------- Chapter: one page, every topic a numbered section ---------- */

/** Give every id inside a topic section a topic prefix, so ids repeated across topics stay unique. */
function scopeIds(html, prefix) {
  return html.replace(/\b(id|aria-controls|aria-labelledby|data-recall)="([^"]+)"/g, (m, a, v) => `${a}="${prefix}-${v}"`);
}

function topicSection(dir, subject, chapter, t) {
  const key = topicKey(subject, chapter, t);
  const quick = `${renderBlocks(t.quick)}
  ${t.rapid.length ? renderBlock({ type: 'table', id: 'rapid-recall', title: 'Rapid recall', columns: [{ label: 'Prompt' }, { label: 'Answer', recall: true }, { label: pageWord(), cls: 'pgc' }], rows: t.rapid.map(([f, b, p]) => [f, b, pgCell(p)]) }) : ''}`;
  const notes = t.full
    .map(
      (sec) => `<section class="note-sec" id="${esc(sec.id)}">
  <h3 class="note-h"><span class="note-t">${sec.title}</span>${sec.formula ? `<span class="f">${sec.formula}</span>` : ''}${pg(sec.page)}</h3>
  ${renderBlocks(sec.blocks)}
</section>`
    )
    .join('\n');
  const body = `<div class="ts-quick" data-recall-scope>
  <div class="ts-tools"><button class="btn btn-ghost btn-sm" type="button" data-recall-all aria-pressed="false">${icon('eye-off')}<span>Hide all answers</span></button></div>
  ${quick}
</div>
<details class="more" id="full">
  <summary><span class="more-t">Full notes</span><span class="more-h">Every other detail from ${srcNoun()} · ${t.full.length} part${t.full.length === 1 ? '' : 's'}</span>${icon('chev-d', 'icon chev')}</summary>
  <div class="more-body">${notes}</div>
</details>`;
  return `<section class="topic-sec" id="${t.slug}" data-topic-sec="${key}" aria-labelledby="${t.slug}-h">
  <header class="ts-head">
    <h2 class="ts-title" id="${t.slug}-h"><span class="badge">${t.number}</span><span>${t.title}</span></h2>
    <div class="ts-meta">
      <span class="pg">${icon('book', 'icon icon-xs')}${pageRef(t.pages)}</span>
    </div>
  </header>
  <p class="topic-intro">${t.intro.html} ${pg(t.intro.page)}</p>
  ${scopeIds(body, t.slug)}
</section>`;
}

export function chapterPage(site, subject, chapter) {
  const dir = `${subject.slug}/${chapter.slug}`;
  const sections = chapter.plan
    .map((p) => {
      const t = chapter.topics.find((x) => x.slug === p.slug);
      if (t) return topicSection(dir, subject, chapter, t);
      return `<section class="topic-sec off"><header class="ts-head"><h2 class="ts-title"><span class="badge badge-off">${p.number}</span><span>${p.title}</span></h2><div class="ts-meta"><span class="muted">${pageRef(p.pages)} · Not written yet</span></div></header></section>`;
    })
    .join('\n');
  const main = `<div class="content chapter-doc">
  <header class="ch-open">
    <span class="ch-num" aria-hidden="true">${pad2(chapter.number)}</span>
    <div class="ch-head"><h1>${chapter.title}</h1><p class="ch-meta">Chapter ${chapter.number} · ${pageRef(chapter.pages)}</p></div>
  </header>
  <p class="ch-intro">${chapter.intro.html} ${pg(chapter.intro.page)}</p>
  ${chapter.objectives.length ? `<h2 class="list-title">Objectives</h2><ul class="obj-list">${chapter.objectives.map((o) => `<li>${o}</li>`).join('')}</ul>` : ''}
  ${chapter.overview ? `<section class="topic-sec ch-overview" id="${esc(chapter.overview.id)}" aria-labelledby="${esc(chapter.overview.id)}-h"><h2 class="list-title" id="${esc(chapter.overview.id)}-h">${chapter.overview.title}</h2>${chapter.overview.intro ? `<p class="ch-intro">${chapter.overview.intro}</p>` : ''}<div class="ts-quick" data-recall-scope>${renderBlocks(chapter.overview.blocks)}</div></section>` : ''}
  ${sections}
  <section class="topic-sec ch-end" aria-label="Chapter review">
  ${chapter.terms.length ? renderBlock({ type: 'table', id: 'key-terms', title: 'Key terms', columns: [{ label: 'Term' }, { label: 'Meaning', recall: true }, { label: pageWord(), cls: 'pgc' }], rows: chapter.terms.map(([t, d, p]) => [t, d, pgCell(p)]) }) : ''}
  <h2 class="list-title">Test yourself</h2>
  <ul class="tool-grid">${TOOLS.map(([f, label, ic]) => `<li><a href="${rel(dir, `${dir}/${f}`)}">${icon(ic)}<span>${label}</span></a></li>`).join('')}<li><a href="${rel(dir, `${subject.slug}/flashcards`)}?ch=${chapter.slug}">${icon('layers')}<span>Flashcards</span></a></li></ul>
  </section>
  ${chapterPager(dir, subject, chapter)}
</div>`;
  return layout({
    dir,
    title: `Ch ${chapter.number} · ${chapter.title}`,
    description: chapter.intro.html,
    subject,
    chapter,
    activeSlug: null,
    crumbs: [
      { label: subject.title, to: subject.slug, hideSm: true },
      { label: `Ch ${chapter.number}`, to: dir }
    ],
    main
  });
}

/** Old topic and practice URLs forward to where that content lives now. */
export function redirectPage(to, label, slug = '') {
  return `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><title>Moved · ${SITE_NAME}</title>
<meta name="robots" content="noindex"><meta http-equiv="refresh" content="0; url=${to}"><link rel="canonical" href="${to}">
<script>var h = location.hash.slice(1), s = ${JSON.stringify(slug)}; location.replace(s && h ? ${JSON.stringify(to.replace(/#.*/, ''))} + '#' + s + '-' + h : ${JSON.stringify(to)});</script></head>
<body><p>This page moved: <a href="${to}">${label}</a>.</p></body></html>`;
}
