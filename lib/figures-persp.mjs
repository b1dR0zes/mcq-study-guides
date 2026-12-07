/*
 * Perspectives in Pharmacy drawings for the "diagram" block (same rules as lib/figures.mjs:
 * shapes here, every word in the topic file). Also exports small line icons for figureGrid blocks.
 * Colours come from the pi-* and dg-* classes in site.css, with light and dark values.
 */

const r1 = (v) => +v.toFixed(1);
const pol = (cx, cy, r, deg) => [r1(cx + r * Math.cos((deg * Math.PI) / 180)), r1(cy + r * Math.sin((deg * Math.PI) / 180))];
// Arrow head (triangle) at (x2, y2), pointing from (x1, y1).
const head = (x1, y1, x2, y2) => {
  const deg = ((Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI).toFixed(1);
  return `<polygon class="dg-head" points="${x2},${y2} ${x2 - 13},${y2 - 7} ${x2 - 13},${y2 + 7}" transform="rotate(${deg} ${x2} ${y2})"/>`;
};
// Arc along a circle from angle a to angle b (degrees, clockwise), with a head at the end.
const arc = (cx, cy, r, a, b) => {
  const [x1, y1] = pol(cx, cy, r, a);
  const [x2, y2] = pol(cx, cy, r, b);
  const [xp, yp] = pol(cx, cy, r, b - 4);
  return `<path class="dg-arrow" d="M${x1},${y1} A${r},${r} 0 0 1 ${xp},${yp}"/>${head(xp, yp, x2, y2)}`;
};
const box = (x, y, w, h, cls = 'dg-box') => `<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="14"/>`;
const line = (x1, y1, x2, y2) => `<line class="dg-arrow" x1="${x1}" y1="${y1}" x2="${x2 - (x2 > x1 ? 10 : x2 < x1 ? -10 : 0)}" y2="${y2 - (y2 > y1 ? 10 : y2 < y1 ? -10 : 0)}"/>${head(x1, y1, x2, y2)}`;

/* A cycle of n boxes around a centre box. */
function cycle(n, { w = 600, h = 470, r = 165, bw = 170, bh = 70, cw = 170, start = -90 } = {}) {
  const cx = w / 2, cy = h / 2;
  const angs = Array.from({ length: n }, (_, i) => start + (360 / n) * i);
  const g = 30;
  let body = arcs();
  function arcs() {
    let o = `<circle class="dg-edge" cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke-dasharray="3 6"/>`;
    for (const a of angs) o += arc(cx, cy, r, a + g, a + 360 / n - g);
    return o;
  }
  body += box(cx - cw / 2, cy - 46, cw, 92, 'dg-cell');
  for (const a of angs) { const [x, y] = pol(cx, cy, r, a); body += box(x - bw / 2, y - bh / 2, bw, bh); }
  const pins = { centre: { at: null, to: [cx, cy], align: 'c', w: (cw / w) * 100 - 2 } };
  angs.forEach((a, i) => { const [x, y] = pol(cx, cy, r, a); pins[`s${i + 1}`] = { at: null, to: [x, y], align: 'c', w: (bw / w) * 100 - 2 }; });
  return { vb: [w, h], body, pins };
}

/* Seven-pointed star with a label at each point. */
function star7() {
  const cx = 300, cy = 250, R = 150, ri = 62;
  const pts = [];
  for (let i = 0; i < 14; i++) pts.push(pol(cx, cy, i % 2 ? ri : R, -90 + (360 / 14) * i).join(','));
  let body = `<polygon class="dg-cell" points="${pts.join(' ')}"/>`;
  const pins = {};
  for (let i = 0; i < 7; i++) {
    const a = -90 + (360 / 7) * i;
    const tip = pol(cx, cy, R, a);
    body += `<circle class="dg-head" cx="${tip[0]}" cy="${tip[1]}" r="6"/>`;
    const [lx, ly] = pol(cx, cy, R + 34, a);
    const align = Math.abs(lx - cx) < 20 ? 'c' : lx > cx ? 'l' : 'r';
    pins[`p${i + 1}`] = { at: null, to: [align === 'l' ? lx - 4 : align === 'r' ? lx + 4 : lx, ly], align, w: align === 'c' ? 34 : 30 };
  }
  pins.centre = { at: null, to: [cx, cy], align: 'c', w: 18 };
  return { vb: [600, 470], body, pins };
}

/* Two boxes joined by arrows both ways, with a centre label. */
function twoWay() {
  const body = `${box(16, 40, 210, 190)}${box(374, 40, 210, 190)}<circle class="dg-cell" cx="300" cy="135" r="62"/>`
    + `<path class="dg-arrow" d="M150,36 Q300,-10 440,30"/>${head(420, 22, 446, 34)}`
    + `<path class="dg-arrow" d="M450,234 Q300,280 160,240"/>${head(180, 248, 154, 236)}`;
  return {
    vb: [600, 270],
    body,
    pins: {
      left: { at: null, to: [121, 135], align: 'c', w: 32 },
      right: { at: null, to: [479, 135], align: 'c', w: 32 },
      centre: { at: null, to: [300, 135], align: 'c', w: 19 }
    }
  };
}

/* Concentric rings, innermost first, with a label column on the right (MTM framework). */
function rings() {
  const cx = 200, cy = 235, radii = [58, 96, 132, 168, 204];
  let body = '';
  for (let i = radii.length - 1; i >= 0; i--) body += `<circle class="${i % 2 ? 'dg-box' : 'dg-cell'}" cx="${cx}" cy="${cy}" r="${radii[i]}"/>`;
  const pts = [[cx, cy], pol(cx, cy, 77, -50), pol(cx, cy, 114, -22), pol(cx, cy, 150, 5), pol(cx, cy, 186, 28)];
  const ys = [40, 112, 180, 275, 400];
  const pins = {};
  pts.forEach((at, i) => { pins[`r${i + 1}`] = { at, to: [432, ys[i]], align: 'l', w: 32 }; });
  return { vb: [640, 470], body, pins };
}

/* Horizontal timeline bar: segments [label key, years] with a scale (drug development). */
function timeline(segs, total, { w = 640, h = 230 } = {}) {
  const x0 = 30, x1 = w - 30, y = 120, sc = (x1 - x0) / total;
  let body = `<line class="dg-axis" x1="${x0}" y1="${y + 40}" x2="${x1}" y2="${y + 40}"/>`;
  for (let t = 0; t <= total; t += 1) body += `<line class="dg-axis" x1="${r1(x0 + t * sc)}" y1="${y + 36}" x2="${r1(x0 + t * sc)}" y2="${y + 44}"/>`;
  const pins = {};
  let x = x0;
  segs.forEach(([k, yrs], i) => {
    const ww = yrs * sc;
    body += `<rect class="dg-cell" x="${r1(x)}" y="${y - 30}" width="${r1(ww)}" height="56" rx="8"/>`;
    pins[k] = { at: null, to: [r1(x + ww / 2), y - 62], align: 'c', w: Math.max(16, (ww / w) * 100) };
    x += ww;
  });
  pins.scale = { at: null, to: [(x0 + x1) / 2, y + 74], align: 'c', w: 70, sub: true };
  return { vb: [w, h], body, pins };
}

export const PER = {
  pcare: cycle(4, { w: 660, h: 452, r: 185 }),
  scipra: twoWay(),
  sevenstar: star7(),
  mtm: rings(),
  ddtime: timeline([['pre', 6.5], ['clin', 7], ['rev', 1.5]], 15)
};

/* ---------- Small line icons for figureGrid (viewBox 0 0 100 110) ---------- */
const I = (body) => `<svg viewBox="0 0 100 110" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
const F = 'pi-f', L = 'pi-l', S = 'pi-s', A = 'pi-a';
const cross = (x, y, s) => `<path class="${A}" d="M${x - s / 6},${y - s / 2} h${s / 3} v${s / 3} h${s / 3} v${s / 3} h-${s / 3} v${s / 3} h-${s / 3} v-${s / 3} h-${s / 3} v-${s / 3} h${s / 3} Z"/>`;
const person = (x, y, s = 1) => `<circle class="${F}" cx="${x}" cy="${y}" r="${9 * s}"/><path class="${F}" d="M${x - 15 * s},${y + 34 * s} Q${x - 15 * s},${y + 13 * s} ${x},${y + 13 * s} Q${x + 15 * s},${y + 13 * s} ${x + 15 * s},${y + 34 * s} Z"/>`;

export const PICON = {
  // Symbols and general
  mortar: I(`<path class="${L}" d="M58,12 L40,58"/><path class="${F}" d="M14,52 L86,52 Q84,92 50,94 Q16,92 14,52 Z"/><rect class="${S}" x="34" y="94" width="32" height="8" rx="3"/>`),
  rx: I(`<rect class="${S}" x="14" y="8" width="72" height="94" rx="8"/><path class="${L}" d="M32,30 L32,76 M32,30 L50,30 Q62,30 62,42 Q62,54 50,54 L32,54 M44,54 L68,84 M68,62 L48,84"/>`),
  hygieia: I(`<path class="${F}" d="M22,44 L78,44 Q76,72 50,74 Q24,72 22,44 Z"/><path class="${L}" d="M50,74 L50,92 M34,96 L66,96"/><path class="${L}" d="M44,92 Q20,86 30,64 Q40,48 58,54 Q72,58 66,36 Q62,22 48,20" style="stroke:var(--accent)"/><circle class="${A}" cx="46" cy="19" r="5"/>`),
  law: I(`<path class="${L}" d="M50,12 L50,92 M22,30 L78,30 M30,96 L70,96"/><path class="${L}" d="M22,30 L10,62 M22,30 L34,62 M78,30 L66,62 M78,30 L90,62"/><path class="${F}" d="M8,62 L36,62 Q34,76 22,76 Q10,76 8,62 Z M64,62 L92,62 Q90,76 78,76 Q66,76 64,62 Z"/>`),
  book: I(`<path class="${F}" d="M50,22 Q34,12 12,16 L12,90 Q34,86 50,96 Z"/><path class="${S}" d="M50,22 Q66,12 88,16 L88,90 Q66,86 50,96 Z"/><path class="${L}" d="M60,36 L78,32 M60,50 L78,46 M60,64 L78,60"/>`),
  doc: I(`<path class="${S}" d="M20,8 L64,8 L82,26 L82,102 L20,102 Z"/><path class="${L}" d="M64,8 L64,26 L82,26 M32,44 L70,44 M32,58 L70,58 M32,72 L58,72"/><circle class="${F}" cx="64" cy="86" r="10"/>`),
  cert: I(`<rect class="${S}" x="8" y="18" width="84" height="62" rx="6"/><path class="${L}" d="M22,36 L78,36 M22,50 L60,50"/><circle class="${F}" cx="70" cy="76" r="14"/><path class="${A}" d="M62,86 L58,104 L68,98 L72,104 L74,88 Z"/>`),
  card: I(`<rect class="${F}" x="8" y="24" width="84" height="58" rx="8"/><circle class="${S}" cx="30" cy="50" r="10"/><path class="${L}" d="M18,72 Q30,58 42,72 M52,42 L82,42 M52,56 L76,56 M52,68 L70,68"/>`),
  exam: I(`<rect class="${S}" x="18" y="10" width="64" height="92" rx="6"/><path class="${L}" d="M30,32 l6,6 l10,-12 M54,34 L72,34 M30,58 l6,6 l10,-12 M54,60 L72,60 M30,84 L46,84 M54,84 L72,84"/>`),
  people: I(`${person(30, 30, 0.9)}${person(70, 30, 0.9)}${person(50, 56, 1.1)}`),
  person: I(`${person(50, 30, 1.5)}`),
  heart: I(`<path class="${F}" d="M50,92 L14,54 Q2,38 14,24 Q30,10 50,32 Q70,10 86,24 Q98,38 86,54 Z"/><path class="${L}" d="M26,52 L40,52 L46,40 L54,66 L60,52 L74,52" style="stroke:var(--accent)"/>`),
  handshake: I(`<path class="${F}" d="M6,46 L26,34 L50,44 L74,34 L94,46 L94,64 L74,76 L50,88 L26,76 L6,64 Z"/><path class="${L}" d="M34,58 L48,70 M42,52 L56,64 M50,46 L64,58 M26,34 L50,56"/>`),
  globe: I(`<circle class="${F}" cx="50" cy="56" r="40"/><path class="${L}" d="M10,56 L90,56 M50,16 Q24,56 50,96 Q76,56 50,16 M18,34 L82,34 M18,78 L82,78"/>`),
  star: I(`<path class="${F}" d="M50,8 L61,40 L95,40 L68,60 L78,94 L50,74 L22,94 L32,60 L5,40 L39,40 Z"/>`),
  chart: I(`<path class="${L}" d="M12,10 L12,98 L94,98"/><rect class="${F}" x="22" y="64" width="14" height="30"/><rect class="${F}" x="44" y="44" width="14" height="50"/><rect class="${F}" x="66" y="24" width="14" height="70"/>`),
  coin: I(`<ellipse class="${F}" cx="50" cy="78" rx="34" ry="12"/><ellipse class="${F}" cx="50" cy="62" rx="34" ry="12"/><ellipse class="${F}" cx="50" cy="46" rx="34" ry="12"/><path class="${L}" d="M44,40 Q50,36 56,40 M44,52 Q50,56 56,52 M50,34 L50,58"/>`),
  shield: I(`<path class="${F}" d="M50,8 L88,22 Q88,74 50,102 Q12,74 12,22 Z"/><path class="${L}" d="M32,56 L46,70 L70,42"/>`),
  bulb: I(`<path class="${F}" d="M50,8 Q82,8 82,40 Q82,58 66,70 L66,82 L34,82 L34,70 Q18,58 18,40 Q18,8 50,8 Z"/><path class="${L}" d="M38,92 L62,92 M42,102 L58,102"/>`),
  chat: I(`<path class="${F}" d="M8,14 L78,14 Q86,14 86,22 L86,62 Q86,70 78,70 L40,70 L20,90 L22,70 L16,70 Q8,70 8,62 Z"/><path class="${L}" d="M24,34 L70,34 M24,50 L56,50"/>`),
  team: I(`${person(22, 34, 0.8)}${person(50, 26, 1)}${person(78, 34, 0.8)}<path class="${L}" d="M10,96 L90,96"/>`),
  grad: I(`<path class="${F}" d="M50,18 L96,40 L50,62 L4,40 Z"/><path class="${L}" d="M24,50 L24,76 Q50,92 76,76 L76,50 M90,44 L90,74"/>`),
  microscope: I(`<path class="${F}" d="M40,10 L56,10 L60,52 L44,52 Z"/><path class="${L}" d="M52,52 L52,62 M66,40 Q84,56 74,80 L40,80 M20,96 L84,96 M40,80 L40,96"/><circle class="${S}" cx="52" cy="66" r="6"/>`),
  flask: I(`<path class="${F}" d="M38,10 L62,10 L62,40 L88,92 Q90,100 80,100 L20,100 Q10,100 12,92 L38,40 Z"/><path class="${L}" d="M32,10 L68,10 M24,74 L76,74"/>`),
  // Settings
  store: I(`<path class="${F}" d="M8,36 L16,12 L84,12 L92,36 Z"/><rect class="${S}" x="14" y="36" width="72" height="64"/><rect class="${F}" x="26" y="58" width="20" height="42"/><rect class="${S}" x="54" y="50" width="22" height="20"/>${cross(65, 60, 14)}`),
  hospital: I(`<rect class="${S}" x="14" y="26" width="72" height="76"/><rect class="${F}" x="40" y="72" width="20" height="30"/><path class="${L}" d="M22,44 L32,44 M68,44 L78,44 M22,58 L32,58 M68,58 L78,58"/>${cross(50, 46, 26)}`),
  factory: I(`<path class="${F}" d="M8,100 L8,54 L32,40 L32,54 L56,40 L56,54 L80,40 L80,20 L92,20 L92,100 Z"/><path class="${L}" d="M20,72 L30,72 M44,72 L54,72 M68,72 L78,72"/>`),
  school: I(`<path class="${F}" d="M8,40 L50,12 L92,40 Z"/><rect class="${S}" x="14" y="40" width="72" height="60"/><path class="${L}" d="M28,50 L28,90 M50,50 L50,90 M72,50 L72,90 M8,100 L92,100"/>`),
  govt: I(`<path class="${F}" d="M6,36 L50,10 L94,36 Z"/><path class="${L}" d="M18,44 L18,88 M38,44 L38,88 M62,44 L62,88 M82,44 L82,88 M8,96 L92,96 M12,40 L88,40"/>`),
  office: I(`<rect class="${S}" x="20" y="10" width="60" height="92"/><path class="${L}" d="M32,26 L42,26 M58,26 L68,26 M32,42 L42,42 M58,42 L68,42 M32,58 L42,58 M58,58 L68,58"/><rect class="${F}" x="42" y="76" width="16" height="26"/>`),
  truck: I(`<rect class="${F}" x="6" y="30" width="56" height="44"/><path class="${S}" d="M62,46 L82,46 L94,62 L94,74 L62,74 Z"/><circle class="${S}" cx="24" cy="80" r="9"/><circle class="${S}" cx="78" cy="80" r="9"/>`),
  megaphone: I(`<path class="${F}" d="M14,42 L46,42 L84,18 L84,94 L46,70 L14,70 Z"/><path class="${L}" d="M28,70 L34,96 L46,96 L42,70"/>`),
  // Dosage forms
  powder: I(`<path class="${F}" d="M10,92 Q50,40 90,92 Z"/><circle class="${A}" cx="30" cy="40" r="3"/><circle class="${A}" cx="50" cy="30" r="3"/><circle class="${A}" cx="70" cy="42" r="3"/><circle class="${A}" cx="42" cy="52" r="2.5"/><circle class="${A}" cx="60" cy="54" r="2.5"/>`),
  capsule: I(`<g transform="rotate(-35 50 56)"><path class="${F}" d="M50,30 L30,30 Q8,30 8,56 Q8,82 30,82 L50,82 Z"/><path class="${S}" d="M50,30 L70,30 Q92,30 92,56 Q92,82 70,82 L50,82 Z"/></g>`),
  tablet: I(`<ellipse class="${F}" cx="50" cy="62" rx="40" ry="16"/><ellipse class="${S}" cx="50" cy="50" rx="40" ry="16"/><path class="${L}" d="M30,50 L70,50"/>`),
  supp: I(`<path class="${F}" d="M30,100 L30,44 Q30,8 50,8 Q70,8 70,44 L70,100 Z"/>`),
  stick: I(`<rect class="${S}" x="34" y="44" width="32" height="58" rx="4"/><path class="${F}" d="M38,44 L38,18 Q50,6 62,18 L62,44 Z"/>`),
  tube: I(`<path class="${F}" d="M22,12 L78,12 L70,82 L30,82 Z"/><rect class="${S}" x="38" y="82" width="24" height="18" rx="3"/><path class="${L}" d="M22,24 L78,24"/>`),
  patch: I(`<rect class="${F}" x="12" y="24" width="76" height="64" rx="16"/><rect class="${S}" x="30" y="40" width="40" height="32" rx="6"/>`),
  bottle: I(`<rect class="${S}" x="38" y="6" width="24" height="16" rx="3"/><path class="${F}" d="M30,22 L70,22 L70,36 Q84,42 84,58 L84,98 Q84,104 78,104 L22,104 Q16,104 16,98 L16,58 Q16,42 30,36 Z"/><path class="${L}" d="M16,66 L84,66"/>`),
  drop: I(`<path class="${F}" d="M50,10 Q84,56 80,74 Q76,100 50,100 Q24,100 20,74 Q16,56 50,10 Z"/>`),
  syringe: I(`<g transform="rotate(-40 50 56)"><rect class="${F}" x="30" y="40" width="44" height="22" rx="3"/><path class="${L}" d="M74,51 L96,51 M22,40 L22,62 M8,51 L30,51 M40,40 L40,48 M52,40 L52,48 M64,40 L64,48"/></g>`),
  vial: I(`<rect class="${S}" x="34" y="6" width="32" height="14" rx="3"/><path class="${F}" d="M38,20 L62,20 L62,30 Q78,34 78,48 L78,96 Q78,104 70,104 L30,104 Q22,104 22,96 L22,48 Q22,34 38,30 Z"/>`),
  atom: I(`<ellipse class="${L}" cx="50" cy="56" rx="42" ry="16"/><ellipse class="${L}" cx="50" cy="56" rx="42" ry="16" transform="rotate(60 50 56)"/><ellipse class="${L}" cx="50" cy="56" rx="42" ry="16" transform="rotate(-60 50 56)"/><circle class="${A}" cx="50" cy="56" r="8"/>`),
  dna: I(`<path class="${L}" d="M30,8 Q70,32 30,56 Q-2,78 30,102 M70,8 Q30,32 70,56 Q102,78 70,102" style="stroke:var(--accent)"/><path class="${L}" d="M38,20 L62,20 M40,44 L60,44 M38,68 L62,68 M40,92 L60,92"/>`),
  target: I(`<circle class="${S}" cx="50" cy="56" r="42"/><circle class="${F}" cx="50" cy="56" r="28"/><circle class="${S}" cx="50" cy="56" r="14"/><circle class="${A}" cx="50" cy="56" r="5"/>`),
  plant: I(`<path class="${L}" d="M50,100 L50,30"/><path class="${F}" d="M50,60 Q20,58 14,30 Q42,30 50,60 Z M50,44 Q80,42 86,14 Q58,14 50,44 Z"/><path class="${S}" d="M30,100 L70,100 L66,84 L34,84 Z"/>`),
  animal: I(`<ellipse class="${F}" cx="50" cy="60" rx="34" ry="20"/><circle class="${F}" cx="84" cy="40" r="12"/><path class="${L}" d="M28,78 L26,100 M42,80 L42,100 M60,80 L60,100 M72,78 L74,100 M16,56 Q4,60 8,72"/>`)
};
