/* 3.5 Nonessential ions: fluoride to aluminum. Source: pp. 49–51. */
const S = (n) => `<sub>${n}</sub>`;
export default {
  slug: 'nonessential-fluoride-to-aluminum',
  number: '3.5',
  title: 'Nonessential ions: fluoride to aluminum',
  pages: [49, 51],
  intro: { html: 'The body does not need these ions, but each has a drug use and most have a named toxicity. Learn them as compound, use and toxicity triples.', page: 49 },
  quick: [
    {
      type: 'table',
      id: 'nonessential-1',
      title: 'Compound, use and toxicity',
      page: [49, 51],
      columns: [{ label: 'Ion' }, { label: 'Compound', recall: true }, { label: 'Use', recall: true }, { label: 'Toxicity', recall: true }],
      rows: [
        ['Fluoride', 'Sodium fluoride', 'Anticariogenic (printed: to prevent osteoporosis in the elderly)', 'Fluorosis (mottled teeth); deficiency → tooth decay'],
        ['Bromide', 'NaBr, KBr, NH<sub>4</sub>Br (unofficial)', 'CNS depressant: sedative, anti-epileptic', 'Bromism'],
        ['Lithium', 'Lithium carbonate', 'Mood stabilizer in manic-depressive psychosis; diuretic action', 'Kidney effects; diabetes insipidus with low salt intake'],
        ['Gold', 'Gold sodium thiomalate, aurothioglucose', 'Rheumatoid arthritis; non-disseminated lupus', 'Many contraindications (see notes)'],
        ['Arsenic', 'Potassium arsenite (Fowler’s solution)', 'Rat poison; trypanosomiasis, amoebiasis; leukemia', 'Headache, confusion, diarrhea, drowsiness, Mees’ lines'],
        ['Antimony', 'Antimony potassium tartrate; organic antimony', 'Expectorant; schistosomiasis', 'None given'],
        ['Aluminum', 'Soluble: alum, sulfate; insoluble: phosphate, hydroxide', 'Astringent, deodorant; non-systemic antacids', 'None given']
      ]
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Lithium-induced diabetes insipidus is evident in patients with <b>low salt intake</b>.', page: 50 },
        { html: 'Arsenic toxicity gives white spots in the fingernails, called <b>Mees’ lines</b> (leukonychia).', page: 50 },
        { html: 'Gold compounds are contraindicated in kidney disease, past infectious hepatitis, skin or blood disorders, diabetes, pregnancy, hypertension and heart failure.', page: 50 }
      ]
    }
  ],
  full: [
    {
      id: 'fluoride-bromide',
      title: 'Fluoride and bromide',
      page: 49,
      groups: [
        ['Fluoride (F⁻)', [
          'Compound: sodium fluoride (NaF) USP 38 / NF 33.',
          'Use, as printed: an anticariogenic to prevent osteoporosis in the elderly.',
          'Deficiency: tooth decay. For topical sodium fluoride in dentistry, see <a href="@ch07/anticaries-fluorides#topical-fluorides">7.3</a>.',
          'Toxicity: fluorosis, the mottling of teeth.'
        ], [{ type: 'booknote', id: 'naf-note', html: 'Here the book gives sodium fluoride a use “to prevent osteoporosis in the elderly”. On page 18 it calls fluoride for osteoporosis controversial (see <a href="@ch01/halogens#fluorine">1.9 Fluorine</a>). The site keeps both as printed, and no question tests fluoride for osteoporosis.', page: 49 }]],
        ['Bromide (Br⁻)', [
          'Unofficial compounds: sodium bromide (NaBr), potassium bromide (KBr), ammonium bromide (NH<sub>4</sub>Br).',
          'Use: CNS depressant, as a sedative and anti-epileptic.',
          'Toxicity: bromism, with insomnia, restlessness, dizziness and weakness.'
        ]]
      ]
    },
    {
      id: 'lithium-gold',
      title: 'Lithium and gold',
      page: 50,
      groups: [
        ['Lithium (Li⁺)', [
          `Compound: lithium carbonate (Li${S(2)}CO${S(3)}) USP 38 / NF 33.`,
          'Use: mood stabilizer in manic-depressive psychosis, with diuretic action (see <a href="@ch01/alkali-metals#lithium">1.2 Lithium</a>).',
          'Toxicity: affects the kidneys and induces diabetes insipidus, evident in patients with low salt intake.'
        ]],
        ['Gold (Au⁺)', [
          'Compounds: gold sodium thiomalate USP 28 and aurothioglucose USP 28.',
          'Uses: rheumatoid arthritis and non-disseminated lupus erythematosus (see <a href="@ch01/coinage-metals#gold">1.3 Gold</a>).',
          'Contraindicated in kidney disease, a history of infectious hepatitis, skin or blood disorders, diabetes, pregnancy, hypertension or congestive heart failure.'
        ]]
      ]
    },
    {
      id: 'arsenic-antimony-aluminum',
      title: 'Arsenic, antimony and aluminum',
      page: [50, 51],
      groups: [
        ['Arsenic', [
          ['Compound: potassium arsenite (Fowler’s solution) USP 38 / NF 33.', 50],
          ['Uses: part of rat poison; a protoplasmic poison for trypanosomiasis and amoebiasis; also a leukemia treatment (see <a href="@ch01/titanium-nitrogen-vanadium#arsenic-antimony-bismuth">1.7 Arsenic</a>).', 50],
          ['Toxicity in humans: headaches, confusion, severe diarrhea, drowsiness, and white spots in the fingernails (leukonychia), known as Mees’ lines.', 50]
        ], [{ type: 'booknote', id: 'arsenic-symbol-note', html: 'The heading prints arsenic’s ions as “Ar<sup>3+</sup>, Ar<sup>5+</sup>”, while page 13 uses the symbol As. The site keeps the book’s heading in this note only, and no question tests the symbol.', page: 50 }]],
        ['Antimony (Sb³⁺, Sb⁵⁺)', [
          [`Compounds: antimony potassium tartrate (K${S(2)}Sb${S(2)}(C${S(4)}H${S(2)}O${S(6)})${S(2)}) USP 38 / NF 33, and organic antimony.`, 50],
          ['Uses: expectorant in cough preparations; medicine for schistosomiasis.', 50]
        ]],
        ['Aluminum (Al³⁺)', [
          ['Compounds: soluble salts such as alum, “chlorine” (as printed) and sulfate; insoluble salts such as phosphate and hydroxide.', 50],
          ['Uses: astringent and deodorant; a carbonate as a non-systemic antacid.', 51]
        ]]
      ]
    }
  ],
  summary: [
    'Fluoride: NaF anticariogenic; deficiency tooth decay; excess fluorosis. Bromide: sedative, anti-epileptic; bromism.',
    'Lithium carbonate: mood stabilizer with diuretic action; kidney damage, diabetes insipidus with low salt intake.',
    'Gold (thiomalate, aurothioglucose): rheumatoid arthritis, lupus; many contraindications.',
    'Arsenic (Fowler’s solution): trypanosomiasis, amoebiasis, leukemia; Mees’ lines. Antimony: expectorant, schistosomiasis. Aluminum: astringent, antacid.'
  ],
  rapid: [
    ['Sodium fluoride deficiency sign', 'tooth decay', 49],
    ['Fluoride excess', 'fluorosis (mottled teeth)', 49],
    ['Bromide uses', 'sedative, anti-epileptic (CNS depressant)', 49],
    ['Signs of bromism', 'insomnia, restlessness, dizziness, weakness', 49],
    ['Lithium carbonate use', 'mood stabilizer in manic-depressive psychosis', 50],
    ['Lithium toxicity', 'kidney effects; diabetes insipidus with low salt intake', 50],
    ['Fowler’s solution', 'potassium arsenite', 50],
    ['Mees’ lines', 'white spots in fingernails from arsenic', 50],
    ['Antimony potassium tartrate uses', 'expectorant; schistosomiasis', 50],
    ['Gold compound uses', 'rheumatoid arthritis, non-disseminated lupus', 50]
  ],
  questions: [
    ['ch03-ne-fluorosis', 'r', 49, 'What is fluorosis?', ['Mottling of the teeth from too much fluoride', 'The book defines fluorosis this way (p. 49).'], ['Tooth decay from too little fluoride', 'Tooth decay is the deficiency sign (p. 49).'], ['White spots in the fingernails', 'That is Mees’ lines from arsenic (p. 50).'], ['Skin discoloration', 'Argyria is skin discoloration from silver (p. 51).']],
    ['ch03-ne-bromism', 'r', 49, 'Which signs characterize bromism?', ['Insomnia, restlessness, dizziness and weakness', 'These are the book’s signs (p. 49).'], ['Salivary gland pain and watery eyes', 'These describe iodism (p. 46).'], ['Contact dermatitis', 'Contact dermatitis is “nickel’s itch” (p. 52).'], ['Tremors and cognitive decline', 'These describe mercury toxicity (p. 52).']],
    ['ch03-ne-lithium-di', 'r', 50, 'Which lithium toxicity may become evident when very little salt is eaten?', ['Diabetes insipidus', 'Lithium induces diabetes insipidus, evident with low salt intake (p. 50).'], ['Hemochromatosis', 'Hemochromatosis is iron overload (p. 43).'], ['Argyria', 'Argyria comes from silver (p. 51).'], ['Plumbism', 'Plumbism is lead poisoning (p. 51).']],
    ['ch03-ne-fowler', 'r', 50, 'What is Fowler’s solution?', ['Potassium arsenite', 'The book names potassium arsenite as Fowler’s solution (p. 50).'], ['Antimony potassium tartrate', 'That is tartar emetic (p. 14).'], ['Lead subacetate', 'Goulard’s extract is subacetate of lead (p. 51).'], ['Sodium hypochlorite', 'Dakin’s solution is sodium hypochlorite (p. 19).']],
    ['ch03-ne-mees', 'r', 50, 'Long exposure to which ion causes white spots in the fingernails?', ['Arsenic', 'Mees’ lines (leukonychia) are a sign of arsenic toxicity (p. 50).'], ['Silver', 'Silver causes argyria, a skin discoloration (p. 51).'], ['Lead', 'Lead causes plumbism (p. 51).'], ['Nickel', 'Nickel causes contact dermatitis (p. 52).']],
    ['ch03-ne-gold-ci', 'r', 50, 'Which condition is a contraindication to gold sodium thiomalate and aurothioglucose?', ['Pregnancy', 'Pregnancy is on the book’s list (p. 50).'], ['Rheumatoid arthritis', 'Rheumatoid arthritis is what they treat (p. 50).'], ['Non-disseminated lupus erythematosus', 'This is one of their uses (p. 50).'], ['Schistosomiasis', 'Schistosomiasis is treated with antimony (p. 50).']],
    ['ch03-ne-antimony', 'r', 50, 'Which ion’s compounds are used as an expectorant in cough preparations and to treat schistosomiasis?', ['Antimony', 'Antimony potassium tartrate has both uses (p. 50).'], ['Arsenic', 'Arsenic treats trypanosomiasis, amoebiasis and leukemia (p. 50).'], ['Bromide', 'Bromide is a sedative and anti-epileptic (p. 49).'], ['Aluminum', 'Aluminum salts are astringents, deodorants and antacids (pp. 50–51).']],
    ['ch03-ap-mees', 'ap', 50, 'A patient has headache, confusion, diarrhea, drowsiness and white lines across the fingernails. The likely poison is:', ['Arsenic', 'White nail spots, Mees’ lines, mark arsenic toxicity (p. 50).'], ['Lead', 'Lead gives plumbism and encephalopathy (p. 51).'], ['Silver', 'Silver gives argyria, a skin discoloration (p. 51).'], ['Mercury', 'Acute mercuric poisoning is hydrargyria (p. 52).']]
  ]
};
