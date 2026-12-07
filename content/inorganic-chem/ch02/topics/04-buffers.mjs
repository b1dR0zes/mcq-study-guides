/* 2.4 Buffers. Source: pp. 30–33. */
const S = (n) => `<sub>${n}</sub>`;
export default {
  slug: 'buffers',
  number: '2.4',
  title: 'Buffers',
  pages: [30, 33],
  intro: { html: 'A buffer resists big pH changes when a little acid or base is added. The book covers how buffers work, how to choose one, the phosphate and borate systems, and the standard buffer solutions used in analysis.', page: 30 },
  quick: [
    {
      type: 'diagram',
      id: 'buffer-action',
      art: 'buffer',
      title: 'How an acetic acid–acetate buffer works',
      page: 30,
      caption: 'A weak acid and its salt resist drastic pH change when small amounts of acid or base are added.',
      labels: { acidIn: 'Acid added', baseIn: 'Base added', buffer: 'Buffer', salt: 'Acetate (the salt)', weakAcid: 'Acetic acid (the weak acid)', acidOut: 'Reacts with acetate to form acetic acid and water', baseOut: 'Reacts with acetic acid to form acetate and water' }
    },
    {
      type: 'flow',
      id: 'buffer-mechanism',
      title: 'How an acetic acid–acetate buffer absorbs acid and base',
      page: 30,
      steps: [
        { title: 'Acid (H<sub>3</sub>O<sup>+</sup>) added', text: 'It reacts with the conjugate base (acetate), forming acetic acid and water.' },
        { title: 'Weak acid formed', text: 'Acetic acid is only slightly ionized, so little H<sup>+</sup> is freed.' },
        { title: 'Base (OH<sup>−</sup>) added', text: 'It reacts with the weak acid (acetic acid), forming acetate ion and water.' },
        { title: 'Result', text: 'Each member of the pair turns into the other, so pH barely moves.' }
      ]
    },
    {
      type: 'table',
      id: 'borate-systems',
      title: 'The three primary borate buffer systems',
      page: [31, 32],
      columns: [{ label: 'System' }, { label: 'pH range', recall: true }, { label: 'Make-up', recall: true }],
      rows: [
        ['Feldman’s', '7.6–8.2', 'Acid solution of boric acid + NaCl (isotonic); alkaline solution of sodium borate'],
        ['Atkins and Pantin', '7.6–11', 'Alkaline sodium carbonate solution; acid solution of boric acid + NaCl'],
        ['Gifford', '6–7.6', 'Like Feldman’s, but KCl replaces NaCl (printed: to make it hypotonic)']
      ]
    },
    {
      type: 'table',
      id: 'standard-buffers',
      title: 'Standard buffer solutions and their pH ranges',
      page: 33,
      columns: [{ label: 'Buffer' }, { label: 'pH', recall: true }, { label: 'Built on', recall: true }],
      rows: [
        ['Hydrochloric acid buffer', '1.2–2.2', '50 mL KCl solution + 0.2 M HCl + water'],
        ['Acid phthalate buffer', '2.2–4.0', '50 mL potassium biphthalate + 0.2 M HCl + water'],
        ['Acetate buffer', '4.1–5.5', 'Sodium acetate solution + acetic acid solution + water'],
        ['Neutralized phthalate buffer', '4.5–5.8', '50 mL potassium biphthalate + NaOH + water'],
        ['Phosphate buffer', '5.8–8.0', '50 mL monobasic potassium phosphate + NaOH + water'],
        ['Alkaline borate buffer', '8.0–10.0', '50 mL boric acid–KCl solution + NaOH + water']
      ]
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Borates are toxic: never in buffers for products to be <b>ingested</b>, and contraindicated in <b>parenteral</b> solutions.', page: 31 },
        { html: 'Volatile species should not be used as buffers.', page: 31 },
        { html: 'The phosphate system’s drawback: insoluble phosphates of silver, zinc and aluminum support microbial growth.', page: 31 }
      ]
    }
  ],
  full: [
    {
      id: 'buffer-basics',
      title: 'What buffers are and why they are used',
      page: 30,
      groups: [
        ['Definition', [
          'A solution of a weak acid and its salt, or a weak base and its salt, that resists drastic pH change when small amounts of acid or base are added.',
          'Buffer systems: a weak acid and the salt of its conjugate base, or a weak base and the salt of its conjugate acid.'
        ]],
        ['Why control pH', [
          'Chemical stability.',
          'Solubility of the drug.',
          'Patient comfort.'
        ]],
        ['What can shift pH', [
          'Alkali in certain inexpensive containers.',
          'Gases in air, such as CO<sub>2</sub> and NH<sub>3</sub>.'
        ]],
        ['Mechanism', [
          'Added hydrogen ion reacts with the conjugate base (basic member), forming a weak acid that is only slightly ionized.',
          'Added hydroxide ion reacts with the weak acid (acidic member), forming water and the conjugate base.',
          'Each member reacts with acid or base to form the other member, holding back large changes in pH.',
          `Example: acetic acid (HC${S(2)}H${S(3)}O${S(2)}) and acetate ion. Added acid reacts with acetate to form acetic acid and water; added base reacts with acetic acid to form acetate and water.`
        ]]
      ]
    },
    {
      id: 'choosing-buffer',
      title: 'Choosing a buffer',
      page: 31,
      groups: [
        ['The buffer must not', [
          'Take part in oxidation-reduction reactions.',
          'Change the solubility of other components.',
          'Form complexes with active ingredients.'
        ]],
        ['Also consider', [
          'Volatile species should not be used as buffers.',
          'The buffer should not affect the pharmacological activity of the active ingredients.',
          'How the product is used: for products to be ingested, avoid borate buffers, which are toxic systemically.'
        ]]
      ]
    },
    {
      id: 'buffer-systems',
      title: 'Phosphate and borate buffer systems',
      page: [31, 32],
      groups: [
        ['Phosphate buffer system', [
          ['Advantage: it holds dihydrogen and monohydrogen phosphate ions, a physiological buffer pair normally found in the body.', 31],
          ['Disadvantage: the insoluble phosphates of metals such as silver, zinc and aluminum support microbial growth.', 31]
        ]],
        ['Borate buffer system', [
          ['Used in preparations with metals that would otherwise precipitate with phosphate.', 31],
          ['Because borates are toxic, it suits external preparations and ophthalmic and nasal solutions, but is contraindicated in parenteral solutions.', 31]
        ]],
        ['Three primary borate systems', [
          ['Feldman’s (pH 7.6–8.2): an acid solution of boric acid and sodium chloride (to make it isotonic), and an alkaline solution of sodium borate.', 31],
          ['Atkins and Pantin (pH 7.6–11): an alkaline sodium carbonate solution and an acid buffer of boric acid and sodium chloride.', 32],
          ['Gifford (pH 6–7.6): like Feldman’s, but potassium chloride replaces sodium chloride; the book says this makes it hypotonic.', 32]
        ]]
      ]
    },
    {
      id: 'standard-solutions',
      title: 'Standard buffer solutions',
      page: [32, 33],
      groups: [
        ['Two kinds of buffers in pharmacy', [
          ['Standard buffer systems give a solution of a specific pH for analysis.', 32],
          ['Pharmaceutical buffers keep pH within limits in drug preparations.', 32],
          ['Standard buffers from pH 1.2 to 10.0 are made by combining the solutions below.', 32]
        ]],
        ['Stock solutions (0.2 M unless noted)', [
          ['Boric acid and potassium chloride: 12.37 g/L boric acid and 14.911 g/L KCl in water.', 32],
          ['Hydrochloric acid: dilute to 7.292 g HCl in 1000 mL, then standardize.', 32],
          ['Potassium chloride: 14.911 g KCl made up to 1000 mL.', 32],
          ['Monobasic potassium phosphate: 27.218 g potassium dihydrogen phosphate made up to 1000 mL.', 32],
          ['Potassium biphthalate: 40.846 g potassium hydrogen phthalate made up to 1000 mL.', 32],
          ['Sodium hydroxide: make a 40–60% w/v solution and let it stand; siphon off the clear liquid (to avoid CO<sub>2</sub> absorption), dilute to 8.0 g NaOH in 1000 mL, and standardize.', 32],
          ['Acetic acid, 2 N: 120.10 g glacial acetic acid in 1000 mL water.', 32]
        ]],
        ['Handling', [
          ['Dry all crystalline reagents except boric acid at 110–120° for an hour before use.', 32],
          ['Use carbon dioxide-free water. Store in Type I glass bottles and use within 3 months.', 32],
          ['Example: for a hydrochloric acid buffer of pH 1.2, put 50 mL KCl solution in a 200-mL volumetric flask, add 85 mL 0.2 M HCl, then water to volume.', 33],
          ['In a product whose ideal pH is about 1.2, the buffer’s presence corrects slight pH changes.', 33]
        ]]
      ]
    }
  ],
  summary: [
    'Buffer = weak acid + its salt (or weak base + its salt); resists drastic pH change. Used for stability, solubility, comfort.',
    'Must not join redox, change solubility or complex actives; no volatile species; no borates if ingested.',
    'Phosphate: physiological pair, but insoluble Ag, Zn, Al phosphates support microbes. Borate: external, eye, nose; never parenteral.',
    'Borate systems: Feldman’s 7.6–8.2, Atkins and Pantin 7.6–11, Gifford 6–7.6. Standard buffers span pH 1.2–10.0; use within 3 months.'
  ],
  rapid: [
    ['Three reasons buffers control pH', 'chemical stability, drug solubility, patient comfort', 30],
    ['Two things that can alter pH', 'alkali in cheap containers; air gases (CO<sub>2</sub>, NH<sub>3</sub>)', 30],
    ['Added acid reacts with', 'the conjugate base (basic member)', 30],
    ['Buffers to avoid in ingested products', 'borate buffers', 31],
    ['Phosphate system advantage', 'physiological buffer pair (dihydrogen/monohydrogen phosphate)', 31],
    ['Borate system is contraindicated in', 'parenteral solutions', 31],
    ['Feldman’s buffer pH', '7.6–8.2', 31],
    ['Atkins and Pantin buffer pH', '7.6–11', 32],
    ['Gifford buffer pH', '6–7.6', 32],
    ['Standard buffer pH span', '1.2–10.0', 32],
    ['Phosphate standard buffer pH', '5.8–8.0', 33],
    ['Standard buffer storage', 'Type I glass; use within 3 months', 32]
  ],
  questions: [
    ['ch02-buf-acid-added', 'r', 30, 'In an acetic acid–acetate buffer, what happens when a small amount of acid is added?', ['It reacts with acetate to form acetic acid and water', 'The conjugate base neutralizes the added acid (p. 30).'], ['It reacts with acetic acid to form acetate', 'That is what happens when base is added (p. 30).'], ['It is fully ionized, so pH drops sharply', 'The weak acid formed is only slightly ionized (p. 30).'], ['It forms a complex with the active ingredient', 'A good buffer should not form complexes (p. 31).']],
    ['ch02-buf-borate-oral', 'r', 31, 'Which buffer type is not suitable for oral use?', ['Borate buffers, because they are toxic systemically', 'Borates must not be used in products to be ingested (p. 31).'], ['Phosphate buffers, because they are physiological', 'Being physiological is the phosphate system’s advantage (p. 31).'], ['Acetate buffers, because acetic acid is volatile', 'The book does not rule out acetate for oral use (pp. 30–31).'], ['Any buffer, since oral products need none', 'Buffers serve stability, solubility and comfort (p. 30).']],
    ['ch02-buf-phosphate-con', 'r', 31, 'What is the disadvantage of the phosphate buffer system?', ['Insoluble phosphates of silver, zinc and aluminum support microbial growth', 'This is the drawback the book gives (p. 31).'], ['Its ions are not found in the body', 'Its ions are a physiological buffer pair (p. 31).'], ['It is toxic systemically', 'Systemic toxicity is the problem with borates (p. 31).'], ['It is volatile', 'The book does not call phosphate buffers volatile (p. 31).']],
    ['ch02-buf-gifford', 'r', 32, 'Which borate buffer system covers pH 6 to 7.6 and uses potassium chloride instead of sodium chloride?', ['Gifford', 'Gifford is like Feldman’s but with KCl (p. 32).'], ['Feldman’s', 'Feldman’s uses sodium chloride and covers pH 7.6–8.2 (p. 31).'], ['Atkins and Pantin', 'Atkins and Pantin covers pH 7.6–11 (p. 32).'], ['Alkaline borate standard buffer', 'This standard buffer covers pH 8.0–10.0 (p. 33).']],
    ['ch02-buf-metals', 'u', 31, 'Why is a borate buffer used in some preparations instead of phosphate?', ['The preparation contains metals that would precipitate with phosphate', 'This is the borate system’s use (p. 31).'], ['Borates are safe in parenteral solutions', 'Borates are contraindicated in parenteral solutions (p. 31).'], ['Borates are the physiological buffer pair', 'The phosphate pair is the physiological one (p. 31).'], ['Borates are volatile and evaporate after use', 'Volatile species should not be buffers at all (p. 31).']],
    ['ch02-buf-std-phosphate', 'r', 33, 'What pH range does the standard phosphate buffer cover?', ['5.8–8.0', 'The table gives 5.8–8.0 (p. 33).'], ['1.2–2.2', 'That is the hydrochloric acid buffer (p. 33).'], ['8.0–10.0', 'That is the alkaline borate buffer (p. 33).'], ['4.1–5.5', 'That is the acetate buffer (p. 33).']],
    ['ch02-buf-storage', 'u', 32, 'How should prepared standard buffer solutions be stored and used?', ['In Type I glass bottles, used within 3 months', 'The book gives both rules (p. 32).'], ['In soft glass, used within 1 year', 'The book says Type I glass and 3 months (p. 32).'], ['In plastic, used within 1 week', 'The book says Type I glass and 3 months (p. 32).'], ['In Type III glass, used within 6 months', 'The book says Type I glass and 3 months (p. 32).']],
    ['ch02-ap-ph7', 'ap', 33, 'A test needs a standard buffer solution at pH 7.0. Which one covers that pH?', ['Phosphate buffer', 'Its range is 5.8–8.0 (p. 33).'], ['Acetate buffer', 'Its range is 4.1–5.5 (p. 33).'], ['Acid phthalate buffer', 'Its range is 2.2–4.0 (p. 33).'], ['Alkaline borate buffer', 'Its range is 8.0–10.0 (p. 33).']],
    ['ch02-an-base', 'an', 30, 'When OH⁻ is added to an acetic acid–acetate buffer, the pH barely changes because the OH⁻:', ['Reacts with acetic acid, forming acetate ion and water', 'Each member of the pair turns into the other (p. 30).'], ['Reacts with acetate ion, forming acetic acid', 'Acetate takes up added acid, not base (p. 30).'], ['Makes acetic acid ionize completely', 'Acetic acid is only slightly ionized (p. 30).'], ['Passes through unchanged', 'The weak acid neutralizes it (p. 30).']]
  ]
};
