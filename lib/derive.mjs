import { unFx } from './formulas.mjs';
/*
 * Chapter material derived from the topic files, so it is never written twice:
 * exam traps (Watch Out items), book notes, the coverage checklist (every Full
 * Notes fact) and flashcards (Rapid Recall pairs plus key terms).
 */
import { walkBlocks } from './blocks.mjs';
import { noteLabel, pageNumbers, pageTag, strip } from './util.mjs';
import { hash } from './normalize.mjs';

const firstPage = (p) => (pageTag(p) ? 10000 : 0) + (pageNumbers(p)[0] ?? 0);

function allBlocks(t) {
  const out = [];
  walkBlocks(t.quick || [], (b) => out.push({ b, sec: null }));
  for (const sec of t.full || []) walkBlocks(sec.blocks || [], (b) => out.push({ b, sec }));
  return out;
}

/** Watch Out items across the chapter, each with its topic. */
export function traps(chapter) {
  const out = [];
  for (const t of chapter.topics)
    for (const { b } of allBlocks(t))
      if (b.type === 'watch') for (const i of b.items) out.push({ topic: t, html: typeof i === 'object' ? i.html : i, page: i.page });
  return out;
}

export function bookNotes(chapter) {
  const out = [];
  for (const t of chapter.topics) for (const { b } of allBlocks(t)) if (b.type === 'booknote') out.push({ topic: t, html: b.html, page: b.page, id: b.id });
  return out;
}

/** Every fact in Full Notes, in book-page order, with the anchor where it appears. */
export function coverage(chapter) {
  const out = [];
  let order = 0;
  const add = (t, sec, anchor, html, page) =>
    out.push({ id: hash(`${t.slug}|${strip(unFx(html))}`), topic: t, sec, anchor, text: strip(html), html, page: page ?? sec.page, order: order++ });
  for (const t of chapter.topics)
    for (const sec of t.full || [])
      walkBlocks(sec.blocks || [], (b) => {
        if (b.type === 'compound') for (const g of b.groups) for (const i of g.items || []) add(t, sec, g.id || sec.id, i.html ?? i, i.page);
        else if (b.type === 'flow') for (const s of b.steps) add(t, sec, b.id || sec.id, `${s.title}: ${s.text}`, b.page);
        else if (b.type === 'table') for (const r of b.rows) add(t, sec, b.id || sec.id, r.map((c) => (c && typeof c === 'object' ? c.html : c)).join(' · '), b.page);
        else if (b.type === 'text') add(t, sec, b.id || sec.id, b.html, b.page);
        else if (b.type === 'booknote') add(t, sec, b.id || sec.id, `${noteLabel()}: ${b.html}`, b.page);
      });
  return out.sort((a, b) => firstPage(a.page) - firstPage(b.page) || a.order - b.order);
}

/** Every page a page value covers: 102, [102, 104], '102–104' or '102, 104'. */
export function pagesOf(p) {
  if (p == null || p === '' || pageTag(p)) return [];
  const range = (a, b) => Array.from({ length: (b ?? a) - a + 1 }, (_, i) => a + i);
  if (Array.isArray(p)) return range(p[0], p[1]);
  const s = String(p);
  const n = pageNumbers(s);
  return /[–-]/.test(s) && !s.includes(',') ? range(n[0], n[1]) : n;
}

/** Printed pages in the chapter that no Full Notes section or fact cites. */
export function uncitedPages(chapter) {
  const cited = new Set();
  const mark = (p) => pagesOf(p).forEach((n) => cited.add(n));
  for (const t of chapter.topics) {
    for (const sec of t.full || []) {
      mark(sec.page);
      walkBlocks(sec.blocks || [], (b) => {
        mark(b.page);
        for (const g of b.groups || []) for (const i of g.items || []) if (i && i.page) mark(i.page);
      });
    }
  }
  const [lo, hi] = chapter.pages;
  const missing = [];
  for (let n = lo; n <= hi; n++) if (!cited.has(n) && !chapter.blankPages.includes(n)) missing.push(n);
  return missing;
}

/** Flashcards for one chapter: Rapid Recall pairs, then key terms. */
export function cards(subject, chapter) {
  const out = [];
  for (const t of chapter.topics)
    for (const [f, b, p] of t.rapid) out.push({ id: hash(`${subject.idPrefix || ''}${chapter.slug}|${strip(unFx(f))}`), ch: chapter.slug, f, b, p: String(p), t: `${t.number} ${strip(t.title)}`, u: `#${t.slug}` });
  for (const [f, b, p] of chapter.terms) out.push({ id: hash(`${subject.idPrefix || ''}${chapter.slug}|term|${strip(unFx(f))}`), ch: chapter.slug, f, b, p: String(p), t: 'Key term', u: '' });
  return out;
}
