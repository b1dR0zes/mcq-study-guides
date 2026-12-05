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

/** Book page label: 102 -> "p. 102", [102, 103] -> "pp. 102–103", "102, 104" -> "pp. 102, 104". */
export function pageLabel(p) {
  if (p == null || p === '') return '';
  if (Array.isArray(p)) return p[0] === p[1] ? `p. ${p[0]}` : `pp. ${p[0]}–${p[1]}`;
  const s = String(p);
  return /[,–-]/.test(s) ? `pp. ${s.replace('-', '–')}` : `p. ${s}`;
}

/** All page numbers mentioned by a page value, for range validation. */
export function pageNumbers(p) {
  if (p == null || p === '') return [];
  if (Array.isArray(p)) return p.map(Number);
  return String(p).split(/[^0-9]+/).filter(Boolean).map(Number);
}

/** Page-number chip. */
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
