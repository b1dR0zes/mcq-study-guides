/*
 * Content checks run on every build. Errors stop the build; warnings are printed.
 */
import { BLOCK_TYPES, VISUAL_TYPES, walkBlocks } from './blocks.mjs';
import { ART } from './figures.mjs';
import { ICON_NAMES } from './icons.mjs';
import { pageNumbers, pageTag, strip } from './util.mjs';
import { uncitedPages, cards } from './derive.mjs';
import { LEVELS } from './normalize.mjs';

const ID_RE = /^[a-z0-9][a-z0-9-]*$/;

export function validate(site) {
  const errors = [];
  const warnings = [];
  const questionIds = new Map();

  for (const s of site.subjects) {
    const where = `content/${s.slug}/subject.mjs`;
    for (const k of ['title', 'book', 'accent']) if (!s[k]) errors.push(`${where}: missing "${k}"`);
    for (const k of ['light', 'light2', 'lightSoft', 'dark', 'dark2', 'darkSoft']) if (s.accent && !s.accent[k]) errors.push(`${where}: accent.${k} missing`);

    for (const c of s.chapters) {
      const cw = `content/${s.slug}/${c.slug}/chapter.mjs`;
      if (!Number.isInteger(c.number)) errors.push(`${cw}: "number" must be an integer`);
      if (!c.title) errors.push(`${cw}: missing "title"`);
      if (!Array.isArray(c.pages) || c.pages.length !== 2) errors.push(`${cw}: "pages" must be [first, last]`);
      if (!c.intro?.html) errors.push(`${cw}: missing intro.html`);
      if (!Array.isArray(c.plan) || !c.plan.length) errors.push(`${cw}: "plan" must list the chapter's topics`);
      const [lo, hi] = c.pages || [0, 0];
      const inRange = (p, label) => {
        const tag = pageTag(p);
        if (tag) { if (!s.source?.tags?.[tag]) errors.push(`${label}: unknown source tag "${tag}"`); return; }
        for (const n of pageNumbers(p)) if (n < lo || n > hi) errors.push(`${label}: page ${n} is outside chapter ${c.number} (pp. ${lo}–${hi})`);
      };
      inRange(c.intro?.page, `${cw} intro`);
      for (const p of c.plan || []) {
        if (!ID_RE.test(p.slug || '')) errors.push(`${cw}: plan slug "${p.slug}" must be lowercase-with-dashes`);
        inRange(p.pages, `${cw} plan ${p.number}`);
      }

      for (const [i, r] of c.terms.entries()) {
        if (r.length !== 3) errors.push(`${cw}: term ${i + 1} must be [term, meaning, page]`);
        inRange(r[2], `${cw} term ${strip(r[0])}`);
      }
      for (const t of c.topics) {
        const tw = `content/${s.slug}/${c.slug}/topics/${t.file}`;
        const planned = (c.plan || []).find((p) => p.slug === t.slug);
        if (!planned) errors.push(`${tw}: slug "${t.slug}" is not in the chapter plan`);
        else if (planned.number !== t.number) errors.push(`${tw}: number ${t.number} differs from plan (${planned.number})`);
        for (const k of ['slug', 'number', 'title', 'pages', 'intro', 'quick', 'full', 'questions']) if (t[k] == null) errors.push(`${tw}: missing "${k}"`);
        inRange(t.pages, `${tw} pages`);
        inRange(t.intro?.page, `${tw} intro`);

        // Blocks
        const ids = new Set();
        const addId = (id, label) => {
          if (!id) return;
          if (!ID_RE.test(id)) errors.push(`${tw}: id "${id}" must be lowercase-with-dashes (${label})`);
          if (ids.has(id)) errors.push(`${tw}: duplicate id "${id}"`);
          ids.add(id);
        };
        let visuals = 0;
        const checkBlocks = (list, label) => {
          walkBlocks(list, (b) => {
            if (!BLOCK_TYPES.includes(b.type)) errors.push(`${tw}: unknown block type "${b.type}" in ${label}`);
            if (VISUAL_TYPES.has(b.type)) visuals++;
            if (b.type === 'diagram') { const art = ART[b.art]; if (!art) errors.push(`${tw}: diagram art "${b.art}" not in lib/figures.mjs`); else for (const k of Object.keys(art.pins)) if (!b.labels || !b.labels[k]) errors.push(`${tw}: diagram ${b.id} needs label "${k}"`); for (const k of [].concat(...(b.order || []).map((e) => [].concat(e)))) if (!b.labels || !b.labels[k]) errors.push(`${tw}: diagram ${b.id} order key "${k}" has no label`); }
            if (['table', 'figureGrid', 'figure', 'chips', 'numbers', 'diagram'].includes(b.type) && !b.id) errors.push(`${tw}: ${b.type} block in ${label} needs an "id"`);
            if (b.icon && !ICON_NAMES.includes(b.icon)) errors.push(`${tw}: unknown icon "${b.icon}"`);
            addId(b.id, label);
            for (const g of b.groups || []) addId(g.id, label);
            scanPages(b, (p) => inRange(p, `${tw} ${label} ${b.id || b.type}`));
            if (b.type === 'table') {
              for (const [i, row] of (b.rows || []).entries()) if (row.length !== b.columns.length) errors.push(`${tw}: table "${b.id}" row ${i + 1} has ${row.length} cells, expected ${b.columns.length}`);
            }
          });
        };
        checkBlocks(t.quick || [], 'Quick Review');
        for (const sec of t.full || []) {
          if (!sec.id) errors.push(`${tw}: Full Notes section "${strip(sec.title)}" needs an "id"`);
          addId(sec.id, 'Full Notes');
          inRange(sec.page, `${tw} Full Notes ${sec.id}`);
          checkBlocks(sec.blocks || [], `Full Notes ${sec.id}`);
        }
        if (!visuals) errors.push(`${tw}: topic needs at least one visual block`);
        t.anchors = ids;

        for (const [i, r] of t.rapid.entries()) {
          if (r.length !== 3) errors.push(`${tw}: rapid ${i + 1} must be [prompt, answer, page]`);
          inRange(r[2], `${tw} rapid ${i + 1}`);
        }
        if (!t.summary.length) warnings.push(`${tw}: no summary bullets`);
        // Questions
        if (!(t.questions || []).length) warnings.push(`${tw}: no practice questions yet`);
        for (const q of t.questions || []) {
          const qw = `${tw} question "${q.id}"`;
          if (!ID_RE.test(q.id || '')) errors.push(`${tw}: question id "${q.id}" must be lowercase-with-dashes`);
          if (questionIds.has(q.id)) errors.push(`${qw}: id already used in ${questionIds.get(q.id)}`);
          questionIds.set(q.id, tw);
          if (!LEVELS.includes(q.kind)) errors.push(`${qw}: level "${q.kind}" must be one of r, u, ap, an, sy, ev`);
          if (!q.text) errors.push(`${qw}: missing text`);
          if (!pageNumbers(q.page).length) errors.push(`${qw}: missing page`);
          inRange(q.page, qw);
          const opts = q.options || [];
          if (opts.length < 2) errors.push(`${qw}: needs at least 2 options`);
          if (opts.filter((o) => o.ok).length !== 1) errors.push(`${qw}: needs exactly one correct option`);
          const texts = new Set();
          for (const o of opts) {
            if (!o.t) errors.push(`${qw}: an option has no text`);
            if (!o.why) errors.push(`${qw}: option "${strip(o.t)}" has no explanation`);
            else if (!/\((pp?\.|[A-Za-z]+ (pp?\.|slides?)|slides?|pages?|[A-Za-z0-9. ]+ (pages?|slides?|Secs?\.|pp?\.)|Canvas Module) [0-9]/.test(o.why)) warnings.push(`${qw}: explanation for "${strip(o.t)}" cites no page`);
            if (texts.has(o.t)) errors.push(`${qw}: duplicate option "${strip(o.t)}"`);
            texts.add(o.t);
            if (/(all|none|both) of (the )?(above|these|options)|^both|^[a-d] and [a-d]$|^neither/i.test(strip(o.t))) errors.push(`${qw}: option "${strip(o.t)}" breaks when options are shuffled`);
          }
        }
      }
    }
  }
  for (const s of site.subjects) for (const row of (s.blueprint && s.blueprint.rows) || []) for (const from of row.from) {
    const [ch, ts] = from.split('/');
    const c = s.chapters.find((x) => x.slug === ch);
    if (!c || (ts && !c.topics.some((t) => t.slug === ts))) errors.push(`content/${s.slug}/subject.mjs: blueprint row "${row.label}" names "${from}", which does not exist`);
  }
  return { errors, warnings };
}

/** Questions in the bank for each blueprint cell (topic row x level), against the count the exam needs. */
export function blueprintGaps(site) {
  const out = [];
  for (const s of site.subjects) {
    if (!s.blueprint) continue;
    for (const row of s.blueprint.rows) {
      const qs = s.chapters.flatMap((c) => c.topics.filter((t) => row.from.some((f) => f === c.slug || f === c.slug + '/' + t.slug)).flatMap((t) => t.questions || []));
      LEVELS.forEach((lv, i) => {
        const need = row.n[i] || 0;
        const have = qs.filter((q) => q.kind === lv).length;
        if (have < need) out.push(`${s.slug}: ${row.label}, ${lv}: ${have} in bank, exam needs ${need}`);
      });
    }
  }
  return out;
}

/** Once every planned topic of a chapter exists, every printed page must be cited in Full Notes. */
export function completeness(site) {
  const out = [];
  for (const s of site.subjects)
    for (const c of s.chapters) {
      const ids = new Map();
      for (const k of cards(s, c)) {
        if (ids.has(k.id)) out.push(`content/${s.slug}/${c.slug}: flashcard "${strip(k.f)}" has the same id as "${strip(ids.get(k.id))}" (same front text)`);
        ids.set(k.id, k.f);
      }
      for (const t of c.topics) for (const sec of t.full || []) for (const b of sec.blocks || []) if (b.type === 'compound') for (const g of b.groups) {
        if ((g.items || []).length > 8) console.warn(`warning: ${c.slug}/${t.slug} group "${strip(g.label)}" has ${g.items.length} items (chunk to about 7)`);
        for (const i of g.items || []) { const n = (strip(i.html ?? i).match(/[.!?](s|$)/g) || []).length; if (n > 3) console.warn(`warning: ${c.slug}/${t.slug} item has ${n} sentences: ${strip(i.html ?? i).slice(0, 50)}`); }
      }
      if (c.topics.length < c.plan.length) continue;
      const qs = c.topics.flatMap((t) => t.questions || []);
      const [lo, hi] = c.number === 7 ? [25, 30] : [35, 45];
      if (qs.length < lo || qs.length > hi) console.warn(`warning: ${c.slug} has ${qs.length} questions (aim ${lo}–${hi})`);
      const miss = uncitedPages(c);
      if (miss.length) out.push(`content/${s.slug}/${c.slug}: pages not cited in any Full Notes: ${miss.join(', ')} (or list them in blankPages)`);
    }
  return out;
}

/** Find every "page" property inside a block (not inside nested group blocks, which are walked separately). */
function scanPages(b, fn) {
  if (b.page != null) fn(b.page);
  for (const key of ['items', 'notes', 'steps']) for (const x of b[key] || []) if (x && typeof x === 'object' && x.page != null) fn(x.page);
}
