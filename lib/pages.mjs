import { esc, pageLabel, pg, rel, strip } from './util.mjs';
import { icon } from './icons.mjs';
import { renderBlocks } from './blocks.mjs';
import { layout, jsonScript, topicKey, SITE_NAME, TOOLS } from './layout.mjs';
import { quizShell, quizRecords } from './tools.mjs';
import { traps } from './derive.mjs';
import { renderBlock } from './blocks.mjs';

const pad2 = (n) => String(n).padStart(2, '0');

function statusIcon(key) {
  return `<svg class="st st-new" data-topic-key="${key}" role="img" aria-label="New" focusable="false"><use href="#i-new"/></svg>`;
}

/* ---------- Home ---------- */
export function homePage(site) {
  const dir = '';
  const list = site.subjects
    .map((s) => {
      const topicCount = s.chapters.reduce((n, c) => n + c.topics.length, 0);
      return `<li class="row-link"><a href="${rel(dir, s.slug)}"><span class="rl-title">${s.title}</span><span class="rl-meta">${s.chapters.length} chapter${s.chapters.length === 1 ? '' : 's'} · ${topicCount} topic${topicCount === 1 ? '' : 's'} written</span>${icon('chev-r', 'icon rl-chev')}</a></li>`;
    })
    .join('');
  const main = `<div class="content">
  <h1 class="page-title">${SITE_NAME}</h1>
  <p class="lede">Study notes and multiple-choice practice, built from one textbook per subject. Every fact shows its book page.</p>
  <h2 class="list-title">Subjects</h2>
  <ul class="rows">${list}</ul>
</div>`;
  return layout({ dir, title: 'Home', main, subject: site.subjects[0] });
}

/* ---------- Subject ---------- */
export function subjectPage(site, subject) {
  const dir = subject.slug;
  const list = subject.chapters
    .map(
      (c) => `<li class="row-link"><a href="${rel(dir, `${subject.slug}/${c.slug}`)}"><span class="rl-num">${pad2(c.number)}</span><span class="rl-body"><span class="rl-title">${c.title}</span><span class="rl-meta">Book ${pageLabel(c.pages)} · ${c.topics.length} of ${c.plan.length} topics written</span></span>${icon('chev-r', 'icon rl-chev')}</a></li>`
    )
    .join('');
  const main = `<div class="content">
  <h1 class="page-title">${subject.title}</h1>
  <p class="lede">Source: <i>${subject.book.title}</i>, ${subject.book.authors} (${subject.book.edition}).</p>
  <ul class="tool-grid"><li><a href="${rel(dir, `${dir}/exam`)}">${icon('help')}<span>Combined exam</span></a></li><li><a href="${rel(dir, `${dir}/flashcards`)}">${icon('layers')}<span>Flashcards</span></a></li></ul>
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

/* ---------- Chapter ---------- */
export function chapterPage(site, subject, chapter) {
  const dir = `${subject.slug}/${chapter.slug}`;
  const rows = chapter.plan
    .map((p) => {
      const t = chapter.topics.find((x) => x.slug === p.slug);
      if (!t) {
        return `<li class="tl-item off"><span class="badge badge-off">${p.number}</span><span class="tl-body"><span class="tl-title">${p.title}</span><span class="tl-meta">Book ${pageLabel(p.pages)} · Not written yet</span></span></li>`;
      }
      return `<li class="tl-item"><span class="badge">${t.number}</span><span class="tl-body"><a class="tl-title" href="${rel(dir, `${dir}/${t.slug}`)}">${t.title}</a><span class="tl-meta">Book ${pageLabel(t.pages)} · ${t.questions.length} practice questions</span></span>${statusIcon(topicKey(subject, chapter, t))}</li>`;
    })
    .join('');
  const main = `<div class="content">
  <header class="ch-open">
    <span class="ch-num" aria-hidden="true">${pad2(chapter.number)}</span>
    <div class="ch-head"><h1>${chapter.title}</h1><p class="ch-meta">Chapter ${chapter.number} · Book ${pageLabel(chapter.pages)}</p></div>
  </header>
  <p class="ch-intro">${chapter.intro.html} ${pg(chapter.intro.page)}</p>
  ${chapter.objectives.length ? `<h2 class="list-title">Objectives</h2><ul class="obj-list">${chapter.objectives.map((o) => `<li>${o}</li>`).join('')}</ul>` : ''}
  <h2 class="list-title">Topics</h2>
  <ol class="topic-list">${rows}</ol>
  <h2 class="list-title">Chapter tools</h2>
  <ul class="tool-grid">${TOOLS.map(([f, label, ic]) => `<li><a href="${rel(dir, `${dir}/${f}`)}">${icon(ic)}<span>${label}</span></a></li>`).join('')}<li><a href="${rel(dir, `${subject.slug}/flashcards`)}?ch=${chapter.slug}">${icon('layers')}<span>Flashcards</span></a></li></ul>
  ${chapter.terms.length ? renderBlock({ type: 'table', id: 'key-terms', title: 'Key terms', columns: [{ label: 'Term' }, { label: 'Meaning', recall: true }, { label: 'Page', cls: 'pgc' }], rows: chapter.terms.map(([t, d, p]) => [t, d, String(p)]) }) : ''}
  ${(() => { const tr = traps(chapter); return tr.length ? `<aside class="block watch" id="exam-traps"><div class="box-label">${icon('alert')}<span>Exam traps</span></div>${tr.map((x) => `<p>${x.html} ${pg(x.page)} <a class="small" href="${rel(dir, `${dir}/${x.topic.slug}`)}">${x.topic.number}</a></p>`).join('')}</aside>` : ''; })()}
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

/* ---------- Topic (shared header) ---------- */
function topicHeader(dir, subject, chapter, topic, mode) {
  const chDir = `${subject.slug}/${chapter.slug}`;
  const tDir = `${chDir}/${topic.slug}`;
  const key = topicKey(subject, chapter, topic);
  const cur = (m) => (m === mode ? ' aria-current="page"' : '');
  return `<header class="topic-head">
  <h1 class="topic-title"><span class="badge">${topic.number}</span>${topic.title}</h1>
  <div class="topic-meta">
    <a href="${rel(dir, chDir)}">Chapter ${chapter.number} · ${chapter.title}</a>
    <span class="pg">${icon('book', 'icon icon-xs')}Book ${pageLabel(topic.pages)}</span>
    <label class="status-ctl">${statusIcon(key)}<span class="sr-only">Topic status</span>
      <select data-status-select="${key}">
        <option value="auto">Auto</option><option value="new">New</option><option value="learning">Learning</option><option value="mastered">Mastered</option>
      </select>
    </label>
  </div>
  ${mode === 'study' ? `<p class="topic-intro">${topic.intro.html} ${pg(topic.intro.page)}</p>` : ''}
  <div class="tabs-row">
    <nav class="seg" aria-label="Topic mode"><a href="${rel(dir, tDir)}"${cur('study')}>Study</a><a href="${rel(dir, `${tDir}/practice`)}"${cur('practice')}>Practice</a></nav>
    ${
      mode === 'study'
        ? `<div class="seg layer-tabs" role="tablist" aria-label="Study layer"><button type="button" role="tab" id="tab-qr" aria-controls="quick-review" aria-selected="true" data-layer="qr">Quick Review</button><button type="button" role="tab" id="tab-fn" aria-controls="full-notes" aria-selected="false" data-layer="fn" tabindex="-1">Full Notes</button></div>`
        : ''
    }
  </div>
</header>`;
}

export function topicStudyPage(site, subject, chapter, topic) {
  const dir = `${subject.slug}/${chapter.slug}/${topic.slug}`;
  const notes = topic.full
    .map(
      (sec) => `<details class="note" id="${esc(sec.id)}">
  <summary><span class="note-t">${sec.title}</span>${sec.formula ? `<span class="f">${sec.formula}</span>` : ''}${pg(sec.page)}${icon('chev-d', 'icon chev')}</summary>
  <div class="note-body">${renderBlocks(sec.blocks)}</div>
</details>`
    )
    .join('\n');
  const main = `<div class="content" data-topic-page="${topicKey(subject, chapter, topic)}">
${topicHeader(dir, subject, chapter, topic, 'study')}
<section class="layer" id="quick-review" role="tabpanel" aria-labelledby="tab-qr" data-layer="qr">
  <div class="sec-head"><h2>Quick Review</h2><span class="hint">Must-memorize · about ${topic.quickMinutes || 2} min</span>
    <div class="tools"><button class="btn btn-ghost btn-sm" type="button" data-recall-all aria-pressed="false">${icon('eye-off')}<span>Hide all answers</span></button></div>
  </div>
  ${renderBlocks(topic.quick)}
  ${topic.rapid.length ? renderBlock({ type: 'table', id: 'rapid-recall', title: 'Rapid recall', columns: [{ label: 'Prompt' }, { label: 'Answer', recall: true }, { label: 'Page', cls: 'pgc' }], rows: topic.rapid.map(([f, b, p]) => [f, b, String(p)]) }) : ''}
  <div class="cta-row"><span class="muted small">${topic.questions.length} practice questions on this topic.</span><a class="btn btn-primary" href="practice/">Practice this topic${icon('arrow')}</a></div>
</section>
<section class="layer" id="full-notes" role="tabpanel" aria-labelledby="tab-fn" data-layer="fn">
  <div class="sec-head"><h2>Full Notes</h2><span class="hint">Every other detail from the book</span>
    <div class="tools"><button class="btn btn-ghost btn-sm" type="button" id="expand-all">Expand all</button></div>
  </div>
  <div class="notes">${notes}</div>
</section>
</div>`;
  return layout({
    dir,
    title: `${topic.number} ${strip(topic.title)}`,
    description: topic.intro.html,
    subject,
    chapter,
    activeSlug: topic.slug,
    crumbs: [
      { label: subject.title, to: subject.slug, hideSm: true },
      { label: `Ch ${chapter.number}`, to: `${subject.slug}/${chapter.slug}` },
      { label: `${topic.number} ${topic.title}`, to: dir }
    ],
    main
  });
}

export function topicPracticePage(site, subject, chapter, topic) {
  const dir = `${subject.slug}/${chapter.slug}/${topic.slug}/practice`;
  const key = topicKey(subject, chapter, topic);
  const main = `<div class="content">
${topicHeader(dir, subject, chapter, topic, 'practice')}
${quizShell({ title: 'Practice', hint: `${topic.questions.length} questions · each option explained`, back: `<a class="btn btn-ghost" href="../">Back to Study</a>` })}
</div>`;
  return layout({
    dir,
    title: `Practice · ${topic.number} ${strip(topic.title)}`,
    subject,
    chapter,
    activeSlug: topic.slug,
    crumbs: [
      { label: subject.title, to: subject.slug, hideSm: true },
      { label: `Ch ${chapter.number}`, to: `${subject.slug}/${chapter.slug}`, hideSm: true },
      { label: `${topic.number} ${topic.title}`, to: dir.replace(/\/practice$/, '') },
      { label: 'Practice', to: dir }
    ],
    main,
    data: jsonScript('quiz-data', { scope: 'topic', questions: quizRecords(subject, chapter, topic) }),
    scripts: ['assets/js/quiz.js']
  });
}
