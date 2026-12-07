/*
 * Simple labelled drawings for the "diagram" block.
 * Each drawing holds shapes only. Every label word comes from the topic file (labels: { key: 'text' }),
 * so the words stay with the book-checked content. Pins: at = the point a leader line touches (or null),
 * to = where the label sits, align = l (label starts there), r (label ends there) or c (centered).
 * Fills use classes styled in site.css, so both themes work.
 */
import { BOT } from './figures-bot.mjs';
import { PER } from './figures-persp.mjs';
import { LAB } from './figures-lab.mjs';

const tri = (x, y, dir) => {
  const p = { r: `${x},${y} ${x - 12},${y - 7} ${x - 12},${y + 7}`, d: `${x},${y} ${x - 7},${y - 12} ${x + 7},${y - 12}` }[dir];
  return `<polygon class="dg-head" points="${p}"/>`;
};


// Straight arrow with a head that points along the line.
const arr = (x1, y1, x2, y2) => {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const ex = (x2 - 10 * Math.cos(a)).toFixed(1), ey = (y2 - 10 * Math.sin(a)).toFixed(1);
  const deg = ((a * 180) / Math.PI).toFixed(1);
  return `<line class="dg-arrow" x1="${x1}" y1="${y1}" x2="${ex}" y2="${ey}"/>` + tri(x2, y2, 'r').replace('class="dg-head"', `class="dg-head" transform="rotate(${deg} ${x2} ${y2})"`);
};

// Simplified periodic table: 18 group columns, periods 1–7. Named families shaded.
const groupGrid = () => {
  let out = '';
  for (let g = 1; g <= 18; g++) {
    const top = g === 1 || g === 18 ? 1 : g >= 3 && g <= 12 ? 4 : 2;
    const named = !(g >= 4 && g <= 10);
    for (let p = top; p <= 7; p++) out += `<rect class="${named ? 'dg-cell' : 'dg-box'}" x="${14 + (g - 1) * 34}" y="${150 + (p - 1) * 20}" width="30" height="18" rx="3"/>`;
  }
  return out;
};
const cx = (g) => 29 + (g - 1) * 34;
const LX = (v) => (40 + (Math.log10(v) + 1) * 112).toFixed(1); // log ppm axis, 0.1 at x=40

export const ART = {
  tooth: {
    vb: [640, 360],
    body: `<g transform="translate(140 0)">
  <rect class="dg-bone" x="40" y="215" width="320" height="135" rx="14"/>
  <path class="dg-lig" d="M130,190 L138,320 Q148,348 162,320 L178,215 M222,215 L238,320 Q252,348 262,320 L270,190"/>
  <path class="dg-gum" d="M40,200 Q90,168 128,174 L272,174 Q310,168 360,200 L360,236 L40,236 Z"/>
  <path class="dg-dentin" d="M130,90 Q140,50 170,60 Q200,40 230,60 Q260,50 270,90 L272,180 L262,320 Q252,345 238,320 L222,215 Q200,205 178,215 L162,320 Q148,345 138,320 L128,180 Z"/>
  <path class="dg-enamel" d="M130,90 Q140,50 170,60 Q200,40 230,60 Q260,50 270,90 L272,180 L258,182 L256,102 Q230,80 200,88 Q170,80 144,102 L142,182 L128,180 Z"/>
  <path class="dg-pulp" d="M168,110 Q200,98 232,110 L234,180 L252,302 L244,305 L222,206 Q200,196 178,206 L156,305 L148,302 L166,180 Z"/>
  <path class="dg-cem" d="M128,182 L138,320 Q148,345 162,320 L178,215 M222,215 L238,320 Q252,345 262,320 L272,182"/>
</g>`,
    pins: {
      enamel: { at: [402, 72], to: [515, 55], align: 'l' },
      dentin: { at: [388, 140], to: [515, 120], align: 'l' },
      pulp: { at: [355, 150], to: [515, 185], align: 'l' },
      ligament: { at: [409, 280], to: [515, 280], align: 'l' },
      gum: { at: [215, 195], to: [165, 190], align: 'r' },
      cementum: { at: [273, 262], to: [165, 262], align: 'r' },
      jawbone: { at: [230, 320], to: [165, 330], align: 'r' }
    }
  },

  radiation: {
    vb: [640, 290],
    body: `<rect class="dg-tissue" x="230" y="30" width="370" height="220" rx="16"/>
  <circle class="dg-src" cx="58" cy="140" r="18"/>
  <line class="dg-ray dg-ray-a" x1="90" y1="80" x2="240" y2="80"/><line class="dg-stop" x1="242" y1="72" x2="242" y2="88"/>
  <line class="dg-ray dg-ray-b" x1="90" y1="145" x2="300" y2="145"/><line class="dg-stop" x1="302" y1="137" x2="302" y2="153"/>
  <line class="dg-ray dg-ray-g" x1="90" y1="210" x2="618" y2="210"/>${tri(632, 210, 'r')}`,
    pins: {
      alpha: { at: null, to: [95, 58], align: 'l', w: 55 },
      beta: { at: null, to: [95, 123], align: 'l', w: 55 },
      gamma: { at: null, to: [95, 188], align: 'l', w: 55 },
      tissue: { at: null, to: [415, 272], align: 'c' }
    }
  },

  compartments: {
    vb: [640, 320],
    body: `<rect class="dg-box" x="20" y="20" width="600" height="220" rx="18"/>
  <ellipse class="dg-cell" cx="165" cy="130" rx="130" ry="92"/>
  <rect class="dg-vessel" x="450" y="34" width="150" height="192" rx="60"/>
  <path class="dg-brace" d="M310,256 L310,268 L600,268 L600,256"/>`,
    pins: {
      intracellular: { at: null, to: [165, 108], align: 'c' },
      intracellularIons: { at: null, to: [165, 148], align: 'c' },
      interstitial: { at: null, to: [372, 130], align: 'c' },
      plasma: { at: null, to: [525, 130], align: 'c' },
      extracellular: { at: null, to: [455, 296], align: 'c' }
    }
  },

  gitract: {
    vb: [640, 450],
    body: `<path class="dg-tube" d="M235,412 L228,300 Q228,287 241,287 L400,287 Q413,287 413,300 L413,395 Q413,410 398,412 L345,414 L338,428"/>
  <path class="dg-tube2" d="M302,256 C268,282 255,300 282,312 C330,330 382,300 376,330 C370,356 272,336 268,360 C266,386 338,396 362,376"/>
  <ellipse class="dg-organ" cx="320" cy="40" rx="42" ry="20"/>
  <rect class="dg-organ" x="309" y="58" width="22" height="30" rx="6"/>
  <rect class="dg-organ" x="312" y="86" width="16" height="80" rx="6"/>
  <path class="dg-organ" d="M316,158 C410,148 432,215 402,250 C376,282 322,272 300,256 C330,240 336,212 316,158 Z"/>
  <circle class="dg-organ" cx="337" cy="436" r="7"/>`,
    pins: {
      oral: { at: [300, 40], to: [180, 40], align: 'r' },
      pharynx: { at: [331, 72], to: [470, 72], align: 'l' },
      esophagus: { at: [312, 125], to: [180, 125], align: 'r' },
      stomach: { at: [395, 205], to: [470, 195], align: 'l' },
      small: { at: [272, 352], to: [180, 352], align: 'r' },
      large: { at: [413, 340], to: [470, 330], align: 'l' },
      rectum: { at: [342, 421], to: [470, 410], align: 'l' },
      anus: { at: [330, 436], to: [180, 436], align: 'r' }
    }
  },

  proton: {
    vb: [640, 220],
    body: `<rect class="dg-cell" x="40" y="60" width="190" height="60" rx="12"/>
  <rect class="dg-cell" x="410" y="60" width="190" height="60" rx="12"/>
  <path class="dg-arrow" d="M235,80 Q320,20 398,74"/>${tri(406, 80, 'r').replace('class="dg-head"', 'class="dg-head" transform="rotate(38 406 80)"')}
  <line class="dg-arrow" x1="135" y1="122" x2="135" y2="148"/>${tri(135, 158, 'd')}
  <line class="dg-arrow" x1="505" y1="122" x2="505" y2="148"/>${tri(505, 158, 'd')}
  <rect class="dg-box dg-edge" x="40" y="160" width="190" height="50" rx="12"/>
  <rect class="dg-box dg-edge" x="410" y="160" width="190" height="50" rx="12"/>`,
    pins: {
      acid: { at: null, to: [135, 90], align: 'c' },
      base: { at: null, to: [505, 90], align: 'c' },
      proton: { at: null, to: [320, 30], align: 'c' },
      conjugateBase: { at: null, to: [135, 185], align: 'c' },
      conjugateAcid: { at: null, to: [505, 185], align: 'c' }
    }
  },

  antidotes: {
    vb: [640, 250],
    body: `<rect class="dg-box" x="10" y="10" width="200" height="230" rx="14"/>
  <rect class="dg-box" x="220" y="10" width="200" height="230" rx="14"/>
  <rect class="dg-box" x="430" y="10" width="200" height="230" rx="14"/>
  <circle class="dg-cell" cx="72" cy="70" r="24"/><line class="dg-arrow" x1="102" y1="70" x2="122" y2="70"/>${tri(132, 70, 'r')}
  <circle class="dg-cell" cx="160" cy="70" r="24"/><rect class="dg-poison" x="176" y="44" width="16" height="16" rx="3"/>
  <rect class="dg-poison" x="262" y="58" width="24" height="24" rx="4"/><line class="dg-arrow" x1="296" y1="70" x2="330" y2="70"/>${tri(340, 70, 'r')}
  <circle class="dg-safe" cx="372" cy="70" r="16"/>
  <rect class="dg-block" x="470" y="44" width="70" height="56" rx="8"/>
  <rect class="dg-poison" x="544" y="50" width="14" height="14" rx="3"/><rect class="dg-poison" x="544" y="72" width="14" height="14" rx="3"/>
  <rect class="dg-poison" x="498" y="28" width="14" height="14" rx="3"/><rect class="dg-poison" x="498" y="102" width="14" height="14" rx="3"/>`,
    pins: {
      physiological: { at: null, to: [110, 150], align: 'c' },
      physiologicalText: { at: null, to: [110, 192], align: 'c', sub: true },
      chemical: { at: null, to: [320, 150], align: 'c' },
      chemicalText: { at: null, to: [320, 192], align: 'c', sub: true },
      mechanical: { at: null, to: [530, 150], align: 'c' },
      mechanicalText: { at: null, to: [530, 192], align: 'c', sub: true }
    }
  },

  groups: {
    vb: [640, 456],
    body: groupGrid(),
    pins: {
      g1: { at: [cx(1), 148], to: [cx(1) + 6, 20], align: 'l', w: 45 },
      g2: { at: [cx(2), 168], to: [cx(2) + 6, 46], align: 'l', w: 45 },
      g3: { at: [cx(3), 208], to: [cx(3) + 6, 72], align: 'l', w: 50 },
      g11: { at: [cx(11), 208], to: [cx(11) + 6, 98], align: 'l', w: 40 },
      g12: { at: [cx(12), 208], to: [cx(12) + 6, 124], align: 'l', w: 40 },
      g13: { at: [cx(13), 290], to: [cx(13) - 6, 312], align: 'r', w: 45 },
      g14: { at: [cx(14), 290], to: [cx(14) - 6, 338], align: 'r', w: 45 },
      g15: { at: [cx(15), 290], to: [cx(15) - 6, 364], align: 'r', w: 45 },
      g16: { at: [cx(16), 290], to: [cx(16) - 6, 390], align: 'r', w: 45 },
      g17: { at: [cx(17), 290], to: [cx(17) - 6, 416], align: 'r', w: 45 },
      g18: { at: [cx(18), 290], to: [cx(18) - 6, 442], align: 'r', w: 45 }
    }
  },

  buffer: {
    vb: [640, 290],
    body: `<rect class="dg-box dg-edge" x="116" y="86" width="408" height="98" rx="16"/>
  <rect class="dg-cell" x="122" y="92" width="194" height="86" rx="12"/>
  <rect class="dg-cell" x="324" y="92" width="194" height="86" rx="12"/>
  ${arr(220, 40, 220, 88)}${arr(420, 40, 420, 88)}${arr(220, 186, 220, 222)}${arr(420, 186, 420, 222)}`,
    pins: {
      acidIn: { at: null, to: [220, 22], align: 'c' },
      baseIn: { at: null, to: [420, 22], align: 'c' },
      buffer: { at: null, to: [108, 135], align: 'r', w: 16 },
      salt: { at: null, to: [220, 135], align: 'c' },
      weakAcid: { at: null, to: [420, 135], align: 'c' },
      acidOut: { at: null, to: [220, 256], align: 'c' },
      baseOut: { at: null, to: [420, 256], align: 'c' }
    }
  },

  iron: {
    vb: [640, 300],
    body: `<rect class="dg-box dg-edge" x="10" y="105" width="170" height="90" rx="14"/>
  <rect class="dg-box dg-edge" x="235" y="105" width="170" height="90" rx="14"/>
  <rect class="dg-cell" x="460" y="6" width="170" height="138" rx="14"/>
  <rect class="dg-cell" x="460" y="156" width="170" height="138" rx="14"/>
  ${arr(184, 150, 231, 150)}${arr(409, 133, 456, 90)}${arr(409, 167, 456, 210)}`,
    pins: {
      absorb: { at: null, to: [95, 128], align: 'c', w: 26 },
      absorbText: { at: null, to: [95, 164], align: 'c', w: 26, sub: true },
      transport: { at: null, to: [320, 128], align: 'c', w: 26 },
      transportText: { at: null, to: [320, 164], align: 'c', w: 26, sub: true },
      store: { at: null, to: [545, 28], align: 'c', w: 26 },
      storeText: { at: null, to: [545, 86], align: 'c', w: 26, sub: true },
      use: { at: null, to: [545, 178], align: 'c', w: 26 },
      useText: { at: null, to: [545, 236], align: 'c', w: 26, sub: true }
    }
  },

  acidbase: {
    vb: [640, 330],
    body: `<rect class="dg-cell" x="130" y="0" width="250" height="44" rx="10"/>
  <rect class="dg-cell" x="390" y="0" width="250" height="44" rx="10"/>
  <rect class="dg-box dg-edge" x="0" y="54" width="120" height="133" rx="10"/>
  <rect class="dg-box dg-edge" x="0" y="197" width="120" height="133" rx="10"/>
  <rect class="dg-box" x="130" y="54" width="250" height="133" rx="10"/>
  <rect class="dg-box" x="390" y="54" width="250" height="133" rx="10"/>
  <rect class="dg-box" x="130" y="197" width="250" height="133" rx="10"/>
  <rect class="dg-box" x="390" y="197" width="250" height="133" rx="10"/>`,
    pins: {
      acidosis: { at: null, to: [255, 22], align: 'c', w: 38 },
      alkalosis: { at: null, to: [515, 22], align: 'c', w: 38 },
      metabolic: { at: null, to: [60, 120], align: 'c', w: 17 },
      respiratory: { at: null, to: [60, 263], align: 'c', w: 17 },
      metAcid: { at: null, to: [255, 88], align: 'c', w: 36 },
      metAcidText: { at: null, to: [255, 140], align: 'c', w: 36, sub: true },
      metAlk: { at: null, to: [515, 88], align: 'c', w: 36 },
      metAlkText: { at: null, to: [515, 140], align: 'c', w: 36, sub: true },
      respAcid: { at: null, to: [255, 231], align: 'c', w: 36 },
      respAcidText: { at: null, to: [255, 283], align: 'c', w: 36, sub: true },
      respAlk: { at: null, to: [515, 231], align: 'c', w: 36 },
      respAlkText: { at: null, to: [515, 283], align: 'c', w: 36, sub: true }
    }
  },

  seesaw: {
    vb: [640, 270],
    body: `<rect class="dg-box dg-edge" x="50" y="34" width="230" height="96" rx="14"/>
  <rect class="dg-box dg-edge" x="360" y="34" width="230" height="96" rx="14"/>
  <rect class="dg-block" x="30" y="132" width="580" height="10" rx="4"/>
  <polygon class="dg-cell" points="320,142 285,200 355,200"/>
  <path class="dg-brace" d="M240,201 L400,201"/>`,
    pins: {
      left: { at: null, to: [165, 64], align: 'c', w: 34 },
      leftText: { at: null, to: [165, 106], align: 'c', w: 34, sub: true },
      right: { at: null, to: [475, 64], align: 'c', w: 34 },
      rightText: { at: null, to: [475, 106], align: 'c', w: 34, sub: true },
      combo: { at: null, to: [320, 240], align: 'c', w: 70 }
    }
  },

  kill: {
    vb: [640, 250],
    body: `<rect class="dg-box" x="10" y="10" width="200" height="230" rx="14"/>
  <rect class="dg-box" x="220" y="10" width="200" height="230" rx="14"/>
  <rect class="dg-box" x="430" y="10" width="200" height="230" rx="14"/>
  <rect class="dg-poison" x="40" y="58" width="24" height="24" rx="4"/>${arr(72, 70, 120, 70)}
  <circle class="dg-cell" cx="158" cy="70" r="28"/><circle class="dg-safe" cx="180" cy="52" r="6"/><circle class="dg-safe" cx="184" cy="84" r="6"/>
  <rect class="dg-poison" x="250" y="58" width="24" height="24" rx="4"/>${arr(282, 70, 330, 70)}
  <circle class="dg-cell" cx="368" cy="70" r="28"/><rect class="dg-poison" x="386" y="46" width="11" height="11" rx="2"/><rect class="dg-poison" x="390" y="78" width="11" height="11" rx="2"/>
  <circle class="dg-cell" cx="530" cy="70" r="28"/>
  <rect class="dg-poison" x="494" y="40" width="12" height="12" rx="2"/><rect class="dg-poison" x="554" y="40" width="12" height="12" rx="2"/>
  <rect class="dg-poison" x="486" y="80" width="12" height="12" rx="2"/><rect class="dg-poison" x="562" y="82" width="12" height="12" rx="2"/>
  <rect class="dg-poison" x="524" y="102" width="12" height="12" rx="2"/>`,
    pins: {
      ox: { at: null, to: [110, 140], align: 'c' },
      oxText: { at: null, to: [110, 192], align: 'c', w: 29, sub: true },
      hal: { at: null, to: [320, 140], align: 'c' },
      halText: { at: null, to: [320, 192], align: 'c', w: 29, sub: true },
      prec: { at: null, to: [530, 140], align: 'c' },
      precText: { at: null, to: [530, 192], align: 'c', w: 29, sub: true }
    }
  },

  fluoride: {
    vb: [640, 220],
    body: `<line class="dg-axis" x1="40" y1="130" x2="600" y2="130"/>
  ${[0.1, 1, 10, 100, 1000, 10000].map((v, i) => `<line class="dg-axis" x1="${LX(v)}" y1="123" x2="${LX(v)}" y2="137"/><text class="dg-num" x="${LX(v)}" y="156" text-anchor="middle">${['0.1', '1', '10', '100', '1000', '10 000'][i]}</text>`).join('')}
  <text class="dg-num" x="600" y="178" text-anchor="end">ppm, log scale</text>
  <rect class="dg-cell" x="${LX(0.7)}" y="118" width="${(LX(1) - LX(0.7)).toFixed(1)}" height="24" rx="2"/>
  <rect class="dg-warn" x="${LX(2)}" y="118" width="${(LX(10) - LX(2)).toFixed(1)}" height="24" rx="2"/>
  <rect class="dg-cell" x="${LX(1000)}" y="118" width="${(LX(1500) - LX(1000)).toFixed(1)}" height="24" rx="2"/>`,
    pins: {
      paste: { at: [Number(LX(1225)), 116], to: [Number(LX(1225)) - 6, 30], align: 'r', w: 48 },
      water: { at: [Number(LX(0.85)), 116], to: [Number(LX(0.85)) + 6, 72], align: 'l', w: 45 },
      fluorosis: { at: [Number(LX(4)), 144], to: [Number(LX(4)) + 6, 200], align: 'l', w: 55 }
    }
  },

  tablet: {
    vb: [640, 300],
    body: `<path class="dg-box dg-edge" d="M30,20 L190,20 L135,88 L85,88 Z"/>
  <circle class="dg-cell" cx="82" cy="38" r="7"/><circle class="dg-cell" cx="110" cy="54" r="7"/><circle class="dg-cell" cx="138" cy="38" r="7"/><circle class="dg-cell" cx="112" cy="30" r="6"/>
  ${arr(110, 92, 110, 136)}
  <rect class="dg-block" x="40" y="140" width="140" height="60" rx="6"/><rect class="dg-box" x="95" y="140" width="30" height="45"/>
  <rect class="dg-block" x="225" y="140" width="140" height="60" rx="6"/><rect class="dg-box" x="280" y="140" width="30" height="45"/>
  <rect class="dg-box dg-edge" x="270" y="28" width="50" height="14" rx="3"/><rect class="dg-box dg-edge" x="283" y="42" width="24" height="90" rx="3"/>
  ${arr(372, 170, 404, 170)}
  <ellipse class="dg-cell" cx="440" cy="170" rx="30" ry="13"/>
  ${arr(476, 170, 508, 170)}
  <circle class="dg-cell" cx="532" cy="160" r="7"/><circle class="dg-cell" cx="552" cy="180" r="6"/><circle class="dg-cell" cx="574" cy="156" r="8"/><circle class="dg-cell" cx="594" cy="181" r="6"/><circle class="dg-cell" cx="612" cy="162" r="5"/>`,
    pins: {
      glidant: { at: [114, 104], to: [128, 100], align: 'l', w: 18 },
      antiAdhesive: { at: [307, 130], to: [345, 72], align: 'l', w: 24 },
      lubricant: { at: [240, 200], to: [246, 250], align: 'l', w: 21 },
      disintegrant: { at: [574, 192], to: [568, 252], align: 'r', w: 28 }
    }
  },

  contrast: {
    vb: [640, 270],
    body: `<rect class="dg-film" x="20" y="10" width="290" height="170" rx="10"/>
  <rect class="dg-film" x="330" y="10" width="290" height="170" rx="10"/>
  <rect class="dg-soft" x="55" y="36" width="220" height="118" rx="44"/>
  <rect class="dg-soft" x="365" y="36" width="220" height="118" rx="44"/>
  <path class="dg-lucent" d="M90,70 C140,36 180,136 240,92"/>
  <path class="dg-opaque" d="M400,70 C450,36 490,136 550,92"/>`,
    pins: {
      neg: { at: null, to: [165, 206], align: 'c', w: 45 },
      negText: { at: null, to: [165, 246], align: 'c', w: 45, sub: true },
      pos: { at: null, to: [475, 206], align: 'c', w: 45 },
      posText: { at: null, to: [475, 246], align: 'c', w: 45, sub: true }
    }
  }
};

// Botany drawings live in their own file.
Object.assign(ART, BOT, PER, LAB);
