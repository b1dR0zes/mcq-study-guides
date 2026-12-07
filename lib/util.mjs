import path from 'node:path';

/** Escape plain text for HTML. Content strings are trusted HTML and are NOT escaped. */
export function esc(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/** Remove tags, for <title> and aria labels. */
export function strip(html) {
  return String(html ?? '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
}

/*
 * The subject being rendered sets how its sources are cited (see "source" in subject.mjs).
 * A textbook cites "p. 102"; lecture slides cite "slide 12". A page value may carry a tag for a
 * second source, e.g. 'fruits:88' or 'guide:6', which prints with that source's words.
 */
let SRC = null;
export function setSource(subject) {
  SRC = (subject && subject.source) || null;
}
const TAG = /^([a-z]+):s*/i;
/** The tag of a tagged page value ('fruits:88' -> 'fruits'), else null. */
export function pageTag(p) {
  const m = typeof p === 'string' ? TAG.exec(p) : null;
  return m ? m[1].toLowerCase() : null;
}
const words = (tag) => (tag && SRC && SRC.tags && SRC.tags[tag]) || (SRC ? [SRC.one, SRC.many] : ['p.', 'pp.']);
/** What the facts come from, for wording such as "not from the book". */
export const srcNoun = () => (SRC ? SRC.noun : 'the book');
/** Label for a suspected source error. */
export const noteLabel = () => (SRC ? SRC.note : 'Book note');
/** Column header for page numbers. */
export const pageWord = () => (SRC ? SRC.col : 'Page');

/** Page label: 102 -> "p. 102", [102, 103] -> "pp. 102–103", "102, 104" -> "pp. 102, 104"; slides: "slide 12". */
export function pageLabel(p) {
  if (p == null || p === '') return '';
  if (Array.isArray(p)) { const [one, many] = words(null); return p[0] === p[1] ? `${one} ${p[0]}` : `${many} ${p[0]}–${p[1]}`; }
  const tag = pageTag(p);
  const [one, many] = words(tag);
  const s = String(p).replace(TAG, '');
  return /[,–-]/.test(s) ? `${many} ${s.replace('-', '–')}` : `${one} ${s}`;
}
/** Range label with its source word in front: "Book pp. 95–100" or "Slides 1–51". */
export function pageRef(p) {
  const l = pageLabel(p);
  return SRC ? l.charAt(0).toUpperCase() + l.slice(1) : `Book ${l}`;
}

/** All page numbers mentioned by a page value, for range validation. */
export function pageNumbers(p) {
  if (p == null || p === '') return [];
  if (Array.isArray(p)) return p.map(Number);
  return String(p).split(/[^0-9]+/).filter(Boolean).map(Number);
}

/** Page-number chip. */
/** Page cell text for a source column: tagged values ('six:6') print in full, plain numbers stay bare. */
export function pgCell(p) {
  return typeof p === 'string' && p.includes(':') ? pageLabel(p) : String(p);
}

export function pg(p) {
  const l = pageLabel(p);
  return l ? `<span class="pg">${l}</span>` : '';
}

/**
 * Relative URL between two site directories (posix, '' = site root).
 * Links stay relative so the site works under any base path (GitHub Pages serves /<repo>/).
 */
export function rel(fromDir, to) {
  const r = path.posix.relative('/' + (fromDir || ''), '/' + (to || ''));
  if (!r) return './';
  const isFile = /\.[a-z0-9]+$/i.test(to);
  return isFile ? r : r + '/';
}

export function attr(name, value) {
  return value == null || value === false ? '' : ` ${name}="${esc(value)}"`;
}
