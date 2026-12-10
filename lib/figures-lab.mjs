/*
 * Inorganic lab drawings. Same rules as lib/figures.mjs: shapes here, every word in the topic file.
 * LICON: small test-tube and flame icons for figureGrid blocks (viewBox 0 0 100 110).
 * The fill colours are the colours the lab reports record (content, not theme), so they are fixed;
 * every shape keeps a theme-coloured outline so white solids still show on the light theme.
 * Every icon is used next to a text label that names the colour: colour is never the only cue.
 */

const I = (body) => `<svg viewBox="0 0 100 110" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;

/** Colours named in the reports. */
export const C = {
  white: '#f3f2ee',
  black: '#1c1c1c',
  yellow: '#e6c229',
  paleYellow: '#efe2a0',
  pastelYellow: '#f1df8a',
  goldYellow: '#e0a81e',
  orange: '#e0822a',
  yellowOrange: '#efa42c',
  red: '#c0392b',
  bloodRed: '#8c1a1a',
  brickRed: '#a8432c',
  carmine: '#b01e3c',
  reddishBrown: '#8a3a1e',
  orangeBrown: '#a85c22',
  brown: '#6e4424',
  darkBrown: '#45291a',
  deepBlue: '#1f4fa6',
  paleBlue: '#a6c8e8',
  blue: '#2f6cc0',
  blueBlack: '#1e2346',
  green: '#4f9346',
  paleGreen: '#9cc48a',
  greyGreen: '#7f907a',
  yellowGreen: '#a9c63a',
  pink: '#e7a3b6',
  lightPink: '#f2c9cf',
  violet: '#7446a8',
  lilac: '#b89ad8',
  purple: '#6b3d8f',
  clear: null
};

const glass = 'fill:var(--surface);stroke:var(--text);stroke-width:3;stroke-linejoin:round';
const edge = 'stroke:var(--text);stroke-width:1.5;stroke-linejoin:round';
const fill = (c) => (c ? `fill:${c};${edge}` : `fill:none;stroke:none`);
const TUBE = 'M34,6 L66,6 L66,84 Q66,104 50,104 Q34,104 34,84 Z';
const liquid = (top) => `M37,${top} L63,${top} L63,84 Q63,101 50,101 Q37,101 37,84 Z`;
const bottom = (top) => `M37,${top} L63,${top} L63,84 Q63,101 50,101 Q37,101 37,84 Z`;

/** Test tube: sol = solution colour (null = clear), ppt = precipitate colour at the bottom (null = none). */
export function tube(sol, ppt) {
  return I(
    `<path style="${glass}" d="${TUBE}"/>` +
      `<path style="${sol ? fill(sol) : 'fill:var(--surface-2,var(--surface));stroke:var(--text);stroke-width:1;stroke-dasharray:3 3'}" d="${liquid(38)}"/>` +
      (ppt ? `<path style="${fill(ppt)}" d="${bottom(72)}"/><circle style="${fill(ppt)}" cx="44" cy="65" r="2.6"/><circle style="${fill(ppt)}" cx="56" cy="60" r="2.2"/>` : '')
  );
}

/** Two liquid layers: top (aqueous) and bottom (chloroform or acid). */
export function layers(top, low) {
  return I(`<path style="${glass}" d="${TUBE}"/><path style="${top ? fill(top) : 'fill:none;stroke:var(--text);stroke-width:1;stroke-dasharray:3 3'}" d="M37,34 L63,34 L63,66 L37,66 Z"/><path style="${fill(low)}" d="${bottom(66)}"/>`);
}

/** Test tube with gas bubbles rising and fumes above (gas colour, or null for colourless). */
export function gas(fume) {
  const f = fume ? `stroke:${fume}` : 'stroke:var(--text)';
  return I(
    `<path style="${glass}" d="${TUBE}"/><path style="fill:none;stroke:var(--text);stroke-width:1;stroke-dasharray:3 3" d="${liquid(48)}"/>` +
      `<circle style="fill:none;${edge}" cx="46" cy="88" r="3"/><circle style="fill:none;${edge}" cx="55" cy="76" r="3.5"/><circle style="fill:none;${edge}" cx="47" cy="63" r="2.5"/>` +
      `<path style="fill:none;${f};stroke-width:4;stroke-linecap:round" d="M42,30 Q36,22 42,14 Q48,6 42,0 M58,30 Q52,22 58,14 Q64,6 58,0"/>`
  );
}

/** Brown ring test: clear solution above, clear acid below, a brown ring where they meet. */
export function ring() {
  return I(
    `<path style="${glass}" d="${TUBE}"/><path style="fill:none;stroke:var(--text);stroke-width:1;stroke-dasharray:3 3" d="${liquid(34)}"/>` +
      `<path style="fill:none;stroke:var(--text);stroke-width:1" d="M37,66 L63,66"/><rect style="${fill(C.brown)}" x="37" y="60" width="26" height="9" rx="2"/>`
  );
}

/** Flame on a burner, flat fill in the recorded colour. */
export function flame(c) {
  return I(
    `<path style="fill:${c};stroke:var(--text);stroke-width:2.5;stroke-linejoin:round" d="M50,6 Q74,34 70,58 Q66,78 50,80 Q34,78 30,58 Q28,40 42,24 Q44,38 52,40 Q46,22 50,6 Z"/>` +
      `<rect style="fill:var(--surface);stroke:var(--text);stroke-width:3" x="40" y="82" width="20" height="16" rx="2"/><rect style="fill:var(--surface);stroke:var(--text);stroke-width:3" x="26" y="98" width="48" height="8" rx="3"/>`
  );
}

/** Mirror coat on the tube wall (silver mirror test). */
export function mirror() {
  return I(`<path style="${glass}" d="${TUBE}"/><path style="fill:#9aa0a6;${edge}" d="M37,40 L44,40 L44,98 Q37,94 37,84 Z M56,40 L63,40 L63,84 Q63,94 56,98 Z"/><path style="fill:none;stroke:var(--text);stroke-width:1;stroke-dasharray:3 3" d="M44,40 L56,40 L56,98 L44,98 Z"/>`);
}

/** Watch glass with a moist litmus strip (ammonia test). */
export function litmus(c) {
  return I(`<path style="fill:none;stroke:var(--text);stroke-width:3;stroke-linecap:round" d="M10,30 Q50,52 90,30"/><rect style="fill:${c};${edge}" x="34" y="40" width="32" height="10" rx="2"/><path style="${glass}" d="M28,58 L72,58 L68,100 L32,100 Z"/><path style="fill:none;stroke:var(--text);stroke-width:1;stroke-dasharray:3 3" d="M31,74 L69,74"/>`);
}

/** Crystals or powder on a watch glass (preparations). */
export function crystals(c = C.white) {
  return I(`<path style="fill:none;stroke:var(--text);stroke-width:3;stroke-linecap:round" d="M8,70 Q50,96 92,70"/>` + [[30, 66], [44, 60], [58, 64], [70, 70], [38, 74], [52, 74], [64, 78]].map(([x, y]) => `<path style="fill:${c};${edge}" d="M${x},${y - 9} L${x + 7},${y} L${x},${y + 7} L${x - 7},${y} Z"/>`).join(''));
}

/** Labelled bottle (stored product). */
export function bottle(c) {
  return I(`<rect style="fill:var(--surface);stroke:var(--text);stroke-width:3" x="40" y="6" width="20" height="14" rx="2"/><path style="fill:${c};stroke:var(--text);stroke-width:3;stroke-linejoin:round" d="M36,20 L64,20 L64,30 Q80,36 80,52 L80,98 Q80,104 74,104 L26,104 Q20,104 20,98 L20,52 Q20,36 36,30 Z"/><rect style="fill:var(--surface);stroke:var(--text);stroke-width:2" x="28" y="58" width="44" height="28" rx="3"/>`);
}

/* ---------- Diagrams ---------- */

// Brown ring test (Ex. 9 p. 10): FeSO4 + nitrate on top, concentrated H2SO4 poured down the side settles below; ring at the interface.
const brownring = {
  vb: [640, 380],
  body: `<path class="dg-box" d="M270,24 L370,24 L370,300 Q370,356 320,356 Q270,356 270,300 Z"/>
  <path style="fill:#e9e3c6;stroke:var(--text);stroke-width:1.5" d="M276,96 L364,96 L364,214 L276,214 Z"/>
  <path style="fill:${C.brown};stroke:var(--text);stroke-width:1.5" d="M276,214 L364,214 L364,232 L276,232 Z"/>
  <path style="fill:var(--surface);stroke:var(--text);stroke-width:1.5;stroke-dasharray:5 4" d="M276,232 L364,232 L364,300 Q364,350 320,350 Q276,350 276,300 Z"/>
  <path class="dg-arrow" d="M392,40 Q378,60 372,120"/><polygon class="dg-head" points="372,134 365,118 379,118"/>`,
  pins: {
    top: { at: [320, 150], to: [200, 150], align: 'r' },
    ring: { at: [345, 223], to: [440, 223], align: 'l' },
    acid: { at: [320, 300], to: [200, 300], align: 'r' },
    pour: { at: [392, 40], to: [410, 40], align: 'l' }
  }
};

export const LAB = { brownring };
