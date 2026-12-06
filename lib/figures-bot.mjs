/*
 * Botany drawings for the "diagram" block (same rules as lib/figures.mjs: shapes here, every word in the topic file).
 * Plant colours use the pl-* classes in site.css, with light and dark values.
 * Also exports small icons (SVG strings) for figureGrid blocks.
 */

// Arrow head (triangle) pointing along a line, in a given class.
const head = (x1, y1, x2, y2, cls = 'pl-whead') => {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const deg = ((a * 180) / Math.PI).toFixed(1);
  return `<polygon class="${cls}" points="${x2},${y2} ${x2 - 12},${y2 - 7} ${x2 - 12},${y2 + 7}" transform="rotate(${deg} ${x2} ${y2})"/>`;
};
// Polyline arrow in a class, head on the last segment.
const parr = (pts, cls = 'pl-water', hcls = 'pl-whead') => {
  const p = pts.map((q) => q.join(',')).join(' ');
  const [a, b] = [pts[pts.length - 2], pts[pts.length - 1]];
  const ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
  const end = [b[0] - 9 * Math.cos(ang), b[1] - 9 * Math.sin(ang)];
  const body = pts.slice(0, -1).concat([end]).map((q) => q.map((v) => +v.toFixed(1)).join(',')).join(' ');
  return `<polyline class="${cls}" points="${body}"/>${head(a[0], a[1], b[0], b[1], hcls)}`;
};
const ring = (cx, cy, r, cls) => `<circle class="${cls}" cx="${cx}" cy="${cy}" r="${r}"/>`;
const pol = (cx, cy, r, deg) => [+(cx + r * Math.cos((deg * Math.PI) / 180)).toFixed(1), +(cy + r * Math.sin((deg * Math.PI) / 180)).toFixed(1)];
const leaf = (x, y, rx, ry, rot) => `<ellipse class="pl-leaf" cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(${rot} ${x} ${y})"/>`;

// Dicot root stele: X-shaped xylem with phloem between the arms.
const xStar = (cx, cy, L, W) => {
  const h = W / 2;
  return `<path class="pl-xylem" d="M${cx - h},${cy - L} L${cx + h},${cy - L} L${cx + h},${cy - h} L${cx + L},${cy - h} L${cx + L},${cy + h} L${cx + h},${cy + h} L${cx + h},${cy + L} L${cx - h},${cy + L} L${cx - h},${cy + h} L${cx - L},${cy + h} L${cx - L},${cy - h} L${cx - h},${cy - h} Z"/>`;
};
const phl4 = (cx, cy, r, s) => [45, 135, 225, 315].map((d) => { const [x, y] = pol(cx, cy, r, d); return `<circle class="pl-phloem" cx="${x}" cy="${y}" r="${s}"/>`; }).join('');
const cells = (cx, cy, r0, r1, n, s) => {
  let o = '';
  for (let r = r0; r <= r1; r += s * 2.1) { const k = Math.floor((2 * Math.PI * r) / (s * 2.2)); for (let i = 0; i < k; i++) { const [x, y] = pol(cx, cy, r, (360 / k) * i + (r % 7) * 9); o += `<circle class="pl-ring" cx="${x}" cy="${y}" r="${s}"/>`; } }
  return o;
};

export const BOT = {
  /* ---------- Roots ---------- */
  rootjobs: {
    vb: [640, 300],
    body: `<rect class="pl-soil" x="20" y="118" width="600" height="172" rx="12"/>
  <line class="pl-out" x1="20" y1="118" x2="620" y2="118"/>
  <path class="pl-stemline" d="M320,118 L320,40"/>${leaf(292, 58, 30, 11, -28)}${leaf(348, 74, 30, 11, 28)}
  <path class="pl-rootline" d="M318,165 Q285,180 250,205 M322,175 Q360,195 392,218 M318,215 Q295,232 268,252 M322,226 Q350,240 378,258"/>
  <path class="pl-hair" d="M262,198 l-6,-10 M256,203 l-9,-6 M250,208 l-10,-2 M248,214 l-9,4 M388,214 l4,-10 M394,220 l9,-6 M376,254 l9,-7 M382,259 l10,0"/>
  <path class="pl-root" d="M300,118 Q304,190 320,285 Q336,190 340,118 Z"/>
  <line class="pl-water" x1="320" y1="250" x2="320" y2="146"/>${head(320, 160, 320, 136)}`,
    pins: {
      anchor: { at: [378, 258], to: [430, 262], align: 'l' },
      absorb: { at: [250, 210], to: [205, 200], align: 'r' },
      store: { at: [332, 150], to: [430, 150], align: 'l' },
      conduct: { at: [320, 228], to: [205, 262], align: 'r' }
    }
  },

  roottip: {
    vb: [640, 300],
    body: (() => {
      let hairs = '';
      for (let x = 56; x <= 236; x += 18) hairs += `<path class="pl-hair" d="M${x},116 q-4,-18 2,-36 M${x + 8},184 q4,18 -2,36"/>`;
      let el = '';
      for (let x = 262; x < 410; x += 30) el += `<line class="pl-ring" x1="${x}" y1="118" x2="${x}" y2="182"/>`;
      el += `<line class="pl-ring" x1="250" y1="139" x2="410" y2="139"/><line class="pl-ring" x1="250" y1="161" x2="410" y2="161"/>`;
      let dv = '';
      for (let x = 414; x < 486; x += 9) dv += `<line class="pl-ring" x1="${x}" y1="120" x2="${x}" y2="180"/>`;
      for (let y = 128; y < 180; y += 9) dv += `<line class="pl-ring" x1="410" y1="${y}" x2="488" y2="${y}"/>`;
      return `<path class="pl-root" d="M40,116 L488,116 Q522,120 536,150 Q522,180 488,184 L40,184 Z"/>${hairs}${el}${dv}
  <path class="dg-cell" d="M488,110 Q556,110 580,150 Q556,190 488,190 Q510,150 488,110 Z"/>
  <circle class="pl-ovule" cx="548" cy="140" r="3.5"/><circle class="pl-ovule" cx="556" cy="152" r="3.5"/><circle class="pl-ovule" cx="545" cy="160" r="3.5"/><circle class="pl-ovule" cx="535" cy="148" r="3.5"/>
  <path class="dg-brace" d="M44,72 L44,62 L246,62 L246,72 M252,72 L252,62 L406,62 L406,72 M412,72 L412,62 L486,62 L486,72"/>`;
    })(),
    pins: {
      mat: { at: null, to: [145, 36], align: 'c', w: 32 },
      elong: { at: null, to: [329, 36], align: 'c', w: 24 },
      div: { at: null, to: [449, 30], align: 'c', w: 16 },
      hairs: { at: [148, 214], to: [148, 262], align: 'c', w: 32 },
      colum: { at: [546, 150], to: [430, 262], align: 'c', w: 28 },
      cap: { at: [570, 172], to: [590, 228], align: 'c', w: 14 }
    }
  },

  meristems: {
    vb: [640, 320],
    body: `<rect class="pl-soil" x="60" y="286" width="300" height="26" rx="8"/>
  <rect class="pl-stem" x="186" y="44" width="28" height="246" rx="6"/>
  ${leaf(150, 120, 38, 12, -20)}${leaf(250, 200, 38, 12, 20)}${leaf(150, 260, 30, 10, -15)}
  <path class="pl-ovule" d="M186,58 Q186,30 200,26 Q214,30 214,58 Z"/>
  <rect class="pl-ovule" x="186" y="128" width="28" height="9"/><rect class="pl-ovule" x="186" y="208" width="28" height="9"/>
  <line class="pl-cam" x1="192" y1="226" x2="192" y2="284"/><line class="pl-cam" x1="208" y1="226" x2="208" y2="284"/>
  <path class="dg-brace" d="M226,140 L238,140 L238,206 L226,206"/>`,
    pins: {
      apical: { at: [206, 40], to: [300, 40], align: 'l', w: 48 },
      inter: { at: [214, 132], to: [300, 118], align: 'l', w: 48 },
      len: { at: [238, 172], to: [300, 172], align: 'l', w: 48, sub: true },
      lateral: { at: [208, 256], to: [300, 254], align: 'l', w: 48 }
    }
  },

  rootcs: {
    vb: [640, 380],
    body: `${ring(210, 190, 152, 'pl-cortex')}${cells(210, 190, 82, 138, 0, 9)}
  ${ring(210, 190, 150, 'pl-out')}
  <path class="pl-rootline" d="M83,112 Q60,92 30,74" style="stroke-width:5"/>
  ${ring(210, 190, 70, 'pl-pith')}${ring(210, 190, 71, 'pl-endo')}${ring(210, 190, 61, 'pl-ring')}
  ${xStar(210, 190, 52, 20)}${phl4(210, 190, 38, 11)}`,
    pins: {
      hair: { at: [40, 80], to: [14, 34], align: 'l' },
      epi: { at: [342, 115], to: [420, 56], align: 'l' },
      cortex: { at: [318, 171], to: [420, 120], align: 'l' },
      endo: { at: [279, 202], to: [420, 184], align: 'l' },
      peri: { at: [258, 228], to: [420, 244], align: 'l' },
      xylem: { at: [258, 190], to: [420, 300], align: 'l' },
      phloem: { at: [237, 217], to: [420, 352], align: 'l' }
    }
  },

  rootmd: {
    vb: [640, 310],
    body: `${ring(160, 150, 108, 'pl-cortex')}${ring(160, 150, 52, 'pl-pith')}${ring(160, 150, 53, 'pl-endo')}${xStar(160, 150, 40, 16)}${phl4(160, 150, 30, 9)}
  ${ring(480, 150, 108, 'pl-cortex')}${ring(480, 150, 76, 'pl-pith')}${ring(480, 150, 77, 'pl-endo')}
  ${Array.from({ length: 10 }, (_, i) => { const [x, y] = pol(480, 150, 58, i * 36); const [a, b] = pol(480, 150, 58, i * 36 + 18); return `<circle class="pl-xylem" cx="${x}" cy="${y}" r="9"/><circle class="pl-phloem" cx="${a}" cy="${b}" r="6"/>`; }).join('')}
  ${ring(480, 150, 40, 'pl-pith')}`,
    pins: {
      dicot: { at: null, to: [160, 22], align: 'c', w: 40 },
      dx: { at: [160, 150], to: [160, 282], align: 'c', w: 44 },
      mono: { at: null, to: [480, 22], align: 'c', w: 40 },
      mp: { at: [480, 150], to: [480, 282], align: 'c', w: 44 }
    }
  },

  routes: {
    vb: [640, 270],
    body: `<rect class="pl-root" x="40" y="70" width="80" height="100" rx="10"/><path class="pl-rootline" d="M40,120 L8,120" style="stroke-width:6"/>
  <rect class="pl-cortex" x="128" y="70" width="80" height="100" rx="10"/><rect class="pl-cortex" x="216" y="70" width="80" height="100" rx="10"/>
  <rect class="pl-cortex" x="304" y="70" width="80" height="100" rx="10" style="stroke-width:3"/>
  <rect class="pl-pith" x="392" y="70" width="80" height="100" rx="10"/>
  <rect class="pl-xylem" x="480" y="60" width="130" height="120" rx="14"/>
  <rect class="dg-poison" x="298" y="56" width="12" height="26" rx="3"/><rect class="dg-poison" x="298" y="158" width="12" height="26" rx="3"/>
  <path class="pl-water-d" d="M14,64 L290,64"/>${head(280, 64, 296, 64)}
  ${parr([[304, 64], [330, 64], [338, 92]])}
  ${parr([[14, 120], [520, 120]])}`,
    pins: {
      apo: { at: null, to: [160, 30], align: 'c', w: 46 },
      strip: { at: [304, 60], to: [470, 30], align: 'c', w: 36 },
      epi: { at: null, to: [80, 200], align: 'c', w: 15 },
      cortex: { at: null, to: [212, 200], align: 'c', w: 26 },
      endo: { at: null, to: [344, 200], align: 'c', w: 15 },
      peri: { at: null, to: [432, 200], align: 'c', w: 15 },
      xylem: { at: null, to: [545, 200], align: 'c', w: 20 },
      sym: { at: null, to: [320, 246], align: 'c', w: 80, sub: true }
    }
  }
};

/* ---------- Small icons for figureGrid (viewBox 0 0 100 110) ---------- */
const I = (body) => `<svg viewBox="0 0 100 110" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
const soil = '<rect class="pl-soil" x="4" y="34" width="92" height="74" rx="8"/><line class="pl-out" x1="4" y1="34" x2="96" y2="34"/>';
const sprout = '<path class="pl-stemline" d="M50,34 L50,10" style="stroke-width:4"/><ellipse class="pl-leaf" cx="40" cy="14" rx="11" ry="5" transform="rotate(-25 40 14)"/><ellipse class="pl-leaf" cx="60" cy="18" rx="11" ry="5" transform="rotate(25 60 18)"/>';
export const ICON = {
  taproot: I(`${soil}${sprout}<path class="pl-rootline" d="M50,55 L34,66 M50,64 L66,74 M50,78 L38,88 M50,86 L62,94"/><path class="pl-root" d="M44,34 Q46,70 50,104 Q54,70 56,34 Z"/>`),
  fibrous: I(`${soil}${sprout}<path class="pl-rootline" d="M50,34 Q30,60 18,92 M50,34 Q38,66 34,100 M50,34 Q48,70 50,104 M50,34 Q60,66 66,100 M50,34 Q70,60 82,92 M50,34 Q24,50 10,66 M50,34 Q76,50 90,66" style="stroke-width:2.2"/>`),
  adventitious: I(`<rect class="pl-soil" x="4" y="80" width="92" height="28" rx="8"/><line class="pl-out" x1="4" y1="80" x2="96" y2="80"/><rect class="pl-stem" x="44" y="6" width="12" height="76" rx="4"/><path class="pl-rootline" d="M44,40 Q22,52 18,82 M56,40 Q78,52 82,82 M44,58 Q32,66 30,82 M56,58 Q68,66 70,82 M48,82 L44,100 M52,82 L58,100"/>`),
  storage: I(`<path class="pl-leaf" d="M50,30 Q36,8 30,4 M50,30 Q50,6 50,2 M50,30 Q64,8 70,4" style="fill:none;stroke-width:4"/><path class="pl-root" d="M34,30 Q50,26 66,30 Q62,70 50,106 Q38,70 34,30 Z"/><path class="pl-out" d="M40,48 l6,2 M58,62 l-6,2 M44,78 l5,1"/>`),
  tuber: I(`<path class="pl-rootline" d="M50,8 L50,30"/><ellipse class="pl-root" cx="32" cy="66" rx="14" ry="30" transform="rotate(18 32 66)"/><ellipse class="pl-root" cx="54" cy="72" rx="15" ry="32"/><ellipse class="pl-root" cx="75" cy="62" rx="12" ry="26" transform="rotate(-20 75 62)"/><path class="pl-rootline" d="M50,30 L36,40 M50,30 L54,42 M50,30 L70,38" style="stroke-width:2"/>`),
  aerial: I(`<rect class="pl-stem" x="42" y="40" width="16" height="30" rx="5"/><ellipse class="pl-leaf" cx="28" cy="34" rx="22" ry="8" transform="rotate(-20 28 34)"/><ellipse class="pl-leaf" cx="72" cy="30" rx="22" ry="8" transform="rotate(20 72 30)"/><path class="pl-rootline" d="M44,66 Q30,84 20,104 M50,70 Q50,88 46,106 M56,66 Q72,82 84,100 M46,60 Q26,62 12,76" style="stroke-width:3.5"/>`),
  prop: I(`<rect class="pl-soil" x="4" y="84" width="92" height="24" rx="8"/><rect class="pl-cork" x="44" y="4" width="12" height="82" rx="4"/><path class="pl-rootline" d="M46,30 Q14,40 10,86 M54,30 Q86,40 90,86 M46,46 Q26,56 24,86 M54,46 Q74,56 76,86 M48,62 Q38,70 38,86 M52,62 Q62,70 62,86" style="stroke-width:3"/>`),
  pneumato: I(`<rect class="pl-soil" x="4" y="62" width="92" height="46" rx="8"/><line class="pl-out" x1="4" y1="62" x2="96" y2="62"/><path class="pl-rootline" d="M8,84 L92,84" style="stroke-width:4"/><path class="pl-root" d="M16,84 L19,40 L22,84 Z M34,84 L37,32 L40,84 Z M52,84 L55,44 L58,84 Z M70,84 L73,30 L76,84 Z M86,84 L88,46 L90,84 Z"/>`),
  buttress: I(`<rect class="pl-soil" x="4" y="92" width="92" height="16" rx="6"/><path class="pl-cork" d="M40,4 L60,4 L62,70 Q70,84 96,94 L4,94 Q30,84 38,70 Z"/><path class="pl-out" d="M50,70 L50,94 M44,76 L26,94 M56,76 L74,94"/>`)
};
