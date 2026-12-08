/*
 * Block renderers. A topic's Quick Review and Full Notes are lists of typed blocks.
 * Content strings are trusted HTML written by the site author (<b>, <sub>, <i>).
 *
 * Hide and Recall: any element with class "rc" (wrapping a ".v" span) inside a
 * [data-recall-zone] is blanked when that zone has "recall-on". Tap to reveal.
 */
import { attr, esc, noteLabel, pg, srcNoun, strip } from './util.mjs';
import { icon } from './icons.mjs';
import { ART } from './figures.mjs';

/** Block types that count as a visual (every topic needs at least one). */
export const VISUAL_TYPES = new Set(['equations', 'table', 'figureGrid', 'figure', 'chips', 'numbers', 'flow', 'compound', 'elements', 'diagram', 'photos']);

function recallBtn(id, label = 'Hide answers') {
  return `<button class="btn btn-ghost btn-sm recall-btn" type="button" data-recall="${esc(id)}" data-label="${esc(label)}" aria-pressed="false">${icon('eye-off')}<span>${label}</span></button>`;
}

function rc(html, on = true) {
  return on ? `<span class="rc"><span class="v">${html}</span></span>` : html;
}

/** List item: 'html' or { html, page }. */
function liHtml(i) {
  return typeof i === 'object' && i ? `${i.html} ${pg(i.page)}` : i;
}

function cellHtml(cell) {
  return cell !== null && typeof cell === 'object' ? cell.html : String(cell ?? '');
}

/*
 * Chemical equations. Written as plain text: species joined by " + ", one arrow (" → ", " ⇌ ",
 * or " →Δ " for heating). States such as (aq) print small; a species never breaks across lines.
 */
const EQ_ARROW = /\s+(→Δ|→|⇌)\s+/;
function eqSide(s) {
  return s
    .split(/\s+\+\s+/)
    .map((x) => `<span class="sp">${x.replace(/\s*\((aq|s|l|g|org)\)/g, '<span class="st">($1)</span>')}</span>`)
    .join(' <span class="op">+</span> ');
}
function eqHtml(s) {
  const m = s.match(EQ_ARROW);
  if (!m) return eqSide(s);
  const arrow = m[1] === '→Δ'
    ? '<span class="op arr arr-d" aria-label="heated, gives"><span class="d" aria-hidden="true">Δ</span>⟶</span>'
    : `<span class="op arr">${m[1]}</span>`;
  return `${eqSide(s.slice(0, m.index))} ${arrow} ${rc(eqSide(s.slice(m.index + m[0].length)))}`;
}

const R = {
  text(b) {
    return `<p class="block-text"${attr('id', b.id)}>${b.html} ${pg(b.page)}</p>`;
  },

  /** Equations grouped by test: the equation, what it shows, its page, and a source note where the report is off. */
  equations(b) {
    const groups = b.groups
      .map(
        (g) => `<div class="eq-group">${g.label ? `<h4 class="eq-gl">${g.label}</h4>` : ''}<ul class="eqs">${g.rows
          .map(
            (r) => `<li class="eq-row"><div class="eq">${eqHtml(r.eq)}</div><div class="eq-meta">${r.what ? `<span>${r.what}</span>` : ''}${pg(r.page || g.page)}</div>${
              r.note ? `<p class="eq-note">${icon('book')}<span><b>${noteLabel()}.</b> ${r.note}</span></p>` : ''
            }</li>`
          )
          .join('')}</ul></div>`
      )
      .join('');
    return `<div class="block block-eqs" id="${esc(b.id)}" data-recall-zone>
  <div class="block-head"><h3>${b.title || 'Equations'}</h3>${recallBtn(b.id, 'Hide products')}</div>
  ${groups}
</div>`;
  },

  table(b) {
    const cols = b.columns;
    const hasRecall = cols.some((c) => c.recall);
    const head = `<thead><tr>${cols.map((c) => `<th scope="col">${c.label}</th>`).join('')}</tr></thead>`;
    const body = b.rows
      .map((row) => {
        const cells = row.map((cell, i) => {
          const c = cols[i] || {};
          const html = cellHtml(cell);
          const recall = c.recall && html && !(cell && cell.noRecall);
          const cls = [c.cls, recall ? 'rc' : ''].filter(Boolean).join(' ');
          const inner = recall ? `<span class="v">${html}</span>` : i === 0 ? html : `<span class="cv">${html}</span>`;
          if (i === 0) return `<th scope="row"${cls ? ` class="${cls}"` : ''}>${inner}</th>`;
          return `<td${cls ? ` class="${cls}"` : ''} data-label="${esc(strip(c.label))}">${inner}</td>`;
        });
        return `<tr>${cells.join('')}</tr>`;
      })
      .join('');
    return `<div class="block block-table" id="${esc(b.id)}"${hasRecall ? ' data-recall-zone' : ''}>
  <div class="block-head"><h${b.level || 3}>${b.title}</h${b.level || 3}>${hasRecall ? recallBtn(b.id) : ''}</div>
  <div class="table-wrap"><table class="t${b.stack === false ? '' : ' t-stack'}">${head}<tbody>${body}</tbody></table></div>
  ${b.caption ? `<p class="fig-cap">${b.caption}</p>` : ''}
</div>`;
  },

  /** A simple drawing with labels and leader lines. Labels come from content; shapes from lib/figures.mjs. */
  diagram(b) {
    const art = ART[b.art];
    const [w, h] = art.vb;
    const recall = b.recall !== false;
    const pct = (v, of) => `${((v / of) * 100).toFixed(2)}%`;
    const lines = Object.values(art.pins)
      .filter((p) => p.at)
      .map((p) => `<line class="dg-lead" x1="${p.at[0]}" y1="${p.at[1]}" x2="${p.to[0] + (p.align === 'l' ? -6 : p.align === 'r' ? 6 : 0)}" y2="${p.to[1]}"/><circle class="dg-dot" cx="${p.at[0]}" cy="${p.at[1]}" r="3.5"/>`)
      .join('');
    // Left/right labels anchor on their own edge; centered labels get a fixed box, so the drawing's edge never squeezes them.
    const place = (p) => {
      const L = (p.to[0] / w) * 100;
      if (p.align === 'c') { const W = p.w || 30; return `left:${(L - W / 2).toFixed(2)}%;width:${W}%`; }
      return `${p.align === 'r' ? `right:${(100 - L).toFixed(2)}%` : `left:${L.toFixed(2)}%`}${p.w ? `;max-width:${p.w}%` : ''}`;
    };
    // Layered drawings: b.order lists label keys from the outermost layer in (or innermost out, with orderFrom: 'inner').
    // An entry may be an array of keys that share one layer. Each gets a number badge, and a strip under the drawing reads the order.
    const rank = {};
    (b.order || []).forEach((e, i) => [].concat(e).forEach((k) => { rank[k] = i + 1; }));
    const badge = (k) => (rank[k] ? `<span class="dg-n" aria-hidden="true">${rank[k]}</span>` : '');
    const labels = Object.entries(art.pins)
      .map(([k, p]) => `<span class="dg-l dg-${p.align}${p.sub ? ' dg-sub' : ''}${rank[k] ? ' dg-has-n' : ''}" style="${place(p)};top:${pct(p.to[1], h)}">${badge(k)}${rc(b.labels[k], recall)}</span>`)
      .join('');
    const shortName = (k) => (b.orderNames && b.orderNames[k]) || (b.labels[k].match(/<b>(.*?)<\/b>/) || [])[1] || b.labels[k];
    const [first, last] = b.orderFrom === 'inner' ? ['Innermost', 'Outermost'] : ['Outermost', 'Innermost'];
    const order = b.order
      ? `<div class="dg-order"><ol aria-label="${esc(`${b.orderTitle ? `${strip(b.orderTitle)}, ` : ''}${first.toLowerCase()} to ${last.toLowerCase()}`)}">${b.order
          .map((e, i, all) => `<li>${i === 0 ? `<span class="dg-end">${b.orderTitle ? `${b.orderTitle}: ` : ''}${first}</span>` : ''}<span class="dg-n" aria-hidden="true">${i + 1}</span>${rc([].concat(e).map(shortName).join(' and '), recall)}${i === all.length - 1 ? `<span class="dg-end dg-last">${last}</span>` : ''}</li>`)
          .join('')}</ol></div>`
      : '';
    const alt = `${strip(b.title)}: ${Object.keys(art.pins).map((k) => `${rank[k] ? `${rank[k]}. ` : ''}${strip(b.labels[k])}`).join('; ')}`;
    return `<figure class="block panel diagram" id="${esc(b.id)}"${recall ? ' data-recall-zone' : ''}>
  <div class="box-label">${icon(b.icon || 'eye')}<span>${b.title}</span>${recall ? recallBtn(b.id, 'Hide labels') : ''}</div>
  <div class="dg-scroll"><div class="dg" style="aspect-ratio:${w} / ${h}"><svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(alt)}" focusable="false">${art.body}${lines}</svg>${labels}</div></div>
  ${order}<figcaption class="fig-cap">${b.caption || 'Simplified drawing'} ${pg(b.page)}</figcaption>
</figure>`;
  },

  /** A grid of small drawings with a label and a recall value under each (reflows on phones). */
  figureGrid(b) {
    const recall = b.recall !== false;
    const items = b.items
      .map(
        (it) => `<div class="fitem"><span class="fsvg" aria-hidden="true">${it.svg}</span><span class="g">${it.label}</span>${
          it.value ? `<span class="c">${rc(it.value, recall)}</span>` : ''
        }</div>`
      )
      .join('');
    return `<figure class="block panel" id="${esc(b.id)}"${recall ? ' data-recall-zone' : ''}>
  <div class="box-label">${icon(b.icon || 'layers')}<span>${b.title}</span>${b.page ? pg(b.page) : ''}${recall ? recallBtn(b.id, b.recallLabel || 'Hide labels') : ''}</div>
  <div class="fgrid${b.big ? ' fgrid-lg' : ''}" style="--cols:${b.cols || b.items.length}">${items}</div>
  ${b.caption ? `<figcaption class="fig-cap">${b.caption}</figcaption>` : ''}
</figure>`;
  },

  /** Generic drawn figure: raw SVG or HTML. Labels marked class="rc" (with a .v child) join Hide and Recall. */
  figure(b) {
    const recall = /class="[^"]*\brc\b/.test(b.html);
    return `<figure class="block panel" id="${esc(b.id)}"${recall ? ' data-recall-zone' : ''}>
  <div class="box-label">${icon(b.icon || 'layers')}<span>${b.title}</span>${recall ? recallBtn(b.id, 'Hide labels') : ''}</div>
  <div class="fig-body"${b.alt ? ` role="img" aria-label="${esc(b.alt)}"` : ''}>${b.html}</div>
  ${b.caption ? `<figcaption class="fig-cap">${b.caption}</figcaption>` : ''}
</figure>`;
  },

  /** Real photos (only where a plant must be recognized). Files live in src/assets/img/; all are cropped 4:3. */
  photos(b) {
    const items = b.items
      .map((it) => `<figure class="ph"><img src="@root/assets/img/${esc(it.src)}" alt="${esc(it.alt || strip(it.name))}" width="480" height="360" loading="lazy" decoding="async"><figcaption><b>${it.name}</b>${it.sci ? ` <i>${it.sci}</i>` : ''}${it.note ? `<span>${it.note}</span>` : ''}</figcaption></figure>`)
      .join('');
    return `<figure class="block panel photos" id="${esc(b.id)}">
  <div class="box-label">${icon(b.icon || 'eye')}<span>${b.title}</span>${b.page ? pg(b.page) : ''}</div>
  <div class="ph-grid">${items}</div>
  ${b.caption ? `<figcaption class="fig-cap">${b.caption}</figcaption>` : ''}
</figure>`;
  },

  chips(b) {
    const groups = b.groups
      .map(
        (g) => `<div class="chip-group"><div class="cg-label">${g.label}</div><div class="chips">${g.chips
          .map((c) => `<span class="chip${g.filled ? ' on' : ''}">${c.html}${c.note ? `<small>${c.note}</small>` : ''}</span>`)
          .join('')}</div></div>`
      )
      .join('');
    const notes = (b.notes || []).map((n) => `<p class="small${n.muted ? ' muted' : ''}">${n.html} ${pg(n.page)}</p>`).join('');
    return `<div class="block panel" id="${esc(b.id)}">
  <div class="box-label">${icon(b.icon || 'layers')}<span>${b.title}</span></div>
  <div class="chip-groups">${groups}</div>
  ${notes ? `<div class="chip-notes">${notes}</div>` : ''}
</div>`;
  },

  /** Element tiles: [atomic number, symbol, name, role]. Roles join Hide and Recall. */
  elements(b) {
    const tiles = b.items
      .map(([z, sym, name, role]) => `<li class="el"><span class="el-z">${z}</span><span class="el-sym">${sym}</span><span class="el-nm">${name}</span>${role ? `<span class="el-role">${rc(role)}</span>` : ''}</li>`)
      .join('');
    return `<figure class="block panel" id="${esc(b.id)}" data-recall-zone>
  <div class="box-label">${icon(b.icon || 'layers')}<span>${b.title}</span>${b.page ? pg(b.page) : ''}${recallBtn(b.id, 'Hide roles')}</div>
  <ol class="els" role="list">${tiles}</ol>
  ${b.caption ? `<figcaption class="fig-cap">${b.caption}</figcaption>` : ''}
</figure>`;
  },

  numbers(b) {
    const tiles = b.items
      .map((t) => `<li class="tile"><div class="n">${rc(t.n)}</div><div class="l">${t.label}</div>${pg(t.page)}</li>`)
      .join('');
    return `<div class="block" id="${esc(b.id)}" data-recall-zone>
  <div class="block-head"><h3>${b.title || 'Key numbers'}</h3>${recallBtn(b.id, 'Hide numbers')}</div>
  <ul class="tiles" role="list">${tiles}</ul>
</div>`;
  },

  hook(b) {
    return `<aside class="block hook"${attr('id', b.id)}>
  <div class="box-label">${icon('bulb')}<span>${b.title || 'Memory hook'}</span><span class="aside">Study aid · not from ${srcNoun()}</span></div>
  ${b.items ? `<ul>${b.items.map((i) => `<li>${i}</li>`).join('')}</ul>` : ''}${b.html ? `<p>${b.html}</p>` : ''}
</aside>`;
  },

  watch(b) {
    return `<aside class="block watch"${attr('id', b.id)}>
  <div class="box-label">${icon('alert')}<span>${b.title || 'Watch out'}</span></div>
  ${b.items.map((i) => `<p>${liHtml(i)}</p>`).join('')}
</aside>`;
  },

  /** A suspected error in the book: the book's wording stays; the note gives the evidence. */
  booknote(b) {
    return `<aside class="block watch booknote"${attr('id', b.id)}>
  <div class="box-label">${icon('book')}<span>${noteLabel()}</span></div>
  <p>${b.html} ${pg(b.page)}</p>
</aside>`;
  },

  flow(b) {
    return `<div class="block block-flow"${attr('id', b.id)}>
  ${b.title ? `<div class="flow-title">${icon('flow')}<span>${b.title}</span> ${pg(b.page)}</div>` : ''}
  <ol class="flow">${b.steps.map((s) => `<li><b>${s.title}</b>${s.text}</li>`).join('')}</ol>
</div>`;
  },

  compound(b) {
    const groups = b.groups
      .map(
        (g) => `<div class="grp-wrap"${attr('id', g.id)}><div class="grp">${g.label}</div>${
          g.items && g.items.length ? `<ul>${g.items.map((i) => `<li>${liHtml(i)}</li>`).join('')}</ul>` : ''
        }${g.blocks ? renderBlocks(g.blocks) : ''}</div>`
      )
      .join('');
    return `<div class="cc"${attr('id', b.id)}>
  <div class="cc-head"><span class="cc-name">${b.name}</span>${b.formula ? `<span class="cc-formula">${b.formula}</span>` : ''}${
      b.official ? `<span class="cc-off">${b.official}</span>` : ''
    }${pg(b.page)}</div>
  ${b.synonyms ? `<div class="cc-syn"><span class="sr-only">Synonyms: </span>${b.synonyms}</div>` : b.noSynonyms ? `<div class="cc-syn">${b.noSynonyms}</div>` : ''}
  ${groups}
  ${(b.tags || []).length ? `<div class="cc-tags">${b.tags.map((t) => `<span class="tag">${t}</span>`).join('')}</div>` : ''}
</div>`;
  }
};

export const BLOCK_TYPES = Object.keys(R);

export function renderBlock(b) {
  const f = R[b.type];
  if (!f) throw new Error(`Unknown block type "${b.type}"`);
  return f(b);
}

export function renderBlocks(list = []) {
  return list.map(renderBlock).join('\n');
}

/** Walk blocks (including compound groups) depth-first. */
export function walkBlocks(list = [], fn) {
  for (const b of list) {
    fn(b);
    if (b.type === 'compound') for (const g of b.groups || []) if (g.blocks) walkBlocks(g.blocks, fn);
  }
}
