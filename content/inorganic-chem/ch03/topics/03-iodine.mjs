/* 3.3 Iodine. Source: pp. 46–47. */
export default {
  slug: 'iodine',
  number: '3.3',
  title: 'Iodine',
  pages: [46, 47],
  intro: { html: 'Iodine is essential for making the two thyroid hormones. It also acts as a drug: fibrinolytic, expectorant and bactericidal. The book lists seven official iodine products.', page: 46 },
  quick: [
    {
      type: 'table',
      id: 'iodine-products',
      title: 'Official iodine products',
      page: [46, 47],
      columns: [{ label: 'Product' }, { label: 'Use', recall: true }],
      rows: [
        ['Iodine', 'Listed as official; no use given'],
        ['Iodine topical solution', 'Skin antiseptic'],
        ['Strong iodine solution', 'With antithyroid drugs: readies the thyroid for surgery; treats hyperthyroidism and thyroid storm; may protect the thyroid after radioactive iodine'],
        ['Iodine tincture', 'Antiseptic'],
        ['Strong iodine tincture', 'Antiseptic and disinfectant for superficial cuts, abrasions, insect bites, minor bruises'],
        ['Povidone iodine', 'Antiseptic for wounds: ulcers, burns, cuts, minor surgery, minor injuries'],
        ['Potassium iodide', 'Expectorant; adjunct in cystic fibrosis, chronic sinusitis, atelectasis prevention, hyperthyroidism, radiation emergency']
      ]
    },
    {
      type: 'numbers',
      id: 'iodine-numbers',
      items: [
        { n: '150 µg/d', label: 'Iodine RDA', page: 46 },
        { n: 'T3 and T4', label: 'The two thyroid hormones iodine is needed to make', page: 46 }
      ]
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'The <b>only known function</b> of iodine is making thyroid hormones, which regulate cellular oxidation. Its drug actions are separate.', page: 46 },
        { html: 'Strong iodine solution works by <b>shrinking the thyroid</b> and lowering hormone output.', page: 46 },
        { html: 'Iodism: salivary gland pain, watery eyes and worse acne.', page: 46 }
      ]
    }
  ],
  full: [
    {
      id: 'iodine-profile',
      title: 'Iodine (I⁻)',
      page: 46,
      groups: [
        ['Roles', [
          'Essential for making the two thyroid hormones, triiodothyronine (T3) and thyroxine (T4).',
          'Also acts as a drug: fibrinolytic, expectorant and bactericidal.',
          'RDA: 150 µg/d.',
          'Average to high in salt water fish, shellfish, iodized salt and milk.',
          'Its only known function is to make thyroid hormones, which regulate cellular oxidation.'
        ]],
        ['Deficiency', [
          'The iodine-deficiency disease is goiter.',
          'In the young: depressed growth, delayed sexual development, rough skin, thin hair.',
          'In severe deficiency: cretinism, feeble-mindedness and deaf-mutism.',
          'In adults: reproductive failure in females and decreased fertility in males.'
        ]],
        ['Toxicity', ['Iodism, from too much iodine: pain in the salivary glands, watery eyes and worse acne.']]
      ]
    },
    {
      id: 'iodine-products-notes',
      title: 'Official iodine products',
      page: [46, 47],
      official: 'USP 38 / NF 33',
      groups: [
        ['Solutions and tinctures', [
          ['Iodine.', 46],
          ['Iodine topical solution: a skin antiseptic.', 46],
          ['Strong iodine solution: with antithyroid medicines, prepares the thyroid for surgical removal and treats overactive thyroid (hyperthyroidism, thyroid storm) by shrinking the gland and lowering hormone output. May also protect the thyroid after radioactive iodine treatment.', 46],
          ['Iodine tincture: an antiseptic.', 46],
          ['Strong iodine tincture: antiseptic and disinfectant for superficial cuts, abrasions, insect bites and minor bruises.', 46]
        ]],
        ['Povidone iodine and potassium iodide', [
          ['Povidone iodine: antiseptic to prevent or treat infection in wounds, including ulcers, burns, cuts, minor surgery and other minor injuries (see <a href="@ch01/halogens#iodine">1.9 Iodine</a>).', 47],
          ['Potassium iodide: expectorant that liquefies thick, tenacious sputum in several lung conditions (see <a href="@ch08/expectorants-emetics#potassium-iodide">8.4 Potassium iodide</a>).', 47],
          ['Potassium iodide adjunct uses: cystic fibrosis; chronic sinusitis; after surgery to prevent atelectasis (collapse of the expanded lung); hyperthyroidism with an antithyroid drug; nuclear radiation emergency.', 47],
          ['Off-label uses of potassium iodide: acute febrile neutrophilic dermatosis and lymphocutaneous sporotrichosis.', 47]
        ]]
      ]
    }
  ],
  summary: [
    'Iodine makes T3 and T4; its only known function is thyroid hormone production. Drug actions: fibrinolytic, expectorant, bactericidal.',
    'RDA 150 µg/d. Deficiency: goiter; cretinism, deaf-mutism in severe cases. Excess: iodism.',
    'Strong iodine solution: preps thyroid for surgery, treats hyperthyroidism and thyroid storm by shrinking the gland.',
    'Povidone iodine: wound antiseptic. Potassium iodide: expectorant; adjunct in cystic fibrosis, sinusitis, atelectasis, hyperthyroidism, radiation emergency.'
  ],
  rapid: [
    ['Thyroid hormones needing iodine', 'triiodothyronine (T3), thyroxine (T4)', 46],
    ['Three drug actions of iodine', 'fibrinolytic, expectorant, bactericidal', 46],
    ['Iodine RDA', '150 µg/d', 46],
    ['Only known function of iodine', 'making thyroid hormones', 46],
    ['Iodine-deficiency disease', 'goiter', 46],
    ['Severe iodine deficiency', 'cretinism, feeble-mindedness, deaf-mutism', 46],
    ['Signs of iodism', 'salivary gland pain, watery eyes, worse acne', 46],
    ['Iodine product to prepare the thyroid for surgery', 'strong iodine solution', 46],
    ['Iodine product for cuts, insect bites, bruises', 'strong iodine tincture', 46],
    ['Potassium iodide main use', 'expectorant for thick, tenacious sputum', 47]
  ],
  questions: [
    ['ch03-io-only-function', 'r', 46, 'According to the book, what is the only known function of iodine in the body?', ['Making thyroid hormones that regulate cellular oxidation', 'This is the only known function the book gives (p. 46).'], ['Acting as a fibrinolytic agent', 'That is a pharmacological action, not its body function (p. 46).'], ['Forming part of cytochrome oxidase', 'Copper is part of cytochrome oxidase (p. 44).'], ['Acting as a glucose tolerance factor', 'Chromium is the glucose tolerance factor (p. 47).']],
    ['ch03-io-goiter', 'r', 46, 'Which disease results from iodine deficiency?', ['Goiter', 'The book names goiter (p. 46).'], ['Iodism', 'Iodism comes from too much iodine (p. 46).'], ['Fluorosis', 'Fluorosis is mottled teeth from fluoride (p. 49).'], ['Perosis', 'Perosis is a manganese-deficiency sign in birds (p. 48).']],
    ['ch03-io-thyroid-surgery', 'a', 46, 'A patient will have their thyroid removed. Which iodine product does the book say is used with antithyroid medicines to prepare the gland?', ['Strong iodine solution', 'It shrinks the gland and lowers hormone output (p. 46).'], ['Povidone iodine', 'Povidone iodine is a wound antiseptic (p. 47).'], ['Iodine tincture', 'Iodine tincture is an antiseptic (p. 46).'], ['Iodine topical solution', 'It is a skin antiseptic (p. 46).']],
    ['ch03-io-iodism', 'r', 46, 'Which signs describe iodism?', ['Salivary gland pain, watery eyes, worse acne', 'These are the book’s signs (p. 46).'], ['Insomnia, restlessness, dizziness, weakness', 'These describe bromism (p. 49).'], ['White spots in the fingernails', 'Mees’ lines come from arsenic (p. 50).'], ['Mottling of teeth', 'That is fluorosis (p. 49).']],
    ['ch03-io-ki', 'a', 47, 'A patient with a lung condition has thick, tenacious sputum. Which iodine product does the book name to liquefy it?', ['Potassium iodide', 'Potassium iodide is an expectorant for this (p. 47).'], ['Strong iodine tincture', 'This is an antiseptic for cuts and bites (p. 46).'], ['Povidone iodine', 'This is a wound antiseptic (p. 47).'], ['Strong iodine solution', 'This is for thyroid conditions (p. 46).']],
    ['ch03-io-severe', 'u', 46, 'Which problems does the book list for severe iodine deficiency?', ['Cretinism, feeble-mindedness and deaf-mutism', 'These occur in severe deficiency (p. 46).'], ['Hemochromatosis and liver damage', 'Hemochromatosis is iron overload (p. 43).'], ['Itai-itai disease', 'Itai-itai comes from cadmium (p. 51).'], ['Diabetes insipidus', 'Lithium can induce diabetes insipidus (p. 50).']]
  ]
};
