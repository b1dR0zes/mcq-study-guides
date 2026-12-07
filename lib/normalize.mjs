/*
 * Turns compact content shorthand into the full shapes the renderers use.
 * Runs on load, before validation.
 *
 * Questions:   ['id', 'r'|'u'|'a', page, 'text', ['correct', 'why'], ['wrong', 'why'], ...]
 *              (first option is the correct one; options are shuffled on screen)
 * Full Notes:  { id, title, formula, page, official, syn, noSyn, tags, groups: [[label, items, blocks?], ...], blocks? }
 *              becomes one compound card (plus any extra blocks after it).
 *              An item can be 'text' or ['text', page].
 * Rapid:       [[prompt, answer, page], ...]   Terms: [[term, definition, page], ...]
 */
import { strip } from './util.mjs';

/* Question levels follow the exam's table of specifications (Bloom): r remembering, u understanding, ap applying,
 * an analyzing, sy synthesis, ev evaluating. */
export const KIND = { r: 'remember', u: 'understand', ap: 'apply', an: 'analyze', sy: 'synthesize', ev: 'evaluate', recall: 'remember' };
export const LEVELS = ['remember', 'understand', 'apply', 'analyze', 'synthesize', 'evaluate'];
export const LEVEL_NAMES = { remember: 'Remembering', understand: 'Understanding', apply: 'Applying', analyze: 'Analyzing', synthesize: 'Synthesis', evaluate: 'Evaluating' };
export const slug = (s) => strip(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/** Short stable hash (FNV-1a) for ids of derived items such as flashcards. */
export function hash(s) {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 0x01000193);
  return (h >>> 0).toString(36);
}

function question(q) {
  if (!Array.isArray(q)) return { ...q, kind: KIND[q.kind] || q.kind };
  const [id, k, page, text, ...opts] = q;
  return { id, kind: KIND[k] || k, page, text, options: opts.map(([t, why], i) => ({ t, why, ok: i === 0 })) };
}

function item(x) {
  return Array.isArray(x) ? { html: x[0], page: x[1] } : x;
}

function section(sec) {
  if (!sec.groups) return sec;
  const card = {
    type: 'compound',
    id: `${sec.id}-card`,
    name: sec.name || strip(sec.title).replace(/\s+(USP|NF|BP).*$/, ''),
    formula: sec.formula,
    official: sec.official,
    page: sec.page,
    synonyms: sec.syn,
    noSynonyms: sec.noSyn,
    tags: sec.tags,
    groups: sec.groups.map(([label, items, blocks]) => ({
      id: `${sec.id}-${slug(label)}`,
      label,
      items: (items || []).map(item),
      blocks
    }))
  };
  return { id: sec.id, title: sec.title, formula: sec.formula, page: sec.page, blocks: [card, ...(sec.blocks || [])] };
}

export function normalizeTopic(t) {
  t.questions = (t.questions || []).map(question);
  t.full = (t.full || []).map(section);
  t.summary = t.summary || [];
  t.rapid = t.rapid || [];
  return t;
}

export function normalizeChapter(c) {
  c.objectives = c.objectives || [];
  c.terms = c.terms || [];
  c.blankPages = c.blankPages || [];
  c.overview = c.overview || null;
  return c;
}
