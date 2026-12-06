import { esc, rel, strip } from './util.mjs';
import { icon, sprite } from './icons.mjs';

export const SITE_NAME = 'Finals Study Guide';
/** Public address, used for the link-preview image (it must be an absolute URL). */
export const SITE_URL = 'https://b1dr0zes.github.io/mcq-study-guides/';

const pad2 = (n) => String(n).padStart(2, '0');
/** Topics live as sections on their chapter page: #slug, or #slug-anchor for a spot inside one. */
export const topicHref = (dir, subject, chapter, t, anchor = '') => `${rel(dir, `${subject.slug}/${chapter.slug}`)}#${anchor ? `${t.slug}-${anchor}` : t.slug}`;
/** Links to the previous and next chapter of the subject. */
export function chapterPager(dir, subject, chapter, cls = 'ch-pager') {
  const i = subject.chapters.indexOf(chapter);
  const link = (c, dirn) => c
    ? `<a class="pg-${dirn}" href="${rel(dir, `${subject.slug}/${c.slug}`)}" rel="${dirn}">${dirn === 'prev' ? icon('chev-l') : ''}<span class="pg-txt"><span class="pg-k">${dirn === 'prev' ? 'Previous' : 'Next'} chapter</span><span class="pg-t">${c.number} · ${c.title}</span></span>${dirn === 'next' ? icon('chev-r') : ''}</a>`
    : `<span class="pg-${dirn} pg-none"></span>`;
  return `<nav class="${cls}" aria-label="Chapters">${link(subject.chapters[i - 1], 'prev')}${link(subject.chapters[i + 1], 'next')}</nav>`;
}
export const topicKey = (subject, chapter, topic) => `${subject.slug}/${chapter.slug}/${topic.slug}`;

/** JSON for embedding in <script type="application/json"> without breaking out of the tag. */
export function jsonScript(id, data) {
  const s = JSON.stringify(data).replace(/</g, '\\u003c');
  return `<script type="application/json" id="${id}">${s}</script>`;
}

function accentStyle(subject) {
  const a = subject?.accent;
  if (!a) return '';
  return ` style="--accent-l:${a.light};--accent-l2:${a.light2};--accent-l-soft:${a.lightSoft};--accent-d:${a.dark};--accent-d2:${a.dark2};--accent-d-soft:${a.darkSoft}"`;
}

function crumbsHtml(dir, crumbs = []) {
  if (!crumbs.length) return '';
  const parts = crumbs.map((c, i) => {
    const last = i === crumbs.length - 1;
    const cls = c.hideSm ? ' class="hide-sm"' : '';
    const sep = last ? '' : `<span class="crumb-sep${c.hideSm ? ' hide-sm' : ''}">${icon('chev-r')}</span>`;
    if (last) return `<span aria-current="page">${c.label}</span>`;
    return `<a${cls} href="${rel(dir, c.to)}">${c.label}</a>${sep}`;
  });
  return `<nav class="crumbs" aria-label="Breadcrumb">${parts.join('')}</nav>`;
}

/** Chapter tool pages: [folder, label, icon]. */
export const TOOLS = [
  ['summary', 'One-page summary', 'book'],
  ['recall', 'Rapid Recall', 'eye'],
  ['quiz', 'Chapter quiz', 'help']
];

function sidebar(dir, subject, chapter, activeSlug, activeTool) {
  const chDir = `${subject.slug}/${chapter.slug}`;
  const items = chapter.plan
    .map((t) => {
      const built = chapter.topics.find((x) => x.slug === t.slug);
      if (!built) {
        return `<li><span class="nav-off"><span class="tno">${t.number}</span><span class="nav-t">${t.title}<span class="soon">Not written yet</span></span></span></li>`;
      }
      const key = topicKey(subject, chapter, built);
      return `<li><a href="${topicHref(dir, subject, chapter, built)}" data-spy="${built.slug}"><span class="tno">${built.number}</span><span class="nav-t">${built.title}</span></a></li>`;
    })
    .join('');
  return `<aside class="side" id="side" aria-label="Chapter menu">
  <div class="side-top"><a class="side-label" href="${rel(dir, subject.slug)}">${subject.title}</a><button class="icon-btn side-close" type="button" aria-label="Close menu">${icon('close')}</button></div>
  <a class="side-chapter" href="${rel(dir, chDir)}"${activeSlug === null ? ' aria-current="page"' : ''}><span class="num">${pad2(chapter.number)}</span><span>${chapter.title}</span></a>
  <ul class="nav-list">${items}</ul>
  <div class="side-label side-sub">Chapter tools</div>
  <ul class="nav-list nav-tools">${TOOLS.map(([f, label, ic]) => `<li><a href="${rel(dir, `${chDir}/${f}`)}"${activeTool === f ? ' aria-current="page"' : ''}>${icon(ic, 'icon st')}<span class="nav-t">${label}</span></a></li>`).join('')}<li><a href="${rel(dir, `${subject.slug}/flashcards`)}?ch=${chapter.slug}"${activeTool === 'flashcards' ? ' aria-current="page"' : ''}>${icon('layers', 'icon st')}<span class="nav-t">Flashcards</span></a></li></ul>
  ${chapterPager(dir, subject, chapter, 'side-pager')}
</aside>
<div class="scrim" id="scrim" hidden></div>`;
}

export function chapterIndex(subject, chapter) {
  const topics = {};
  for (const t of chapter.topics) topics[topicKey(subject, chapter, t)] = (t.questions || []).map((q) => q.id);
  return jsonScript('chapter-index', { topics });
}

/** Phone-only bottom bar: chapters, search, quiz, flashcards. */
function tabbar(dir, subject, chapter) {
  if (!subject) return '';
  const quiz = chapter ? `${subject.slug}/${chapter.slug}/quiz` : `${subject.slug}/exam`;
  const cards = `${subject.slug}/flashcards`;
  const cur = (to) => (dir === to ? ' aria-current="page"' : '');
  return `<nav class="tabbar" aria-label="Quick links">
  <a href="${rel(dir, subject.slug)}"${cur(subject.slug)}>${icon('list')}<span>Chapters</span></a>
  <button type="button" data-search-open aria-haspopup="dialog">${icon('search')}<span>Search</span></button>
  <a href="${rel(dir, quiz)}"${cur(quiz)}>${icon('help')}<span>Quiz</span></a>
  <a href="${rel(dir, cards)}${chapter ? `?ch=${chapter.slug}` : ''}"${cur(cards)}>${icon('layers')}<span>Cards</span></a>
</nav>`;
}

function searchDialog() {
  return `<dialog class="search-dlg" id="search-dlg" aria-label="Search all chapters">
  <div class="sd-head">${icon('search')}<input id="search-q" type="search" role="combobox" aria-expanded="false" aria-controls="search-list" aria-autocomplete="list" aria-label="Search all chapters" placeholder="Search drugs, terms, uses…" autocomplete="off" spellcheck="false" enterkeyhint="go"><button class="icon-btn" type="button" id="search-close" aria-label="Close search">${icon('close')}</button></div>
  <p class="sd-status" id="search-status" role="status"></p>
  <ul class="sd-list" id="search-list" role="listbox" aria-label="Results"></ul>
  <p class="sd-foot"><kbd>↑</kbd><kbd>↓</kbd> move · <kbd>Enter</kbd> open · <kbd>Esc</kbd> close</p>
</dialog>`;
}

export function layout({ dir, title, description = '', subject, chapter, activeSlug, activeTool, crumbs, main, scripts = [], data = '' }) {
  const hasSide = Boolean(chapter);
  return `<!DOCTYPE html>
<html lang="en" data-theme="dark"${accentStyle(subject)}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(strip(title))} · ${SITE_NAME}</title>
${description ? `<meta name="description" content="${esc(strip(description))}">` : ''}
<meta name="color-scheme" content="dark light">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${SITE_NAME}">
<meta property="og:title" content="${esc(strip(title))} · ${SITE_NAME}">
${description ? `<meta property="og:description" content="${esc(strip(description))}">` : ''}
<meta property="og:image" content="${SITE_URL}assets/img/share.jpg">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="${SITE_URL}assets/img/share.jpg">
<link rel="preload" href="${rel(dir, 'assets/fonts/inter-latin.woff2')}" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${rel(dir, 'assets/css/site.css')}">
<script>(function(){var d=document.documentElement,q=/[?&]theme=(light|dark)/.exec(location.search);try{d.dataset.theme=q?q[1]:localStorage.getItem('mcq:v1:theme')==='light'?'light':'dark'}catch(e){}d.classList.add('js');try{localStorage.getItem('mcq:v1:sideClosed')==='1'&&d.classList.add('side-closed')}catch(e){}})();</script>
</head>
<body data-root="${rel(dir, '')}">
<a class="skip" href="#main">Skip to content</a>
${sprite()}
<div class="app${hasSide ? ' has-side' : ''}">
  <header class="site-head">
    ${hasSide ? `<button class="icon-btn menu-btn" id="menu-btn" type="button" aria-label="Open chapter menu" aria-controls="side" aria-expanded="false">${icon('menu')}</button>` : ''}
    <a class="brand" href="${rel(dir, '')}"><img class="brand-mark" src="${rel(dir, 'assets/img/brand.png')}" alt="" width="28" height="28"><span class="name">${SITE_NAME}</span></a>
    ${crumbsHtml(dir, crumbs)}
    <div class="head-right">
      <button class="search-btn" id="search-btn" type="button" data-search-open aria-haspopup="dialog" aria-keyshortcuts="/ Control+K">${icon('search')}<span class="lbl">Search</span><kbd>/</kbd></button>
      <button class="icon-btn sound-btn" id="sound-btn" type="button" aria-pressed="true" aria-label="Sound effects" title="Sound effects">${icon('sound', 'icon i-on')}${icon('mute', 'icon i-off')}</button>
      <div class="seg theme-seg" id="theme-seg" role="group" aria-label="Color theme">
        <button type="button" data-theme-set="dark" aria-pressed="true" aria-label="Dark mode">${icon('moon')}<span class="lbl">Dark</span></button>
        <button type="button" data-theme-set="light" aria-pressed="false" aria-label="Light mode">${icon('sun')}<span class="lbl">Light</span></button>
      </div>
    </div>
  </header>
  ${hasSide ? sidebar(dir, subject, chapter, activeSlug, activeTool) : ''}
  ${hasSide ? `<button class="side-toggle" id="side-toggle" type="button" aria-controls="side" aria-expanded="true" aria-label="Hide chapter menu" title="Hide chapter menu">${icon('chev-l')}</button>` : ''}
  <div class="main-col">
    <main id="main" tabindex="-1">${main}</main>
    <footer class="site-foot">
      <p>Facts and page numbers come only from <i>Essentials of Inorganic Medicinal Chemistry</i> by Tan and See (2017 updated edition). Mnemonics are study aids and are not from the book.</p>
      <p>Your progress is saved in this browser only. No account, no tracking.</p>
    </footer>
  </div>
</div>
${tabbar(dir, subject, chapter)}
${searchDialog()}
${hasSide ? chapterIndex(subject, chapter) : ''}
${data}
<script src="${rel(dir, 'assets/js/site.js')}" defer></script>
<script src="${rel(dir, 'assets/js/search.js')}" defer></script>
${scripts.map((s) => `<script src="${rel(dir, s)}" defer></script>`).join('\n')}
</body>
</html>
`;
}
