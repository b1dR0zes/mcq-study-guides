/*
 * Search index, written to assets/search.json at build time and loaded by search.js on first use.
 * One entry per findable spot: each topic, each quick-review block, each Full Notes part, each flashcard.
 * Fields: k kind, t title, x plain text, u URL from the site root, c chapter label, s topic label, p page label.
 */
import { renderBlock, renderBlocks } from './blocks.mjs';
import { cards } from './derive.mjs';
import { pageLabel, setSource, strip } from './util.mjs';

const text = (html) =>
  String(html ?? '')
    .replace(/<div class="box-label">[\s\S]*?<\/div>|<button[\s\S]*?<\/button>|<svg[\s\S]*?<\/svg>|<span class="pg">[^<]*<\/span>|<figcaption[\s\S]*?<\/figcaption>/g, ' ')
    .replace(/<\/?(sub|sup|b|i|em|strong|a)(?=[\s>])[^>]*>/g, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"')
    .replace(/\s+/g, ' ')
    .replace(/\s+([,.;:)])/g, '$1')
    .trim();

export function searchIndex(site) {
  const out = [];
  const many = site.subjects.length > 1;
  for (const s of site.subjects) {
    setSource(s);
    for (const c of s.chapters) {
      const base = `${s.slug}/${c.slug}/`;
      const ch = `${many ? `${s.short || s.title} · ` : ''}Ch ${c.number}`;
      for (const t of c.topics) {
        const topic = `${t.number} ${strip(t.title)}`;
        const intro = typeof t.intro === 'object' && t.intro ? t.intro.html : t.intro;
        out.push({ k: 'topic', t: topic, x: text(intro), u: `${base}#${t.slug}`, c: ch, s: strip(c.title), p: pageLabel(t.pages) });
        for (const b of t.quick || []) {
          const x = text(renderBlock(b));
          if (!x) continue;
          out.push({ k: 'block', t: strip(b.title || b.label || topic), x, u: `${base}#${b.id ? `${t.slug}-${b.id}` : t.slug}`, c: ch, s: topic, p: pageLabel(b.page) });
        }
        for (const sec of t.full || []) out.push({ k: 'note', t: strip(sec.title), x: text(renderBlocks(sec.blocks)), u: `${base}#${t.slug}-${sec.id}`, c: ch, s: topic, p: pageLabel(sec.page) });
      }
      for (const card of cards(s, c)) out.push({ k: 'card', t: text(card.f), x: text(card.b), u: base + (card.u || ''), c: ch, s: card.t, p: pageLabel(card.p) });
    }
  }
  setSource(null);
  return out;
}
