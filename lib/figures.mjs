/*
 * Simple labelled drawings for the "diagram" block.
 * Each drawing holds shapes only. Every label word comes from the topic file (labels: { key: 'text' }),
 * so the words stay with the book-checked content. Pins: at = the point a leader line touches (or null),
 * to = where the label sits, align = l (label starts there), r (label ends there) or c (centered).
 * Fills use classes styled in site.css, so both themes work.
 */

const tri = (x, y, dir) => {
  const p = { r: `${x},${y} ${x - 12},${y - 7} ${x - 12},${y + 7}`, d: `${x},${y} ${x - 7},${y - 12} ${x + 7},${y - 12}` }[dir];
  return `<polygon class="dg-head" points="${p}"/>`;
};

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
  }
};
