/*
 * Botany drawings for the "diagram" block (same rules as lib/figures.mjs: shapes here, every word in the topic file).
 * Plant colours use the pl-* classes in site.css, with light and dark values.
 * Also exports small icons (SVG strings) for figureGrid blocks.
 */
import { FLR, FICON } from './figures-flr.mjs';
import { FRU, FRICON } from './figures-fruit.mjs';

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
// Ring segment (annular sector) from radius r0 to r1, angle a0 to a1 in degrees (0 = right, clockwise).
const sector = (cx, cy, r0, r1, a0, a1, cls) => {
  const [x1, y1] = pol(cx, cy, r1, a0), [x2, y2] = pol(cx, cy, r1, a1), [x3, y3] = pol(cx, cy, r0, a1), [x4, y4] = pol(cx, cy, r0, a0);
  const big = a1 - a0 > 180 ? 1 : 0;
  return `<path class="${cls}" d="M${x1},${y1} A${r1},${r1} 0 ${big} 1 ${x2},${y2} L${x3},${y3} A${r0},${r0} 0 ${big} 0 ${x4},${y4} Z"/>`;
};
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
      epi: { at: pol(210, 190, 150, -35), to: [420, 56], align: 'l' },
      cortex: { at: pol(210, 190, 110, -15), to: [420, 120], align: 'l' },
      endo: { at: pol(210, 190, 71, 5), to: [420, 184], align: 'l' },
      peri: { at: pol(210, 190, 65, 20), to: [420, 244], align: 'l' },
      phloem: { at: [237, 217], to: [420, 300], align: 'l' },
      xylem: { at: [212, 236], to: [420, 352], align: 'l' }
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
  },

  /* ---------- Stems ---------- */
  shoot: {
    vb: [640, 360],
    body: `<rect class="pl-stem" x="300" y="36" width="20" height="310" rx="6"/>
  <rect class="pl-cork" x="300" y="250" width="20" height="96" rx="4"/>
  <path class="pl-leaf" d="M310,30 Q296,46 300,60 L320,60 Q324,46 310,30 Z" style="fill:var(--pl-ovule)"/>
  <path class="pl-stemline" d="M310,100 L250,84" style="stroke-width:3"/>${leaf(222, 78, 34, 11, -12)}
  <path class="pl-stemline" d="M310,170 L370,154" style="stroke-width:3"/>${leaf(398, 148, 34, 11, -12)}
  <circle class="pl-ovule" cx="296" cy="96" r="6"/><circle class="pl-ovule" cx="324" cy="166" r="6"/>
  <path class="pl-cork" d="M320,226 q12,4 12,12 q-12,4 -12,0 Z"/>
  <ellipse class="pl-pith" cx="306" cy="282" rx="3" ry="6"/><ellipse class="pl-pith" cx="314" cy="304" rx="3" ry="6"/><ellipse class="pl-pith" cx="306" cy="326" rx="3" ry="6"/>
  <path class="dg-brace" d="M276,102 L268,102 L268,168 L276,168"/>`,
    pins: {
      apical: { at: [310, 40], to: [400, 40], align: 'l' },
      node: { at: [302, 102], to: [150, 120], align: 'r' },
      axil: { at: [294, 92], to: [150, 40], align: 'r' },
      inter: { at: [268, 136], to: [150, 180], align: 'r' },
      axil2: { at: [328, 168], to: [450, 196], align: 'l', sub: true },
      scar: { at: [330, 232], to: [400, 240], align: 'l' },
      lent: { at: [316, 304], to: [400, 306], align: 'l' }
    }
  },

  stemcs: {
    vb: [640, 320],
    body: (() => {
      const bundle = (x, y, r, rot) => `<g transform="rotate(${rot} ${x} ${y})"><ellipse class="pl-phloem" cx="${x}" cy="${y - r * 0.45}" rx="${r * 0.8}" ry="${r * 0.55}"/><ellipse class="pl-xylem" cx="${x}" cy="${y + r * 0.35}" rx="${r * 0.8}" ry="${r * 0.6}"/></g>`;
      let ringB = '';
      for (let i = 0; i < 10; i++) { const [x, y] = pol(160, 160, 72, i * 36); ringB += bundle(x, y, 13, i * 36 + 90); }
      let sc = '';
      const pts = [[480,92],[452,118],[510,116],[430,152],[468,150],[530,150],[492,176],[450,192],[520,196],[476,214],[440,226],[506,232],[478,250],[548,180],[412,186],[540,120],[420,120],[470,120],[500,92],[456,250]];
      for (const [x, y] of pts) sc += bundle(x, y, 8, 0);
      return `${ring(160, 160, 120, 'pl-cortex')}${ring(160, 160, 120, 'pl-out')}${ring(160, 160, 56, 'pl-pith')}${ringB}
  ${ring(480, 160, 120, 'pl-pith')}${ring(480, 160, 120, 'pl-out')}${sc}`;
    })(),
    pins: {
      eu: { at: null, to: [160, 18], align: 'c', w: 40 },
      ring: { at: [232, 160], to: [160, 300], align: 'c', w: 44 },
      pith: { at: [160, 160], to: [20, 64], align: 'l', w: 12 },
      cortex: { at: [262, 100], to: [300, 50], align: 'c', w: 12 },
      mono: { at: null, to: [480, 18], align: 'c', w: 40 },
      sc: { at: [506, 232], to: [480, 300], align: 'c', w: 44 }
    }
  },

  bundle: {
    vb: [640, 300],
    body: (() => {
      let par = '';
      for (const [x, y] of [[150,60],[150,250],[110,150],[490,60],[490,250],[530,150],[130,100],[130,205],[510,100],[510,205]]) par += `<circle class="pl-pith" cx="${x}" cy="${y}" r="22"/>`;
      return `${par}<path class="pl-leaf" d="M200,40 Q320,0 440,40 L430,70 Q320,40 210,70 Z" style="fill:var(--pl-cork)"/>
  <path class="pl-phloem" d="M210,72 Q320,42 430,72 L420,130 Q320,112 220,130 Z"/>
  ${[[260,124],[300,118],[340,118],[380,124]].map(([x, y]) => `<circle class="pl-pith" cx="${x}" cy="${y - 26}" r="9"/>`).join('')}
  <circle class="pl-xylem" cx="270" cy="190" r="30"/><circle class="pl-xylem" cx="370" cy="190" r="30"/>
  <circle class="pl-xylem" cx="320" cy="170" r="12"/><circle class="pl-xylem" cx="320" cy="200" r="12"/><circle class="pl-xylem" cx="320" cy="230" r="12"/>
  <path class="pl-out" d="M200,40 Q320,0 440,40 Q470,150 430,240 Q320,290 210,240 Q170,150 200,40 Z"/>`;
    })(),
    pins: {
      fib: { at: [320, 28], to: [520, 20], align: 'l', w: 22 },
      phl: { at: [400, 96], to: [560, 80], align: 'l', w: 13 },
      ves: { at: [370, 190], to: [560, 180], align: 'l', w: 13 },
      tra: { at: [320, 230], to: [400, 284], align: 'l', w: 30 },
      par: { at: [130, 205], to: [20, 280], align: 'l', w: 24 }
    }
  },

  woody: {
    vb: [640, 380],
    body: (() => {
      // Bands from the outside in: cork 150-136, cork cambium (dashed) 136, phelloderm 136-124, secondary phloem 124-108,
      // vascular cambium (dashed) 108, secondary xylem 108-24 with growth-ring lines at 84 and 56, pith inside 24.
      const C = [230, 190];
      let rays = '';
      for (let i = 0; i < 12; i++) { const [a, b] = pol(...C, 24, i * 30 + 8); const [c, d] = pol(...C, 122, i * 30 + 8); rays += `<line class="pl-ray" x1="${a}" y1="${b}" x2="${c}" y2="${d}"/>`; }
      return `${ring(...C, 150, 'pl-cork')}${ring(...C, 136, 'pl-cortex')}${ring(...C, 124, 'pl-phloem')}${ring(...C, 108, 'pl-xylem')}
  ${ring(...C, 84, 'pl-gring')}${ring(...C, 56, 'pl-gring')}
  ${ring(...C, 24, 'pl-pith')}${rays}${ring(...C, 108, 'pl-cam')}${ring(...C, 136, 'pl-cam')}`;
    })(),
    pins: {
      cork: { at: pol(230, 190, 143, -58), to: [410, 30], align: 'l', w: 35 },
      cc: { at: pol(230, 190, 136, -42), to: [410, 80], align: 'l', w: 35 },
      pd: { at: pol(230, 190, 130, -27), to: [410, 128], align: 'l', w: 35 },
      ph: { at: pol(230, 190, 116, -11), to: [410, 176], align: 'l', w: 35 },
      vc: { at: pol(230, 190, 108, 4), to: [410, 224], align: 'l', w: 35 },
      xy: { at: pol(230, 190, 96, 19), to: [410, 276], align: 'l', w: 35 },
      pith: { at: [230, 190], to: [410, 344], align: 'l', w: 35 },
      grow: { at: pol(230, 190, 84, -140), to: [96, 26], align: 'r', w: 15 },
      ray: { at: pol(230, 190, 70, 128), to: [96, 356], align: 'r', w: 15 }
    }
  },

  woodyyoung: {
    vb: [640, 400],
    body: (() => {
      // Slide 34 order from the outside in: cork 150-140, cork cambium (dashed) 140, cortex 140-112, primary phloem 112-102,
      // secondary phloem 102-88, vascular cambium (dashed) 88, secondary xylem 88-72, primary xylem 72-50; pith and rays pale.
      const C = [230, 200];
      let b = '';
      for (let k = 0; k < 8; k++) {
        const a0 = -40 + 45 * k, a1 = -4 + 45 * k;
        b += sector(...C, 102, 112, a0, a1, 'pl-phloem1') + sector(...C, 88, 102, a0, a1, 'pl-phloem') + sector(...C, 72, 88, a0, a1, 'pl-xylem') + sector(...C, 50, 72, a0 + 6, a1 - 6, 'pl-xylem1');
      }
      return `${ring(...C, 150, 'pl-cork')}${ring(...C, 140, 'pl-cortex')}${ring(...C, 112, 'pl-pith')}${b}${ring(...C, 88, 'pl-cam')}${ring(...C, 140, 'pl-cam')}`;
    })(),
    pins: {
      cork: { at: pol(230, 200, 145, -64), to: [410, 22], align: 'l', w: 35 },
      cc: { at: pol(230, 200, 140, -54), to: [410, 62], align: 'l', w: 35 },
      cortex: { at: pol(230, 200, 126, -43), to: [410, 102], align: 'l', w: 35 },
      pp: { at: pol(230, 200, 107, -31), to: [410, 142], align: 'l', w: 35 },
      sp: { at: pol(230, 200, 95, -19), to: [410, 182], align: 'l', w: 35 },
      vc: { at: pol(230, 200, 88, -6), to: [410, 222], align: 'l', w: 35 },
      sx: { at: pol(230, 200, 80, 10), to: [410, 262], align: 'l', w: 35 },
      px: { at: pol(230, 200, 61, 26), to: [410, 302], align: 'l', w: 35 },
      pith: { at: [230, 200], to: [410, 372], align: 'l', w: 35 },
      ray: { at: pol(230, 200, 95, 135.5), to: [96, 376], align: 'r', w: 15 }
    }
  },

  herbstem: {
    vb: [680, 380],
    body: (() => {
      // Slide 25 eudicot stem: epidermis 150, cortex 150-106, a ring of bundles (fibers 98-106, phloem 88-98, xylem 68-88), pith inside.
      const C = [250, 190];
      let b = '';
      for (let k = 0; k < 9; k++) {
        const m = -20 + 40 * k, a0 = m - 11, a1 = m + 11;
        b += sector(...C, 98, 106, a0, a1, 'pl-fiber') + sector(...C, 88, 98, a0, a1, 'pl-phloem') + sector(...C, 68, 88, a0 + 2, a1 - 2, 'pl-xylem');
      }
      return `${ring(...C, 150, 'pl-cortex')}${ring(...C, 106, 'pl-pith')}${b}${ring(...C, 149, 'pl-epi')}`;
    })(),
    pins: {
      epi: { at: pol(250, 190, 149, -62), to: [440, 30], align: 'l', w: 34 },
      cortex: { at: pol(250, 190, 128, -45), to: [440, 90], align: 'l', w: 34 },
      fib: { at: pol(250, 190, 102, -20), to: [440, 150], align: 'l', w: 34 },
      phl: { at: pol(250, 190, 93, -13), to: [440, 200], align: 'l', w: 34 },
      xyl: { at: pol(250, 190, 78, 18), to: [440, 250], align: 'l', w: 34 },
      pith: { at: [250, 190], to: [440, 330], align: 'l', w: 34 },
      bundle: { at: pol(250, 190, 90, 220), to: [100, 40], align: 'r', w: 14 },
      ground: { at: pol(250, 190, 95, 120), to: [100, 340], align: 'r', w: 15 }
    }
  },

  periderm: {
    vb: [640, 250],
    body: `<rect class="pl-cork" x="20" y="40" width="180" height="120" rx="12"/>
  <rect class="pl-cortex" x="230" y="40" width="180" height="120" rx="12" style="stroke:var(--pl-cam);stroke-width:3"/>
  <rect class="pl-pith" x="440" y="40" width="180" height="120" rx="12"/>
  ${parr([[300, 180], [300, 206], [150, 206], [150, 176]], 'pl-sugar', 'pl-shead')}${parr([[340, 180], [340, 206], [490, 206], [490, 176]], 'pl-sugar', 'pl-shead')}`,
    pins: {
      out: { at: null, to: [110, 20], align: 'c', w: 28 },
      in: { at: null, to: [530, 20], align: 'c', w: 28 },
      cork: { at: null, to: [110, 100], align: 'c', w: 26 },
      cc: { at: null, to: [320, 100], align: 'c', w: 26 },
      pd: { at: null, to: [530, 100], align: 'c', w: 26 },
      arrow: { at: null, to: [320, 232], align: 'c', w: 60, sub: true }
    }
  },

  cohesion: {
    vb: [640, 380],
    body: (() => {
      let dots = '';
      for (let y = 70; y <= 300; y += 18) dots += `<circle class="pl-xylem" cx="320" cy="${y}" r="7"/>`;
      return `<rect class="pl-soil" x="200" y="300" width="240" height="72" rx="10"/>
  <path class="pl-leaf" d="M320,70 Q250,20 180,40 Q240,90 320,70 Z"/>
  <rect class="pl-stem" x="304" y="60" width="32" height="250" rx="8"/>
  <path class="pl-rootline" d="M320,310 L320,360 M320,322 L280,350 M320,330 L360,358" style="stroke-width:5"/>
  ${dots}
  ${parr([[210, 46], [170, 22]], 'pl-water-d')}${parr([[236, 50], [214, 14]], 'pl-water-d')}
  ${parr([[360, 290], [360, 90]])}
  ${parr([[400, 352], [334, 336]])}`;
    })(),
    pins: {
      trans: { at: [200, 30], to: [20, 40], align: 'l', w: 26 },
      tension: { at: [360, 190], to: [420, 160], align: 'l', w: 32 },
      coh: { at: [326, 124], to: [420, 90], align: 'l', w: 32 },
      adh: { at: [304, 240], to: [20, 220], align: 'l', w: 40 },
      root: { at: [400, 350], to: [450, 330], align: 'l', w: 28 }
    }
  },

  pressure: {
    vb: [640, 360],
    body: `<rect class="pl-xylem" x="170" y="40" width="60" height="280" rx="12"/>
  <rect class="pl-phloem" x="300" y="40" width="60" height="280" rx="12"/>
  <rect class="pl-leaf" x="430" y="36" width="120" height="70" rx="14"/><rect class="pl-root" x="430" y="252" width="120" height="70" rx="14"/>
  ${parr([[428, 70], [364, 70]], 'pl-sugar', 'pl-shead')}
  ${parr([[232, 90], [296, 90]])}
  ${parr([[330, 110], [330, 250]], 'pl-sugar', 'pl-shead')}
  ${parr([[364, 288], [428, 288]], 'pl-sugar', 'pl-shead')}
  ${parr([[296, 300], [232, 300]])}
  ${[[396, 52, 1], [264, 72, 2], [312, 180, 3], [396, 306, 4]].map(([x, y, n]) => `<circle class="pl-bg" cx="${x}" cy="${y}" r="13"/><text class="pl-num" x="${x}" y="${y}">${n}</text>`).join('')}`,
    pins: {
      xy: { at: null, to: [200, 342], align: 'c', w: 20 },
      ph: { at: null, to: [330, 342], align: 'c', w: 20 },
      src: { at: null, to: [490, 71], align: 'c', w: 18 },
      sink: { at: null, to: [490, 287], align: 'c', w: 18 },
      s1: { at: null, to: [570, 120], align: 'l', w: 11, sub: true },
      s4: { at: null, to: [570, 230], align: 'l', w: 11, sub: true },
      s2: { at: null, to: [150, 90], align: 'r', w: 22, sub: true },
      s3: { at: null, to: [150, 200], align: 'r', w: 22, sub: true }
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

/* Stem icons */
const L = (x, y, rx, ry, r) => `<ellipse class="pl-leaf" cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(${r} ${x} ${y})"/>`;
const ground = (y) => `<rect class="pl-soil" x="4" y="${y}" width="92" height="${108 - y}" rx="8"/><line class="pl-out" x1="4" y1="${y}" x2="96" y2="${y}"/>`;
Object.assign(ICON, {
  erect: I(`${ground(92)}<path class="pl-stemline" d="M50,92 L50,8" style="stroke-width:5"/>${L(36, 30, 12, 5, -25)}${L(64, 48, 12, 5, 25)}${L(36, 66, 12, 5, -25)}<circle class="pl-anther" cx="50" cy="10" r="7"/>`),
  climbing: I(`${ground(96)}<rect class="pl-cork" x="66" y="4" width="10" height="92" rx="3"/><path class="pl-stemline" d="M40,96 Q38,70 60,64 Q80,58 60,48 Q40,38 62,30 Q80,24 66,12" style="stroke-width:3.5"/><path class="pl-stemline" d="M76,40 q8,-2 6,6 q-2,6 -8,2" style="stroke-width:2"/>${L(34, 72, 10, 4, -30)}${L(50, 42, 10, 4, -20)}`),
  creeping: I(`${ground(70)}<path class="pl-stemline" d="M8,68 L92,68" style="stroke-width:4"/><path class="pl-rootline" d="M24,70 l-4,16 M24,70 l4,14 M56,70 l-3,16 M56,70 l5,13 M86,70 l-3,15" style="stroke-width:2"/><path class="pl-stemline" d="M24,68 L24,52 M56,68 L56,46 M86,68 L86,54" style="stroke-width:2.5"/>${L(18, 50, 8, 4, -30)}${L(30, 48, 8, 4, 30)}${L(50, 44, 8, 4, -30)}${L(62, 42, 8, 4, 30)}${L(82, 52, 7, 3, -30)}${L(91, 50, 7, 3, 30)}`),
  stuber: I(`<ellipse class="pl-root" cx="50" cy="60" rx="40" ry="28"/><circle class="pl-out" cx="34" cy="50" r="3"/><circle class="pl-out" cx="58" cy="44" r="3"/><circle class="pl-out" cx="70" cy="68" r="3"/><circle class="pl-out" cx="42" cy="74" r="3"/>`),
  bulb: I(`<path class="pl-leaf" d="M50,40 L46,6 M50,40 L54,4" style="fill:none;stroke-width:4"/><path class="pl-petal" d="M50,30 Q90,60 70,96 L30,96 Q10,60 50,30 Z"/><path class="pl-out" d="M50,38 Q78,62 64,94 M50,38 Q22,62 36,94 M50,46 Q64,66 56,94 M50,46 Q36,66 44,94"/><rect class="pl-cork" x="32" y="94" width="36" height="8" rx="3"/><path class="pl-rootline" d="M38,102 l-4,6 M50,102 l0,6 M62,102 l4,6" style="stroke-width:2"/>`),
  corm: I(`<path class="pl-leaf" d="M50,36 L50,8" style="fill:none;stroke-width:4"/><ellipse class="pl-root" cx="50" cy="64" rx="38" ry="26"/><path class="pl-out" d="M14,58 Q50,48 86,58 M16,72 Q50,64 84,72"/><path class="pl-rootline" d="M30,88 l-4,14 M50,90 l0,16 M70,88 l4,14" style="stroke-width:2"/>`),
  rhizome: I(`${ground(34)}<path class="pl-root" d="M6,60 Q30,50 50,60 Q70,70 94,58 L94,70 Q70,82 50,72 Q30,62 6,72 Z"/><path class="pl-stemline" d="M30,56 L30,12 M70,66 L70,20" style="stroke-width:3"/>${L(24, 18, 8, 4, -30)}${L(76, 26, 8, 4, 30)}<path class="pl-rootline" d="M20,70 l-2,16 M50,72 l0,16 M80,72 l2,16" style="stroke-width:2"/>`),
  tendril: I(`<path class="pl-stemline" d="M20,104 L20,10" style="stroke-width:5"/><path class="pl-stemline" d="M20,50 Q50,46 60,56 Q72,70 60,74 Q48,74 54,64 Q60,58 66,64" style="stroke-width:2.5"/>${L(34, 30, 12, 5, -20)}`),
  stolon: I(`${ground(70)}<path class="pl-stemline" d="M10,68 Q50,52 90,68" style="stroke-width:3"/><path class="pl-stemline" d="M14,68 L14,44 M86,68 L86,48" style="stroke-width:2.5"/>${L(8, 42, 8, 4, -30)}${L(20, 40, 8, 4, 30)}${L(80, 46, 8, 4, -30)}${L(92, 44, 8, 4, 30)}<path class="pl-rootline" d="M14,70 l-3,16 M14,70 l3,14 M86,70 l-3,15 M86,70 l3,14" style="stroke-width:2"/>`),
  thorn: I(`<rect class="pl-stem" x="20" y="4" width="16" height="102" rx="5" style="fill:var(--pl-cork)"/><path class="pl-cork" d="M36,46 L84,26 L36,58 Z"/>`),
  spine: I(`<rect class="pl-stem" x="20" y="4" width="16" height="102" rx="5"/><path class="pl-leaf" d="M36,48 L80,40 M36,52 L82,56 M36,50 L78,70" style="fill:none;stroke-width:3"/>`),
  prickle: I(`<rect class="pl-stem" x="20" y="4" width="16" height="102" rx="5"/><path class="pl-cork" d="M36,30 L52,24 L36,40 Z M36,64 L54,58 L36,74 Z M20,46 L6,40 L20,56 Z"/>`),
  cladode: I(`<ellipse class="pl-stem" cx="50" cy="62" rx="28" ry="44"/><ellipse class="pl-stem" cx="70" cy="22" rx="14" ry="20" transform="rotate(30 70 22)"/><path class="pl-out" d="M40,40 l-6,-3 M60,56 l7,-3 M44,78 l-6,2 M58,92 l6,2"/>`),
  succ: I(`<rect class="pl-stem" x="30" y="10" width="40" height="94" rx="20"/><path class="pl-out" d="M40,14 L40,100 M60,14 L60,100"/><path class="pl-out" d="M30,40 l-6,-2 M70,60 l6,-2 M30,80 l-6,-2"/>`)
});

/* Monocot vs dicot pairs (viewBox 0 0 100 110: monocot left, dicot right) */
const P = (l, r) => I(`<line class="pl-dash" x1="50" y1="4" x2="50" y2="106"/><text class="pl-tag" x="25" y="104">MONO</text><text class="pl-tag" x="75" y="104">DI</text>${l}${r}`);
Object.assign(ICON, {
  mdCot: P(`<ellipse class="pl-seed" cx="25" cy="46" rx="16" ry="24"/><text class="pl-num" x="25" y="46">1</text>`, `<ellipse class="pl-seed" cx="67" cy="46" rx="9" ry="24"/><ellipse class="pl-seed" cx="83" cy="46" rx="9" ry="24"/><text class="pl-num" x="75" y="46">2</text>`),
  mdVein: P(`<ellipse class="pl-leaf" cx="25" cy="48" rx="13" ry="38"/><path class="pl-out" d="M20,16 L20,80 M25,12 L25,84 M30,16 L30,80"/>`, `<ellipse class="pl-leaf" cx="75" cy="48" rx="18" ry="36"/><path class="pl-out" d="M75,14 L75,82 M75,30 L64,24 M75,30 L86,24 M75,48 L62,40 M75,48 L88,40 M75,64 L64,58 M75,64 L86,58"/>`),
  mdRoot: P(`<path class="pl-rootline" d="M25,14 Q14,40 10,80 M25,14 Q22,50 20,86 M25,14 Q30,50 32,86 M25,14 Q38,40 42,80" style="stroke-width:2.2"/>`, `<path class="pl-root" d="M70,14 Q72,50 75,88 Q78,50 80,14 Z"/><path class="pl-rootline" d="M75,40 L62,50 M75,52 L88,62" style="stroke-width:2"/>`),
  mdRootCs: P(`<circle class="pl-cortex" cx="25" cy="48" r="22"/>${[0, 60, 120, 180, 240, 300].map((d) => { const [x, y] = pol(25, 48, 12, d); return `<circle class="pl-xylem" cx="${x}" cy="${y}" r="4"/>`; }).join('')}<circle class="pl-pith" cx="25" cy="48" r="6"/>`, `<circle class="pl-cortex" cx="75" cy="48" r="22"/><path class="pl-xylem" d="M71,32 h8 v12 h12 v8 h-12 v12 h-8 v-12 h-12 v-8 h12 Z"/>`),
  mdStem: P(`<circle class="pl-pith" cx="25" cy="48" r="22"/>${[[18, 36], [30, 34], [14, 50], [26, 48], [36, 52], [20, 62], [32, 62]].map(([x, y]) => `<circle class="pl-xylem" cx="${x}" cy="${y}" r="3.5"/>`).join('')}`, `<circle class="pl-cortex" cx="75" cy="48" r="22"/><circle class="pl-pith" cx="75" cy="48" r="10"/>${[0, 45, 90, 135, 180, 225, 270, 315].map((d) => { const [x, y] = pol(75, 48, 15, d); return `<circle class="pl-xylem" cx="${x}" cy="${y}" r="3.5"/>`; }).join('')}`),
  mdFlower: P(`${[0, 120, 240].map((d) => { const [x, y] = pol(25, 48, 12, d - 90); return `<ellipse class="pl-petal" cx="${x}" cy="${y}" rx="8" ry="12" transform="rotate(${d} ${x} ${y})"/>`; }).join('')}<circle class="pl-anther" cx="25" cy="48" r="5"/>`, `${[0, 72, 144, 216, 288].map((d) => { const [x, y] = pol(75, 48, 12, d - 90); return `<ellipse class="pl-petal" cx="${x}" cy="${y}" rx="7" ry="11" transform="rotate(${d} ${x} ${y})"/>`; }).join('')}<circle class="pl-anther" cx="75" cy="48" r="5"/>`)
});

Object.assign(BOT, FLR);
Object.assign(ICON, FICON);
Object.assign(BOT, FRU);
Object.assign(ICON, FRICON);
