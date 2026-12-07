/* 9.5 Diluents: polysaccharides and inorganic compounds. Source: pp. 117–119. */
export default {
  slug: 'starch-inorganic-diluents',
  number: '9.5',
  title: 'Diluents: polysaccharides and inorganic compounds',
  pages: [117, 119],
  intro: { html: 'Starches and cellulose are the polysaccharide diluents; calcium phosphates, sulfate and carbonate are the inorganic ones. Microcrystalline cellulose is gaining ground, while starch has drawbacks.', page: 117 },
  quick: [
    {
      type: 'table',
      id: 'mcc-uses',
      title: 'Microcrystalline cellulose uses',
      page: 118,
      columns: [{ label: 'Use' }, { label: 'Concentration (%)', recall: true }],
      rows: [
        ['Adsorbent', '20–90'],
        ['Anti-adherent', '5–20'],
        ['Capsule binder/diluent', '20–90'],
        ['Tablet disintegrant', '5–15'],
        ['Tablet binder/diluent', '20–90']
      ]
    },
    {
      type: 'table',
      id: 'inorganic-diluents',
      title: 'Inorganic diluents',
      page: [118, 119],
      columns: [{ label: 'Compound' }, { label: 'Key points', recall: true }],
      rows: [
        ['Dibasic calcium phosphate, anhydrous', 'Triclinic crystals; tablet and capsule diluent'],
        ['Dibasic calcium phosphate, dihydrate', 'Monoclinic crystals; same use as the anhydrous form'],
        ['Tribasic calcium phosphate', 'Anti-caking agent, buffering agent, tablet and capsule diluent'],
        ['Calcium sulfate', 'Dihydrate used in tablets and capsules; anhydrous form is hygroscopic, a desiccant, and hardens tablets'],
        ['Calcium carbonate', 'Diluent; dental base, buffer, dissolution aid, sugar-coating bulking agent, film-coating opacifier']
      ]
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Calcium diluents may <b>chelate tetracycline and ciprofloxacin</b>: do not use them with these drugs.', page: 119 },
        { html: 'Starch compresses <b>poorly</b> and expands after compression, lowering tablet strength.', page: 119 },
        { html: 'Anhydrous calcium sulfate is <b>not recommended</b> for oral tablets, capsules or powders.', page: 118 }
      ]
    }
  ],
  full: [
    {
      id: 'polysaccharides',
      title: 'Polysaccharide diluents',
      page: [117, 118],
      groups: [
        ['Starch', [
          ['An odorless, tasteless, fine white to off-white powder of tiny spherical or ovoid granules, shaped distinctively for each plant source.', 117],
          ['Chemically and microbiologically inert in normal storage; dry starch must be protected from high humidity.', 117],
          ['A binder, diluent and disintegrant in oral solid forms. As a diluent it is used in standardized triturates of colorants, potent drugs and herbal extracts to aid mixing.', 117],
          ['In dry-filled capsules it adjusts fill volume and improves powder flow, especially dried starches.', 117],
          ['At 3–10% w/w it acts as an anti-adherent and lubricant in tablet and capsule filling.', 117],
          ['Most importantly, a tablet and capsule disintegrant and a viscosity-increasing agent.', 117]
        ]],
        ['Modified starch', [
          ['Same appearance and chemical and microbiological properties as starch; shares its uses as diluent, disintegrant and viscosity-increasing agent.', 118],
          ['It does more in coating, emulsion stabilizing, emulsifying and modified-release processes.', 118]
        ]],
        ['Microcrystalline cellulose (USP 38 / NF 33)', [
          ['Purified, partially depolymerized cellulose: a white, odorless, tasteless powder of porous particles, stable in ambient conditions.', 118],
          ['A binder and diluent in oral tablets and capsules, usable in dry granulation, wet granulation and direct compression; also in cosmetics and foods.', 118],
          ['It may reduce friction during tablet ejection and help tablets disintegrate; certain spherical grades suit drug layering.', 118]
        ]]
      ]
    },
    {
      id: 'inorganic',
      title: 'Inorganic diluents',
      page: [118, 119],
      official: 'USP 38 / NF 33',
      groups: [
        ['Calcium phosphates', [
          ['Dibasic anhydrous calcium phosphate: white, odorless, tasteless powder or crystalline solid with triclinic crystals; a tablet and capsule diluent.', 118],
          ['Dibasic dihydrate calcium phosphate: like the anhydrous form in look and use, but with monoclinic crystals.', 118],
          ['Tribasic calcium phosphate: white, odorless, tasteless powder; an anti-caking agent, buffering agent and tablet and capsule diluent.', 118]
        ]],
        ['Calcium sulfate', [
          ['Chemically stable; a white or off-white, fine, odorless, tasteless powder or granules.', 118],
          ['The dihydrate is used in tablets and capsules; the granular form compacts well and disintegrates moderately.', 118],
          ['Anhydrous calcium sulfate is hygroscopic, so it is a desiccant. Its water uptake hardens tablets so they fail to disintegrate on storage, so it is not recommended for oral tablets, capsules or powders.', 118]
        ]],
        ['Calcium carbonate', [
          ['An odorless, tasteless white powder or crystals, used mainly in solid dosage forms as a diluent (see <a href="@ch05/calcium-magnesium-antacids#calcium-antacids">5.3 Calcium antacids</a>).', 118],
          ['Also a base for medicated dental preparations, a buffering agent and a dissolution aid in dispersible tablets.', 119],
          ['Also a bulking agent in tablet sugar-coating and an opacifier in tablet film-coating.', 119]
        ]]
      ]
    },
    {
      id: 'postscript',
      title: 'Choosing a diluent',
      page: 119,
      groups: [
        ['The book’s postscript', [
          'Mannitol suits compressible lozenges and chewable tablets, cooling the mouth through its negative heat of solution, but it is not popular because it is expensive (see <a href="@ch09/sugar-diluents#mannitol">9.4 Mannitol</a>).',
          'Starch is not a popular tablet diluent: it compresses poorly and expands after compression, which lowers tablet tensile strength.',
          'Microcrystalline cellulose is rapidly gaining popularity because it compresses well and disintegrates easily. Its best known brand is Avicel.',
          'Calcium phosphate dihydrate, tricalcium phosphate, calcium lactate hydrate and calcium carbonate are useful inorganic diluents.',
          'They should not be used with tetracycline or ciprofloxacin, since they may form chelates.'
        ]]
      ]
    }
  ],
  summary: [
    'Starch: inert; binder, diluent, disintegrant; 3–10% as anti-adherent and lubricant; poor compression and expansion make it unpopular as a diluent.',
    'Modified starch adds coating, emulsifying and modified-release roles. Microcrystalline cellulose (Avicel): compressible, disintegrates easily, 20–90% as binder or diluent.',
    'Calcium phosphates (anhydrous triclinic, dihydrate monoclinic, tribasic anti-caking), calcium sulfate (anhydrous hardens tablets), calcium carbonate.',
    'Calcium diluents may chelate tetracycline and ciprofloxacin.'
  ],
  rapid: [
    ['Starch level that acts as anti-adherent and lubricant', '3–10% w/w', 117],
    ['Best known microcrystalline cellulose brand', 'Avicel', 119],
    ['Microcrystalline cellulose level (%) as tablet disintegrant', '5–15', 118],
    ['Crystal form of dibasic anhydrous calcium phosphate', 'triclinic', 118],
    ['Crystal form of dibasic dihydrate calcium phosphate', 'monoclinic', 118],
    ['Drugs that may chelate with calcium diluents', 'tetracycline and ciprofloxacin', 119]
  ],
  questions: [
    ['ch09-si-starch-why', 'u', 119, 'Why is starch not a popular tablet diluent?', ['It compresses poorly and expands after compression, lowering tablet strength', 'This is the book’s reason (p. 119).'], ['It is too expensive', 'Expense is the objection to mannitol (p. 119).'], ['It browns by the Maillard reaction', 'That is lactose (p. 115).'], ['It is chemically reactive in storage', 'Starch is chemically and microbiologically inert (p. 117).']],
    ['ch09-si-mcc', 'u', 119, 'Why is microcrystalline cellulose rapidly gaining popularity?', ['It is compressible and disintegrates easily', 'This is the book’s reason (p. 119).'], ['It is the sweetest diluent', 'Microcrystalline cellulose is tasteless (p. 118).'], ['It forms chelates with antibiotics', 'Calcium diluents may do that (p. 119).'], ['It is hygroscopic and works as a desiccant', 'That is anhydrous calcium sulfate (p. 118).']],
    ['ch09-si-chelate', 'r', 119, 'Which diluent should not be used for tetracycline tablets?', ['Calcium carbonate', 'Calcium diluents may chelate tetracycline (p. 119).'], ['Microcrystalline cellulose', 'The chelation warning covers the calcium diluents (p. 119).'], ['Lactose', 'The chelation warning covers the calcium diluents (p. 119).'], ['Mannitol', 'The chelation warning covers the calcium diluents (p. 119).']],
    ['ch09-si-caso4', 'u', 118, 'Why is anhydrous calcium sulfate not recommended for oral tablets?', ['It takes up water, hardening tablets so they fail to disintegrate', 'This is the book’s reason (p. 118).'], ['It turns brown on storage', 'Lactose and sucrose brown (p. 115).'], ['It is too sweet', 'Calcium sulfate is tasteless (p. 118).'], ['It forms monoclinic crystals', 'That describes dibasic dihydrate calcium phosphate (p. 118).']],
    ['ch09-si-triclinic', 'u', 118, 'How do the two dibasic calcium phosphates differ?', ['The anhydrous form has triclinic crystals; the dihydrate has monoclinic crystals', 'This is the book’s distinction (p. 118).'], ['The anhydrous form has monoclinic crystals; the dihydrate has triclinic crystals', 'This reverses the book (p. 118).'], ['Only the dihydrate is a diluent', 'Both are tablet and capsule diluents (p. 118).'], ['The anhydrous form is an anti-caking agent', 'That is tribasic calcium phosphate (p. 118).']],
    ['ch09-si-starch-lube', 'r', 117, 'At what level does starch act as an anti-adherent and lubricant?', ['3–10% w/w', 'This is the book’s range (p. 117).'], ['20–90%', 'That is microcrystalline cellulose as binder or diluent (p. 118).'], ['50–67%', 'That is sucrose syrup as binder and coating (p. 116).'], ['5–15%', 'That is microcrystalline cellulose as a tablet disintegrant (p. 118).']],
    ['ch09-ap-cipro', 'ap', 119, 'A ciprofloxacin tablet needs a diluent. Which should be avoided?', ['Dibasic calcium phosphate', 'Calcium diluents may chelate tetracycline and ciprofloxacin (p. 119).'], ['Microcrystalline cellulose', 'It is a binder and diluent with no such warning (p. 118).'], ['Lactose', 'Its warning is browning with amines (p. 115).'], ['Mannitol', 'Its drawback is cost (p. 116).']]
  ]
};
