/*
 * Flower drawings (Botany ch03): diagram art (FLR) and figureGrid icons (FICON).
 * Same rules as figures-bot.mjs: shapes only here, every word lives in the topic file.
 */
const pol = (cx, cy, r, deg) => [+(cx + r * Math.cos((deg * Math.PI) / 180)).toFixed(1), +(cy + r * Math.sin((deg * Math.PI) / 180)).toFixed(1)];
const head = (x1, y1, x2, y2, cls) => {
  const deg = ((Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI).toFixed(1);
  return `<polygon class="${cls}" points="${x2},${y2} ${x2 - 12},${y2 - 7} ${x2 - 12},${y2 + 7}" transform="rotate(${deg} ${x2} ${y2})"/>`;
};
const arrowUp = (x, y1, y2) => `<line class="pl-sugar" x1="${x}" y1="${y1}" x2="${x}" y2="${y2 + 9}"/>${head(x, y1, x, y2, 'pl-shead')}`;
const I = (b) => `<svg viewBox="0 0 100 110" xmlns="http://www.w3.org/2000/svg">${b}</svg>`;
const sl = (d, w = 2.4) => `<path class="pl-stemline" d="${d}" style="stroke-width:${w}"/>`;
const fl = (x, y, r = 4.5) => `<circle class="pl-petal" cx="${x}" cy="${y}" r="${r}"/>`;
const el = (cls, cx, cy, rx, ry, rot = 0) => `<ellipse class="${cls}" cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"${rot ? ` transform="rotate(${rot} ${cx} ${cy})"` : ''}/>`;
const num = (x, y, n, r = 12) => `<circle class="pl-bg" cx="${x}" cy="${y}" r="${r}"/><text class="pl-num" x="${x}" y="${y}">${n}</text>`;

// Front view of a small flower: 'm' stamens only, 'f' pistil only, 'b' both.
const front = (x, y, s, kind = 'b', n = 5) => {
  let o = '';
  for (let i = 0; i < n; i++) { const d = (360 / n) * i - 90; const [px, py] = pol(x, y, s * 0.85, d); o += el('pl-petal', px, py, s * 0.5, s * 0.72, d + 90); }
  if (kind === 'm') o += `<circle class="pl-anther" cx="${x}" cy="${y}" r="${(s * 0.42).toFixed(1)}"/>`;
  if (kind === 'b') for (let i = 0; i < 5; i++) { const [px, py] = pol(x, y, s * 0.38, 72 * i - 90); o += `<circle class="pl-anther" cx="${px}" cy="${py}" r="${(s * 0.15).toFixed(1)}"/>`; }
  if (kind !== 'm') o += `<circle class="pl-ovary" cx="${x}" cy="${y}" r="${(s * (kind === 'f' ? 0.42 : 0.2)).toFixed(1)}"/>`;
  return o;
};

// Side view (long section) of a small flower for icons.
const side = ({ petals = true, stamens = true, pistil = true }) => {
  let o = sl('M50,108 L50,92', 3) + el('pl-sepal', 34, 87, 11, 4, 20) + el('pl-sepal', 66, 87, 11, 4, -20);
  if (petals) o += el('pl-petal', 30, 58, 8, 25, -28) + el('pl-petal', 70, 58, 8, 25, 28);
  o += el('pl-stem', 50, 89, 15, 5);
  if (stamens) o += '<path class="pl-fil" d="M44,86 Q40,62 38,42 M56,86 Q60,62 62,42" style="stroke-width:2"/>' + el('pl-anther', 38, 38, 4, 6, -10) + el('pl-anther', 62, 38, 4, 6, 10);
  if (pistil) o += '<rect class="pl-ovary" x="48.5" y="34" width="3" height="36" rx="1.5"/>' + el('pl-ovary', 50, 33, 5, 3) + el('pl-ovary', 50, 77, 7, 9);
  return I(o);
};

// Small potted-free plant with flowers of a given kind.
const plant = (x, kinds) => {
  let o = sl(`M${x},106 L${x},34`, 3) + el('pl-leaf', x - 10, 90, 10, 4, -25) + el('pl-leaf', x + 10, 99, 10, 4, 25);
  kinds.forEach((k, i) => { const [fx, fy] = [x + (i ? 20 : 0), i ? 70 : 22]; if (i) o += sl(`M${x},84 L${fx},${fy}`, 2); o += front(fx, fy, 13, k); });
  return o;
};

export const FLR = {
  flower4: {
    vb: [640, 420],
    body: `${sl('M250,410 L250,330', 6)}
  ${el('pl-sepal', 198, 314, 36, 12, -22)}${el('pl-sepal', 302, 314, 36, 12, 22)}
  ${el('pl-petal', 176, 232, 28, 80, -32)}${el('pl-petal', 324, 232, 28, 80, 32)}
  ${el('pl-stem', 250, 325, 46, 15)}
  <path class="pl-fil" d="M234,306 Q216,250 206,196 M266,306 Q284,250 294,196"/>${el('pl-anther', 205, 188, 9, 14, -12)}${el('pl-anther', 295, 188, 9, 14, 12)}
  <rect class="pl-ovary" x="245" y="166" width="10" height="92" rx="5"/>${el('pl-ovary', 250, 163, 16, 8)}
  ${el('pl-ovary', 250, 286, 26, 32)}<circle class="pl-ovule" cx="244" cy="274" r="6"/><circle class="pl-ovule" cx="257" cy="288" r="6"/><circle class="pl-ovule" cx="244" cy="300" r="6"/>`,
    pins: {
      stigma: { at: [264, 162], to: [420, 40], align: 'l', w: 34 },
      style: { at: [255, 214], to: [420, 92], align: 'l', w: 34 },
      anther: { at: [302, 184], to: [420, 146], align: 'l', w: 34 },
      fil: { at: [287, 252], to: [420, 200], align: 'l', w: 34 },
      ovary: { at: [275, 282], to: [420, 262], align: 'l', w: 34 },
      recept: { at: [292, 328], to: [420, 322], align: 'l', w: 34 },
      ped: { at: [250, 388], to: [420, 386], align: 'l', w: 34 },
      petal: { at: [160, 200], to: [132, 110], align: 'r', w: 21 },
      ovule: { at: [240, 300], to: [132, 250], align: 'r', w: 21 },
      sepal: { at: [180, 318], to: [132, 330], align: 'r', w: 21 }
    }
  },

  ovarypos: {
    vb: [640, 300],
    body: (() => {
      const pistil = (x, top, oy, ry) => `<rect class="pl-ovary" x="${x - 3}" y="${top}" width="6" height="${oy - top}" rx="3"/>${el('pl-ovary', x, top, 9, 5)}${el('pl-ovary', x, oy, 15, ry)}<circle class="pl-ovule" cx="${x}" cy="${oy - 6}" r="4.5"/><circle class="pl-ovule" cx="${x}" cy="${oy + 7}" r="4.5"/>`;
      const a = 110, b = 320, c = 530;
      return `${sl(`M${a},250 L${a},212`, 5)}${sl(`M${b},250 L${b},212`, 5)}${sl(`M${c},250 L${c},214`, 5)}
  ${el('pl-sepal', a - 36, 210, 15, 6, 15)}${el('pl-sepal', a + 36, 210, 15, 6, -15)}${el('pl-petal', a - 38, 166, 11, 40, -30)}${el('pl-petal', a + 38, 166, 11, 40, 30)}
  ${el('pl-stem', a, 207, 34, 9)}<path class="pl-fil" d="M${a - 16},204 Q${a - 24},170 ${a - 26},140 M${a + 16},204 Q${a + 24},170 ${a + 26},140" style="stroke-width:2.4"/>${el('pl-anther', a - 26, 136, 4, 6)}${el('pl-anther', a + 26, 136, 4, 6)}
  ${pistil(a, 118, 180, 22)}
  ${el('pl-petal', b - 58, 112, 10, 36, -35)}${el('pl-petal', b + 58, 112, 10, 36, 35)}
  <path class="pl-stem" d="M${b - 46},138 Q${b - 42},216 ${b},216 Q${b + 42},216 ${b + 46},138 L${b + 36},138 Q${b + 32},204 ${b},204 Q${b - 32},204 ${b - 36},138 Z"/>
  <path class="pl-fil" d="M${b - 40},140 Q${b - 42},120 ${b - 36},104 M${b + 40},140 Q${b + 42},120 ${b + 36},104" style="stroke-width:2.4"/>${el('pl-anther', b - 36, 100, 4, 6)}${el('pl-anther', b + 36, 100, 4, 6)}
  ${pistil(b, 112, 182, 20)}
  ${el('pl-sepal', c - 30, 150, 14, 5, -20)}${el('pl-sepal', c + 30, 150, 14, 5, 20)}${el('pl-petal', c - 36, 116, 10, 38, -28)}${el('pl-petal', c + 36, 116, 10, 38, 28)}
  ${el('pl-stem', c, 192, 28, 28)}
  <path class="pl-fil" d="M${c - 12},164 Q${c - 18},140 ${c - 20},118 M${c + 12},164 Q${c + 18},140 ${c + 20},118" style="stroke-width:2.4"/>${el('pl-anther', c - 20, 114, 4, 6)}${el('pl-anther', c + 20, 114, 4, 6)}
  <rect class="pl-ovary" x="${c - 3}" y="112" width="6" height="66" rx="3"/>${el('pl-ovary', c, 112, 9, 5)}${el('pl-ovary', c, 194, 17, 18)}<circle class="pl-ovule" cx="${c}" cy="188" r="4.5"/><circle class="pl-ovule" cx="${c}" cy="201" r="4.5"/>`;
    })(),
    pins: {
      hypo: { at: null, to: [110, 274], align: 'c', w: 31 },
      peri: { at: null, to: [320, 274], align: 'c', w: 31 },
      epi: { at: null, to: [530, 274], align: 'c', w: 31 }
    }
  },

  corolla: {
    vb: [640, 300],
    body: `${el('pl-sepal', 200, 286, 20, 9)}
  <path class="pl-petal" d="M188,282 L188,170 Q188,118 90,72 L310,72 Q212,118 212,170 L212,282 Z"/>${el('pl-petal', 200, 72, 110, 16)}
  <line class="pl-dash" x1="150" y1="150" x2="250" y2="150"/>`,
    pins: {
      limb: { at: [300, 74], to: [380, 56], align: 'l', w: 38 },
      throat: { at: [212, 150], to: [380, 150], align: 'l', w: 38 },
      tube: { at: [212, 232], to: [380, 236], align: 'l', w: 38 }
    }
  },

  infl: {
    vb: [640, 340],
    body: (() => {
      let lf = sl('M130,334 L130,270', 6) + sl('M130,270 L130,66', 4) + el('pl-leaf', 130, 46, 12, 24);
      let rc = sl('M400,334 L400,270', 6) + sl('M400,270 L400,66', 4) + front(400, 48, 13);
      [250, 200, 150, 100].forEach((y) => {
        [-1, 1].forEach((s) => {
          lf += sl(`M130,${y} L${130 + s * 22},${y - 6}`, 2.5) + el('pl-leaf', 130 + s * 48, y - 14, 27, 12, s * -14);
          rc += sl(`M400,${y} L${400 + s * 26},${y - 10}`, 2.5) + front(400 + s * 36, y - 14, 11);
        });
      });
      return lf + rc;
    })(),
    pins: {
      petiole: { at: [130, 304], to: [214, 304], align: 'l', w: 18 },
      rachis: { at: [130, 122], to: [214, 122], align: 'l', w: 18 },
      petiolule: { at: [150, 195], to: [214, 168], align: 'l', w: 18 },
      leaflet: { at: [196, 238], to: [214, 228], align: 'l', w: 18 },
      peduncle: { at: [400, 304], to: [480, 304], align: 'l', w: 25 },
      axis: { at: [400, 122], to: [480, 122], align: 'l', w: 25 },
      pedicel: { at: [424, 191], to: [480, 168], align: 'l', w: 25 },
      floret: { at: [446, 236], to: [480, 228], align: 'l', w: 25 }
    }
  },

  growth: {
    vb: [640, 340],
    body: (() => {
      let o = sl('M160,300 L160,52', 4) + el('pl-leaf', 160, 44, 6, 11) + arrowUp(160, 34, 6);
      [262, 218, 174, 132, 92].forEach((y, i) => { const s = i % 2 ? 1 : -1; o += sl(`M160,${y + 8} L${160 + s * 34},${y}`, 2.5) + num(160 + s * 46, y, i + 1, 14); });
      o += sl('M470,300 L470,82', 4) + num(470, 64, 1, 18);
      o += sl('M470,182 L424,138', 3) + sl('M470,182 L516,138', 3) + num(418, 130, 2, 15) + num(522, 130, 2, 15);
      o += sl('M470,254 L414,222', 3) + sl('M470,254 L526,222', 3) + num(408, 216, 3, 13) + num(532, 216, 3, 13);
      return o;
    })(),
    pins: {
      race: { at: null, to: [160, 322], align: 'c', w: 44 },
      cyme: { at: null, to: [470, 322], align: 'c', w: 44 },
      tipR: { at: [168, 20], to: [240, 26], align: 'l', w: 22 },
      tipC: { at: [488, 60], to: [550, 40], align: 'l', w: 14 }
    }
  }
};

/* ---------- Icons (viewBox 0 0 100 110) ---------- */
const carpel = (x, oy, rx, ry, top) => `<rect class="pl-ovary" x="${x - 2}" y="${top}" width="4" height="${oy - top}" rx="2"/>${el('pl-ovary', x, top, rx * 0.6, 4)}${el('pl-ovary', x, oy, rx, ry)}`;
const base = '<path class="pl-out" d="M14,104 L86,104"/>';
const ov = (x, y, r = 4.5) => `<circle class="pl-ovule" cx="${x}" cy="${y}" r="${r}"/>`;
const xs = (inner) => I(`<circle class="pl-ovary" cx="50" cy="54" r="36"/>${inner}`);
const thru = (deg) => { const [a, b] = pol(50, 52, 44, deg); const [c, d] = pol(50, 52, 44, deg + 180); return `<line class="pl-dash" x1="${a}" y1="${b}" x2="${c}" y2="${d}"/>`; };
const bez = (p0, p1, p2, t) => [0, 1].map((k) => (1 - t) ** 2 * p0[k] + 2 * (1 - t) * t * p1[k] + t * t * p2[k]);
const stalk = sl('M50,108 L50,96', 3) + el('pl-sepal', 50, 96, 10, 4);

export const FICON = {
  // Pistil types
  pMono: I(`${base}${carpel(50, 78, 16, 22, 22)}${ov(50, 70)}${ov(50, 86)}`),
  pApo: I(`${base}${[28, 50, 72].map((x) => carpel(x, 82, 9, 17, 44)).join('')}${ov(28, 82, 3.5)}${ov(50, 82, 3.5)}${ov(72, 82, 3.5)}`),
  pSyn: I(`${base}<rect class="pl-ovary" x="47.5" y="24" width="5" height="40" rx="2.5"/>${el('pl-ovary', 50, 78, 28, 22)}<path class="pl-out" d="M41,58 Q37,78 41,99 M59,58 Q63,78 59,99"/>${el('pl-ovary', 42, 22, 5, 4, -30)}${el('pl-ovary', 50, 18, 5, 4)}${el('pl-ovary', 58, 22, 5, 4, 30)}${ov(32, 78, 3.5)}${ov(50, 78, 3.5)}${ov(68, 78, 3.5)}`),

  // Placentation (sections)
  plAxile: xs(`${[-90, 30, 150].map((d) => { const [x, y] = pol(50, 54, 36, d); return `<line class="pl-out" x1="50" y1="54" x2="${x}" y2="${y}"/>`; }).join('')}${[-30, 90, 210].map((d) => [-14, 14].map((o) => { const [x, y] = pol(50, 54, 13, d + o); return ov(x, y); }).join('')).join('')}<circle class="pl-stem" cx="50" cy="54" r="5"/>`),
  plFree: xs(`<circle class="pl-stem" cx="50" cy="54" r="9"/>${[0, 60, 120, 180, 240, 300].map((d) => { const [x, y] = pol(50, 54, 15, d); return ov(x, y); }).join('')}`),
  plMarginal: I(`<path class="pl-ovary" d="M8,62 Q50,22 92,52 Q50,92 8,62 Z"/>${[[26, 50], [38, 44], [50, 41], [62, 41], [74, 44]].map(([x, y]) => ov(x, y)).join('')}<path class="pl-out" d="M14,58 Q50,30 86,50"/>`),
  plParietal: xs(`${[-90, -18, 54, 126, 198].map((d) => { const [x, y] = pol(50, 54, 33, d); const [a, b] = pol(50, 54, 25, d - 10); const [c, e] = pol(50, 54, 25, d + 10); return `<circle class="pl-stem" cx="${x}" cy="${y}" r="5"/>${ov(a, b, 4)}${ov(c, e, 4)}`; }).join('')}`),
  plBasal: I(`${el('pl-ovary', 50, 54, 30, 40)}<path class="pl-out" d="M50,94 L50,84"/>${el('pl-ovule', 50, 74, 9, 11)}`),

  // Symmetry
  symActino: I(`${front(50, 52, 22, 'b')}${thru(90)}${thru(30)}${thru(150)}`),
  symZygo: I(`${el('pl-petal', 50, 30, 22, 17)}${el('pl-petal', 26, 54, 10, 16, -30)}${el('pl-petal', 74, 54, 10, 16, 30)}${el('pl-petal', 50, 76, 17, 13)}<circle class="pl-anther" cx="50" cy="54" r="6"/><line class="pl-dash" x1="50" y1="6" x2="50" y2="100"/>`),

  // Whorls present
  complete: side({}),
  incomplete: side({ petals: false }),
  perfect: side({}),
  staminate: side({ pistil: false }),
  pistillate: side({ stamens: false }),

  // Plant sexuality
  dioecious: I(plant(28, ['m']) + plant(72, ['f'])),
  monoecious: I(plant(44, ['m', 'f'])),
  hermaph: I(plant(50, ['b'])),

  // Inflorescence types
  iSpike: I(`${sl('M50,106 L50,14')}${[88, 76, 64, 52, 40, 28].map((y, i) => fl(i % 2 ? 57 : 43, y, 5)).join('')}${fl(50, 16, 4)}`),
  iRaceme: I(`${sl('M50,106 L50,14')}${[90, 74, 58, 42, 28].map((y, i) => { const s = i % 2 ? 1 : -1; return sl(`M50,${y} L${50 + s * 16},${y - 8}`, 1.8) + fl(50 + s * 20, y - 10, 5); }).join('')}${fl(50, 13, 4)}`),
  iPanicle: I(`${sl('M50,106 L50,14')}${[86, 62, 40].map((y, i) => { const s = i % 2 ? 1 : -1; const m = 50 + s * 15; return sl(`M50,${y} L${50 + s * 32},${y - 14}`, 1.8) + sl(`M${m},${y - 7} L${m},${y - 16}`, 1.6) + fl(m, y - 19, 4) + fl(50 + s * 35, y - 16, 4); }).join('')}${fl(50, 12, 4)}`),
  iCatkin: I(`${sl('M24,6 Q36,12 42,22', 2)}${Array.from({ length: 9 }, (_, i) => { const [x, y] = bez([42, 22], [78, 58], [52, 102], i / 8); return el('pl-anther', x - 4, y, 3.4, 2.6) + el('pl-anther', x + 4, y + 2, 3.4, 2.6); }).join('')}`),
  iSpadix: I(`<path class="pl-leaf" d="M54,104 Q18,82 22,46 Q26,14 58,6 Q46,32 58,62 Q66,88 54,104 Z"/><rect class="pl-anther" x="52" y="24" width="14" height="70" rx="7"/>${[72, 80, 88].map((y) => `<circle class="pl-ovary" cx="56" cy="${y}" r="2.6"/><circle class="pl-ovary" cx="62" cy="${y + 3}" r="2.6"/>`).join('')}`),
  iHead: I(`${sl('M50,106 L50,64', 3)}${Array.from({ length: 14 }, (_, i) => { const d = (360 / 14) * i; const [x, y] = pol(50, 44, 26, d); return el('pl-petal', x, y, 4, 9, d + 90); }).join('')}<circle class="pl-anther" cx="50" cy="44" r="18"/>${[[44, 38], [56, 38], [50, 46], [42, 50], [58, 50], [50, 32], [50, 56]].map(([x, y]) => `<circle class="pl-out" cx="${x}" cy="${y}" r="3"/>`).join('')}`),
  iUmbel: I(`${sl('M50,106 L50,64')}${[-165, -138, -112, -68, -42, -15].map((d) => { const [x, y] = pol(50, 64, 40, d); return sl(`M50,64 L${x},${y}`, 1.8) + fl(x, y, 4.5); }).join('')}${sl('M50,64 L50,24', 1.8)}${fl(50, 24, 4.5)}`),
  iCorymb: I(`${sl('M50,106 L50,24')}${[[84, 12, 30], [72, 88, 28], [58, 26, 24], [46, 74, 22]].map(([y, x, ty]) => sl(`M50,${y} Q${x},${y - 20} ${x},${ty}`, 1.8) + fl(x, ty, 4.5)).join('')}${fl(50, 20, 4.5)}`),
  iCyme: I(`${sl('M50,106 L50,26')}${fl(50, 19, 7.5)}${sl('M50,58 L28,42', 2)}${sl('M50,58 L72,42', 2)}${fl(26, 40, 5.5)}${fl(74, 40, 5.5)}${sl('M50,86 L22,72', 2)}${sl('M50,86 L78,72', 2)}${fl(20, 70, 4.2)}${fl(80, 70, 4.2)}`),
  iFascicle: I(`${sl('M24,106 L78,6', 3)}${el('pl-leaf', 72, 66, 20, 7, 28)}${fl(38, 46, 5)}${fl(45, 38, 5)}${fl(34, 37, 5)}${sl('M51,58 L28,26', 1.6)}${fl(28, 25, 5)}${sl('M51,58 L44,22', 1.6)}${fl(44, 20, 5)}`),

  // Corolla shapes
  cRotate: I(`${Array.from({ length: 5 }, (_, i) => { const d = 72 * i - 90; const [x, y] = pol(50, 52, 22, d); return `<path class="pl-petal" d="M50,52 Q${pol(50, 52, 24, d - 22).join(',')} ${pol(50, 52, 42, d).join(',')} Q${pol(50, 52, 24, d + 22).join(',')} 50,52 Z"/>`; }).join('')}<circle class="pl-anther" cx="50" cy="52" r="6"/>`),
  cCup: I(`${stalk}<path class="pl-petal" d="M26,30 L34,42 L42,28 L50,40 L58,28 L66,42 L74,30 Q76,76 50,90 Q24,76 26,30 Z"/>`),
  cBell: I(`${stalk}<path class="pl-petal" d="M16,28 L26,34 L33,24 L41,33 L50,22 L59,33 L67,24 L74,34 L84,28 Q70,40 66,58 Q62,80 58,94 L42,94 Q38,80 34,58 Q30,40 16,28 Z"/>`),
  cUrn: I(`${stalk}<path class="pl-petal" d="M44,44 Q24,50 25,70 Q27,96 50,96 Q73,96 75,70 Q76,50 56,44 L56,32 L64,24 L56,27 L50,22 L44,27 L36,24 L44,32 Z"/>`),
  cFunnel: I(`${stalk}<path class="pl-petal" d="M46,96 L54,96 L80,30 L20,30 Z"/>${el('pl-petal', 50, 30, 30, 7)}`),
  cTube: I(`${stalk}<path class="pl-petal" d="M44,96 L44,32 L36,22 L45,28 L50,18 L55,28 L64,22 L56,32 L56,96 Z"/>`),
  cSalver: I(`${stalk}<path class="pl-petal" d="M46,96 L46,44 L54,44 L54,96 Z"/>${el('pl-petal', 34, 42, 16, 6, -6)}${el('pl-petal', 66, 42, 16, 6, 6)}${el('pl-petal', 50, 40, 12, 5)}`),
  cLigule: I(`${el('pl-ovary', 50, 102, 6, 5)}<path class="pl-petal" d="M36,84 L36,22 L41,13 L46,21 L50,12 L54,21 L59,13 L64,22 L64,84 Q50,90 36,84 Z"/><rect class="pl-petal" x="44" y="82" width="12" height="16" rx="3"/>`),
  cLabiate: I(`${stalk}<path class="pl-petal" d="M44,96 Q42,74 48,58 L60,62 Q54,78 56,96 Z"/><path class="pl-petal" d="M46,60 Q36,26 64,18 Q72,40 60,62 Z"/>${el('pl-petal', 72, 70, 18, 8, 22)}`),
  cPapilio: I(`${sl('M32,76 L20,104', 3)}${el('pl-petal', 58, 40, 30, 32)}${el('pl-petal', 48, 64, 24, 12, -16)}<path class="pl-sepal" d="M26,72 Q50,98 82,74 Q58,84 26,72 Z"/>`),
  cRose: I(`${Array.from({ length: 5 }, (_, i) => { const [x, y] = pol(50, 52, 24, 72 * i - 90); return `<circle class="pl-petal" cx="${x}" cy="${y}" r="14"/>`; }).join('')}<circle class="pl-anther" cx="50" cy="52" r="9"/>`),
  cCaryo: I(`${Array.from({ length: 5 }, (_, i) => { const d = 72 * i - 90; const [a, b] = pol(50, 52, 9, d); const [c, e] = pol(50, 52, 22, d); const [x, y] = pol(50, 52, 33, d); return `<line class="pl-fil" x1="${a}" y1="${b}" x2="${c}" y2="${e}" style="stroke:var(--pl-petal-e);stroke-width:3"/>${el('pl-petal', x, y, 9, 11, d + 90)}`; }).join('')}<circle class="pl-anther" cx="50" cy="52" r="7"/>`),
  cCross: I(`${[45, 135, 225, 315].map((d) => { const [x, y] = pol(50, 52, 22, d); return el('pl-petal', x, y, 10, 17, d + 90); }).join('')}<circle class="pl-anther" cx="50" cy="52" r="6"/>`)
};
