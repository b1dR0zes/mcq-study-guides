/*
 * Fruit and seed drawings (Botany ch04): diagram art (FRU) and figureGrid icons (FRICON).
 * Same rules as figures-bot.mjs: shapes only here, every word lives in the topic file.
 */
const pol = (cx, cy, r, deg) => [+(cx + r * Math.cos((deg * Math.PI) / 180)).toFixed(1), +(cy + r * Math.sin((deg * Math.PI) / 180)).toFixed(1)];
const I = (b) => `<svg viewBox="0 0 100 110" xmlns="http://www.w3.org/2000/svg">${b}</svg>`;
const el = (cls, cx, cy, rx, ry, rot = 0) => `<ellipse class="${cls}" cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"${rot ? ` transform="rotate(${rot} ${cx} ${cy})"` : ''}/>`;
const sl = (d, w = 2.4) => `<path class="pl-stemline" d="${d}" style="stroke-width:${w}"/>`;
const arrow = (x1, x2, y) => `<line class="pl-out" x1="${x1}" y1="${y}" x2="${x2 - 6}" y2="${y}"/><polygon class="pl-out" style="fill:var(--dg-line)" points="${x2},${y} ${x2 - 8},${y - 5} ${x2 - 8},${y + 5}"/>`;
const seeds = (pts, rx = 3.2, ry = 4.6) => pts.map(([x, y, r = 0]) => el('pl-seed', x, y, rx, ry, r)).join('');
const flr = (x, y, r = 5) => `<circle class="pl-petal" cx="${x}" cy="${y}" r="${r}"/>`;

export const FRU = {
  pollination: {
    vb: [640, 420],
    body: `${el('pl-ovary', 220, 318, 92, 82)}<rect class="pl-ovary" x="211" y="44" width="18" height="200" rx="8"/>${el('pl-ovary', 220, 40, 30, 12)}
  ${el('pl-ovule', 220, 322, 50, 64)}${el('pl-pith', 220, 318, 26, 42)}
  <circle class="pl-root" cx="212" cy="304" r="6"/><circle class="pl-root" cx="228" cy="304" r="6"/><circle class="pl-anther" cx="220" cy="344" r="8"/>
  <path class="pl-out" d="M214,388 L220,378 L226,388"/>
  <circle class="pl-anther" cx="200" cy="24" r="8"/><circle class="pl-anther" cx="238" cy="22" r="8"/>
  <path class="pl-sugar" d="M200,32 L214,240 Q140,300 160,384 Q190,404 220,388"/>`,
    pins: {
      grains: { at: [238, 22], to: [400, 26], align: 'l', w: 36 },
      stigma: { at: [248, 42], to: [400, 70], align: 'l', w: 36 },
      style: { at: [229, 160], to: [400, 140], align: 'l', w: 36 },
      ovary: { at: [300, 300], to: [400, 230], align: 'l', w: 36 },
      sac: { at: [244, 326], to: [400, 290], align: 'l', w: 36 },
      polar: { at: [228, 304], to: [400, 334], align: 'l', w: 36 },
      egg: { at: [228, 344], to: [400, 372], align: 'l', w: 36 },
      micro: { at: [226, 388], to: [400, 408], align: 'l', w: 36 },
      tube: { at: [146, 330], to: [110, 250], align: 'r', w: 17 }
    }
  },

  drupe: {
    vb: [640, 340],
    body: `${el('pl-cork', 200, 170, 168, 150)}${el('pl-anther', 200, 170, 160, 142)}${el('pl-cork', 196, 170, 78, 104)}${el('pl-seed', 196, 170, 58, 84)}${el('pl-ovule', 196, 174, 46, 70)}${el('pl-leaf', 196, 120, 12, 18)}`,
    pins: {
      exo: { at: [358, 140], to: [420, 40], align: 'l', w: 33 },
      meso: { at: [320, 200], to: [420, 90], align: 'l', w: 33 },
      endo: { at: [270, 150], to: [420, 140], align: 'l', w: 33 },
      coat: { at: [252, 200], to: [420, 200], align: 'l', w: 33 },
      endosperm: { at: [228, 220], to: [420, 250], align: 'l', w: 33 },
      embryo: { at: [204, 112], to: [420, 300], align: 'l', w: 33 }
    }
  },

  ripeovary: {
    vb: [640, 300],
    body: `<circle class="pl-ovary" cx="170" cy="150" r="126"/><circle class="pl-pith" cx="170" cy="150" r="100"/>
  <rect class="pl-stem" x="160" y="50" width="20" height="40" rx="6"/><path class="pl-out" d="M160,90 Q140,110 140,130 M180,90 Q200,110 200,130" style="stroke-width:3"/>
  ${el('pl-seed', 136, 158, 28, 32)}${el('pl-seed', 204, 158, 28, 32)}`,
    pins: {
      wall: { at: [282, 120], to: [340, 40], align: 'l', w: 44 },
      placenta: { at: [180, 64], to: [340, 90], align: 'l', w: 44 },
      fun: { at: [196, 112], to: [340, 140], align: 'l', w: 44 },
      ovule: { at: [226, 168], to: [340, 196], align: 'l', w: 44 },
      locule: { at: [180, 230], to: [340, 250], align: 'l', w: 44 }
    }
  },

  monoseed: {
    vb: [640, 360],
    body: `<path class="pl-cork" d="M120,330 Q70,250 80,130 Q92,30 170,22 Q250,30 262,130 Q272,250 220,330 Z"/>
  <path class="pl-anther" d="M128,320 Q84,246 94,132 Q104,44 170,36 Q240,44 248,132 Q258,246 212,320 Z"/>
  ${el('pl-leaf', 140, 210, 34, 96)}${el('pl-stem', 150, 162, 9, 24)}<rect class="pl-stem" x="146" y="186" width="8" height="70" rx="4"/>${el('pl-cork', 150, 270, 11, 18)}${el('pl-root', 150, 272, 6, 12)}`,
    pins: {
      coat: { at: [258, 150], to: [330, 30], align: 'l', w: 46 },
      endo: { at: [216, 120], to: [330, 72], align: 'l', w: 46 },
      cot: { at: [118, 230], to: [330, 114], align: 'l', w: 46 },
      coleop: { at: [158, 152], to: [330, 156], align: 'l', w: 46 },
      epi: { at: [154, 182], to: [330, 196], align: 'l', w: 46 },
      hypo: { at: [154, 224], to: [330, 236], align: 'l', w: 46 },
      rad: { at: [154, 276], to: [330, 276], align: 'l', w: 46 },
      coleor: { at: [160, 288], to: [330, 316], align: 'l', w: 46 }
    }
  },

  diseed: {
    vb: [640, 320],
    body: `<path class="pl-seed" d="M30,160 Q30,70 100,60 Q160,56 166,120 Q150,150 166,200 Q160,262 100,258 Q30,250 30,160 Z"/>
  ${el('pl-cork', 156, 160, 9, 22)}<circle class="pl-out" cx="160" cy="194" r="3"/>
  <path class="pl-out" d="M186,160 L226,160" style="stroke-width:2.5"/><polygon class="pl-out" style="fill:var(--dg-line)" points="232,160 222,154 222,166"/>
  <path class="pl-ovule" d="M250,170 Q250,70 330,60 Q376,60 378,120 Q360,150 378,220 Q370,280 320,280 Q250,276 250,170 Z"/>
  <path class="pl-ovule" d="M470,170 Q470,70 400,60 Q378,64 384,120 Q398,150 384,220 Q392,280 420,280 Q470,276 470,170 Z"/>
  <path class="pl-seed" d="M250,170 Q250,70 330,60 Q376,60 378,120 L372,124 Q364,74 330,72 Q262,82 262,170 Q262,268 320,268 Q366,268 368,220 L378,220 Q370,280 320,280 Q250,276 250,170 Z"/>
  ${el('pl-leaf', 370, 116, 9, 14, -20)}${el('pl-leaf', 386, 112, 9, 14, 20)}<rect class="pl-stem" x="374" y="128" width="10" height="60" rx="5"/>${el('pl-root', 379, 204, 6, 18)}`,
    pins: {
      hilum: { at: [156, 150], to: [100, 20], align: 'c', w: 24 },
      micro: { at: [160, 194], to: [100, 296], align: 'c', w: 24 },
      coat: { at: [258, 120], to: [500, 40], align: 'l', w: 21 },
      epi: { at: [386, 106], to: [500, 96], align: 'l', w: 21 },
      hypo: { at: [384, 156], to: [500, 156], align: 'l', w: 21 },
      rad: { at: [384, 214], to: [500, 214], align: 'l', w: 21 },
      cots: { at: [452, 240], to: [500, 270], align: 'l', w: 21 }
    }
  }
};

/* ---------- Icons (viewBox 0 0 100 110) ---------- */
const pistil = (x, y, s = 1) => `<rect class="pl-ovary" x="${x - 1.5 * s}" y="${y - 22 * s}" width="${3 * s}" height="${16 * s}" rx="1.5"/>${el('pl-ovary', x, y, 7 * s, 10 * s)}`;
export const FRICON = {
  // Origin
  oSimple: I(`${pistil(20, 60)}${arrow(34, 54, 58)}<circle class="pl-fruit" cx="76" cy="58" r="20"/>${seeds([[72, 56], [80, 60]])}`),
  oAggregate: I(`${pistil(12, 62, 0.8)}${pistil(22, 60, 0.8)}${pistil(32, 62, 0.8)}${el('pl-stem', 22, 74, 16, 4)}${arrow(42, 54, 58)}${el('pl-stem', 76, 66, 16, 18)}${[[64, 48], [74, 42], [84, 44], [90, 54], [60, 60], [70, 56], [80, 54], [88, 66], [64, 72], [76, 68]].map(([x, y]) => `<circle class="pl-fruit" cx="${x}" cy="${y}" r="6"/>`).join('')}`),
  oMultiple: I(`${sl('M20,96 L20,22', 2.4)}${flr(14, 30)}${flr(26, 42)}${flr(14, 54)}${flr(26, 66)}${flr(14, 78)}${arrow(36, 54, 58)}${el('pl-fruit', 76, 60, 18, 30)}${[[70, 40], [82, 40], [76, 50], [70, 60], [82, 60], [76, 70], [70, 80], [82, 80]].map(([x, y]) => `<circle class="pl-out" cx="${x}" cy="${y}" r="4"/>`).join('')}${el('pl-leaf', 70, 24, 4, 10, -20)}${el('pl-leaf', 82, 24, 4, 10, 20)}`),

  // Tissue composition
  tOrange: I(`<circle class="pl-anther" cx="50" cy="54" r="38"/><circle class="pl-fruit" cx="50" cy="54" r="32"/>${Array.from({ length: 9 }, (_, i) => { const [x, y] = pol(50, 54, 32, i * 40); return `<line class="pl-out" x1="50" y1="54" x2="${x}" y2="${y}"/>`; }).join('')}<circle class="pl-pith" cx="50" cy="54" r="5"/>`),
  tApple: I(`<circle class="pl-fruit" cx="50" cy="58" r="38"/>${sl('M50,20 L52,8', 3)}<path class="pl-ovary" d="${Array.from({ length: 10 }, (_, i) => { const [x, y] = pol(50, 58, i % 2 ? 7 : 17, i * 36 - 90); return `${i ? 'L' : 'M'}${x},${y}`; }).join(' ')} Z"/>${seeds([[50, 48], [59, 58, 70], [41, 58, -70]], 2.8, 4)}`),

  // Fleshy
  fBerry: I(`<circle class="pl-fruit" cx="50" cy="56" r="36"/>${seeds([[38, 42, -30], [62, 42, 30], [30, 60], [70, 60], [42, 74, 20], [58, 74, -20], [50, 54], [50, 36]])}`),
  fDrupe: I(`${el('pl-fruit', 50, 56, 34, 42)}${el('pl-cork', 50, 58, 16, 24)}${el('pl-seed', 50, 58, 9, 15)}`),
  fPepo: I(`${el('pl-leaf', 50, 56, 44, 32)}${el('pl-fruit', 50, 56, 36, 24)}${seeds([[30, 50, 70], [30, 62, 110], [44, 46, 70], [44, 66, 110], [58, 46, 110], [58, 66, 70], [70, 50, 110], [70, 62, 70]], 2.8, 4.2)}`),
  fHesp: I(`<circle class="pl-anther" cx="50" cy="56" r="38"/><circle class="pl-fruit" cx="50" cy="56" r="31"/>${Array.from({ length: 10 }, (_, i) => { const [x, y] = pol(50, 56, 31, i * 36); return `<line class="pl-out" x1="50" y1="56" x2="${x}" y2="${y}" style="stroke-width:2.4"/>`; }).join('')}${Array.from({ length: 10 }, (_, i) => { const [x, y] = pol(50, 56, 20, i * 36 + 18); return `<circle class="pl-out" cx="${x}" cy="${y}" r="3"/>`; }).join('')}`),
  fPome: I(`<circle class="pl-fruit" cx="50" cy="58" r="38"/>${sl('M50,20 L52,8', 3)}<circle class="pl-ovary" cx="50" cy="58" r="15"/>${seeds([[50, 50], [57, 62, 60], [43, 62, -60]], 2.8, 4)}`),

  // Dry indehiscent
  dAchene: I(`<path class="pl-cork" d="M50,96 Q24,64 38,30 Q50,14 62,30 Q76,64 50,96 Z"/><path class="pl-seed" d="M50,86 Q32,62 42,36 Q50,26 58,36 Q68,62 50,86 Z"/><circle class="pl-out" cx="50" cy="90" r="3"/>`),
  dSamara: I(`<path class="pl-sepal" d="M34,80 Q40,40 76,14 Q88,10 84,26 Q66,56 44,86 Z"/>${el('pl-cork', 34, 84, 14, 12)}`),
  dNut: I(`${el('pl-cork', 50, 62, 22, 30)}<path class="pl-root" d="M24,44 Q26,22 50,20 Q74,22 76,44 Q50,52 24,44 Z"/>${sl('M50,20 L50,10', 3)}`),
  dCaryopsis: I(`${el('pl-anther', 50, 56, 24, 38)}${el('pl-leaf', 42, 82, 8, 12, 20)}<path class="pl-out" d="M50,18 Q70,30 72,56"/>`),

  // Dry dehiscent
  dLegume: I(`<path class="pl-sepal" d="M10,44 Q50,16 92,36 Q50,30 10,44 Z"/><path class="pl-sepal" d="M10,66 Q50,94 92,72 Q50,80 10,66 Z"/>${seeds([[26, 55], [40, 55], [54, 55], [68, 55], [80, 55]], 5, 6)}`),
  dFollicle: I(`<path class="pl-sepal" d="M14,62 Q30,26 88,34 Q70,52 60,64 Q40,84 14,62 Z"/><path class="pl-out" d="M24,52 Q50,40 82,36" style="stroke-width:2"/>${seeds([[34, 58, 20], [46, 54, 20], [58, 50, 20]], 4, 5)}`),
  dCapsule: I(`${[0, 120, 240].map((d) => { const [x, y] = pol(50, 58, 20, d - 90); return el('pl-cork', x, y, 14, 24, d); }).join('')}<circle class="pl-pith" cx="50" cy="58" r="8"/>${seeds([[50, 38], [68, 68], [32, 68]], 4, 4)}`),

  // Dispersal
  sWind: I(`${Array.from({ length: 9 }, (_, i) => { const [x, y] = pol(50, 40, 26, 200 + i * 17.5); return `<line class="pl-out" x1="50" y1="52" x2="${x}" y2="${y}"/>`; }).join('')}<line class="pl-out" x1="50" y1="52" x2="50" y2="74"/>${el('pl-seed', 50, 80, 4, 8)}<path class="pl-water-d" d="M8,94 Q30,86 52,94 T96,94"/>`),
  sAnimal: I(`<circle class="pl-leaf" cx="50" cy="56" r="22"/>${Array.from({ length: 14 }, (_, i) => { const [a, b] = pol(50, 56, 20, i * 25.7); const [c, d] = pol(50, 56, 36, i * 25.7); return `<line class="pl-out" x1="${a}" y1="${b}" x2="${c}" y2="${d}" style="stroke-width:2.2"/>`; }).join('')}`),
  sWater: I(`<path class="pl-water" d="M4,74 Q16,66 28,74 T52,74 T76,74 T100,74"/><path class="pl-water" d="M4,90 Q16,82 28,90 T52,90 T76,90 T100,90"/>${el('pl-cork', 50, 54, 26, 20)}<circle class="pl-out" cx="44" cy="48" r="3"/><circle class="pl-out" cx="54" cy="46" r="3"/>`),
  sBurst: I(`<path class="pl-sepal" d="M50,96 Q24,60 34,30 Q44,44 50,96 Z"/><path class="pl-sepal" d="M50,96 Q76,60 66,30 Q56,44 50,96 Z"/>${seeds([[20, 24], [80, 22], [12, 50], [88, 48], [50, 14]], 4, 4)}${[[30, 34, 22, 28], [70, 34, 78, 28], [26, 50, 16, 50], [74, 50, 84, 48]].map(([a, b, c, d]) => `<line class="pl-out" x1="${a}" y1="${b}" x2="${c}" y2="${d}" style="stroke-dasharray:3 3"/>`).join('')}`),
  sHuman: I(`${sl('M50,106 L50,40', 2.4)}${[46, 56, 66, 76].map((y) => el('pl-anther', 42, y - 20, 6, 9, -25) + el('pl-anther', 58, y - 20, 6, 9, 25)).join('')}${el('pl-anther', 50, 18, 6, 10)}`)
};
