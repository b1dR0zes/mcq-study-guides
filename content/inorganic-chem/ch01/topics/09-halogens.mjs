/* 1.9 The halogens. Source: pp. 18–19. */
const S = (n) => `<sub>${n}</sub>`;
export default {
  slug: 'halogens',
  number: '1.9',
  title: 'The halogens',
  pages: [18, 19],
  intro: { html: 'Halogen means “salt producer”. These elements are too reactive to be found free in nature. Fluoride protects teeth, chlorine compounds disinfect, bromide depresses the nervous system, and iodine is an antiseptic and a thyroid essential.', page: 18 },
  quick: [
    {
      type: 'elements',
      id: 'halogen-tiles',
      title: 'Group VIIA / Group 17: the halogen family',
      page: 18,
      items: [
        [9, 'F', 'Fluorine', 'Pale yellow gas; most electronegative'],
        [17, 'Cl', 'Chlorine', 'Greenish yellow; all five oxidation states'],
        [35, 'Br', 'Bromine', 'Reddish brown liquid; bromide depresses CNS'],
        [53, 'I', 'Iodine', 'Black solid; most metallic halogen except At'],
        [85, 'At', 'Astatine', 'No use given in this chapter']
      ],
      caption: 'Possible oxidation states: −1, +1, +3, +5 and +7.'
    },
    {
      type: 'table',
      id: 'hypochlorite',
      title: 'Two sodium hypochlorite solutions',
      page: 19,
      columns: [{ label: 'Point' }, { label: 'Sodium hypochlorite solution (Dakin’s)', recall: true }, { label: 'Sodium hypochlorite topical solution', recall: true }],
      rows: [
        ['Action', 'Germicide, viricide, deodorant (oxidizing hypochlorous acid)', 'Antimicrobial and antiviral'],
        ['On wounds', 'Too alkaline and concentrated for wounds', 'Ideal for burn wounds; aids tissue regeneration in tissue culture'],
        ['Make-up', 'Not given', '0.025%, pH 8, phosphate buffer, osmolality close to plasma']
      ]
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Fluorine is the <b>strongest oxidizing</b> agent but the <b>weakest reducing</b> agent.', page: 18 },
        { html: 'Stannous fluoride must be freshly prepared, because stannous ion oxidizes to stannic ion.', page: 18 },
        { html: 'Fluoride for osteoporosis is controversial: studies link fluoridated water with a higher risk of hip fracture.', page: 18 },
        { html: 'Bromine on skin: rinse with <b>sodium bicarbonate</b>, then treat with <b>glycerin</b>. Open bromine containers only after cooling them well.', page: 19 }
      ]
    }
  ],
  full: [
    {
      id: 'halogen-group',
      title: 'Group VIIA / Group 17: halogen family',
      page: 18,
      groups: [['The group', [
        'Members: fluorine (F, 9), chlorine (Cl, 17), bromine (Br, 35), iodine (I, 53), astatine (At, 85).',
        'Halogen means “salt” or “sea salt producer”.',
        'Possible oxidation states: −1, +1, +3, +5 and +7. Being so reactive, halogens are never found free in nature.',
        'Fluorine is the most electronegative element; only chlorine forms compounds in all five oxidation states.',
        'Fluorine is a pale yellow gas; chlorine, greenish yellow; bromine, a reddish brown liquid; iodine, a black solid.'
      ]]]
    },
    {
      id: 'fluorine',
      title: 'Fluorine',
      page: 18,
      groups: [
        ['The element', [
          'The strongest oxidizing agent but the weakest reducing agent.',
          'The most reactive of the electronegative elements.',
          'An essential element, present in bone and teeth.'
        ]],
        ['Official compounds and preparations', [
          'Sodium fluoride USP 38 / NF 33 (NaF), a dental prophylactic; sodium fluoride tablets; sodium fluoride oral solution (see <a href="@ch07/anticaries-fluorides#topical-fluorides">7.3</a>).',
          `Stannous fluoride (SnF${S(2)}), a dental prophylactic that must be freshly prepared because stannous ion oxidizes to stannic ion; stannous fluoride gel.`,
          'Sodium fluoride and phosphoric acid gel; sodium fluoride and phosphoric acid topical solution.',
          'Sodium monofluorophosphate.'
        ]],
        ['Osteoporosis', [
          'Fluoride in large doses treats osteoporosis. This is controversial, because studies report a positive link between fluoridated water and a higher risk of hip fracture (compare <a href="@ch03/nonessential-fluoride-to-aluminum#fluoride-bromide">3.5 Fluoride</a>).'
        ]]
      ]
    },
    {
      id: 'chlorine',
      title: 'Chlorine',
      page: [18, 19],
      groups: [['The element and chlorides', [
        ['A very reactive non-metallic element.', 18],
        ['Hydrochloric acid NF (HCl): a pharmaceutical necessity for neutralizing and stabilizing water. Its use as a deodorant was phased out, because it corrodes clothing and is harsh on skin.', 18],
        ['The chlorides of sodium, potassium and calcium are electrolyte replenishers.', 18],
        ['Chloride ion is often the carrier of choice for other metal cations.', 19],
        [`Ammonium chloride (NH${S(4)}Cl): expectorant and systemic acidifying agent (see <a href="@ch08/expectorants-emetics#ammonium-chloride">8.4 Ammonium chloride</a>).`, 19]
      ]], ['Hypochlorites and chlorate', [
        ['Sodium hypochlorite solution USP 38 / NF 33 (printed NaClO.5H<sub>2</sub>O), Dakin’s solution: germicide, viricide and deodorant through the oxidizing power of hypochlorous acid. Too alkaline and concentrated to use in wounds.', 19],
        ['Sodium hypochlorite topical solution USP 38 / NF 33: 0.025% sodium hypochlorite, pH 8, with a phosphate buffer and an osmolality close to plasma. In tissue culture studies it helps tissue regenerate. Its antimicrobial and antiviral properties make it ideal for burn wounds.', 19],
        ['Calcium hypochlorite (printed CaOCl<sub>2</sub>): a good, cheap bleaching powder found in some local laundry detergents.', 19],
        [`Potassium chlorate USP 38 / NF 33 (KClO${S(3)}): used in mouthwashes, vaginal douches and other local cleansing preparations.`, 19]
      ]]]
    },
    {
      id: 'bromine',
      title: 'Bromine',
      page: 19,
      groups: [['Facts', [
        'A dark reddish brown fuming liquid with a suffocating odor.',
        'The fumes are highly irritating to mucous membranes, and the liquid can burn or blister skin.',
        'If it touches skin, rinse with sodium bicarbonate and treat with glycerin.',
        'Open bromine containers only after cooling them thoroughly.',
        'Bromide ion has a central depressant action. Excessive continued dosage causes bromism.'
      ]]]
    },
    {
      id: 'iodine',
      title: 'Iodine',
      page: 19,
      groups: [['Facts', [
        'The most metallic of the halogens (except astatine).',
        'Official iodine compounds in the USP: potassium iodide USP 38 / NF 33 (KI) and sodium iodide USP 38 / NF 33 (NaI) (see <a href="@ch08/expectorants-emetics#potassium-iodide">8.4 Potassium iodide</a>).',
        `Elemental iodine is toxic. In toxicity, corn starch and sodium thiosulfate (Na${S(2)}S${S(2)}O${S(3)}) can be given (see <a href="@ch08/antidotes#sodium-thiosulfate">8.5 Sodium thiosulfate</a>).`,
        'Povidone-iodine contains a synthetic polymer with a special affinity for iodine. This lowers iodine’s volatility and its irritation of the skin.',
        'Betadine, the popular trade name of povidone-iodine, is an antiseptic for wounds, gargles and mouthwashes for oral infections (Vincent’s angina). It is also a vaginal antiseptic after childbirth and during menstrual periods, and a twice-weekly vaginal wash.',
        'Iodide is essential for thyroid function and has an expectorant action, as with hydrogen iodide in hydriodic acid syrup.',
        'Potassium iodide solution protects the thyroid when accidental exposure to <sup>131</sup>I is expected.'
      ]]]
    }
  ],
  summary: [
    'Halogens: “salt producers”, never free in nature; states −1 to +7; F most electronegative; only Cl forms all five states.',
    'F: strongest oxidizer, weakest reducer; NaF and SnF<sub>2</sub> dental prophylactics (SnF<sub>2</sub> freshly prepared); fluoride for osteoporosis is controversial.',
    'Cl: HCl NF for water; NH<sub>4</sub>Cl expectorant/acidifier; Dakin’s too harsh for wounds; topical NaOCl 0.025% pH 8 ideal for burns; KClO<sub>3</sub> mouthwashes.',
    'Br: rinse skin with NaHCO<sub>3</sub> then glycerin; bromide depresses CNS; bromism. I: KI, NaI official; povidone-iodine (Betadine); KI protects thyroid from <sup>131</sup>I.'
  ],
  rapid: [
    ['Meaning of “halogen”', '“salt” or “sea salt producer”', 18],
    ['Only halogen with compounds in all five oxidation states', 'chlorine', 18],
    ['Colors of F, Cl, Br, I', 'pale yellow gas, greenish yellow, reddish brown liquid, black solid', 18],
    ['Strongest oxidizing and weakest reducing agent', 'fluorine', 18],
    ['Why stannous fluoride is freshly prepared', 'stannous oxidizes to stannic ion', 18],
    ['Fluoride controversy', 'fluoridated water linked to higher hip fracture risk', 18],
    ['Dakin’s solution', 'sodium hypochlorite solution; too alkaline for wounds', 19],
    ['Sodium hypochlorite topical solution', '0.025%, pH 8, phosphate buffer; burn wounds', 19],
    ['Cheap bleaching powder in laundry detergents', 'calcium hypochlorite', 19],
    ['First aid for bromine on skin', 'rinse with sodium bicarbonate, then glycerin', 19],
    ['Toxicity from excessive bromide', 'bromism', 19],
    ['Most metallic halogen (except astatine)', 'iodine', 19],
    ['Antidotes for elemental iodine', 'corn starch and sodium thiosulfate', 19],
    ['Betadine', 'povidone-iodine', 19],
    ['Protects the thyroid from <sup>131</sup>I', 'potassium iodide solution', 19]
  ],
  questions: [
    ['ch01-hal-snf2', 'u', 18, 'Why must stannous fluoride be freshly prepared?', ['Stannous ion oxidizes to stannic ion', 'This is the book’s reason (p. 18).'], ['It is light-sensitive and decomposes to free tin', 'Light-sensitivity is the reason given for silver compounds (p. 6).'], ['It absorbs carbon dioxide from the air', 'Sulfurated potash is sealed against oxygen and carbon dioxide (p. 17).'], ['Fluoride is lost as a gas', 'The book gives oxidation of stannous ion as the reason (p. 18).']],
    ['ch01-hal-burn', 'a', 19, 'Which chlorine product does the book call ideal for treating burn wounds?', ['Sodium hypochlorite topical solution (0.025%, pH 8)', 'Its antimicrobial and antiviral properties make it ideal for burns (p. 19).'], ['Dakin’s solution', 'Dakin’s solution is too alkaline and concentrated for wounds (p. 19).'], ['Calcium hypochlorite', 'Calcium hypochlorite is a bleaching powder (p. 19).'], ['Hydrochloric acid NF', 'Hydrochloric acid is harsh on skin (p. 18).']],
    ['ch01-hal-bromine', 'a', 19, 'Liquid bromine spills on a worker’s hand. What does the book say to do?', ['Rinse with sodium bicarbonate, then treat with glycerin', 'This is the book’s first aid (p. 19).'], ['Give corn starch and sodium thiosulfate', 'These are given for elemental iodine toxicity (p. 19).'], ['Apply 30% hydrogen peroxide', '30% peroxide must not be applied on skin (p. 16).'], ['Inject dimercaprol IM', 'Dimercaprol is for gold, arsenic and bismuth toxicity (pp. 6, 14–15).']],
    ['ch01-hal-thyroid', 'r', 19, 'What protects the thyroid when accidental exposure to <sup>131</sup>I is expected?', ['Potassium iodide solution', 'The book names potassium iodide solution (p. 19).'], ['Povidone-iodine', 'Povidone-iodine is an antiseptic (p. 19).'], ['Sodium fluoride', 'Sodium fluoride is a dental prophylactic (p. 18).'], ['Sodium thiosulfate', 'Sodium thiosulfate is given for elemental iodine toxicity (p. 19).']],
    ['ch01-hal-chlorine-states', 'r', 18, 'Which halogen is the only one that forms compounds in all five of its oxidation states?', ['Chlorine', 'The book says only chlorine does (p. 18).'], ['Fluorine', 'Fluorine is the most electronegative element (p. 18).'], ['Iodine', 'Iodine is the most metallic halogen, except astatine (p. 19).'], ['Bromine', 'Bromine is a reddish brown fuming liquid (pp. 18–19).']]
  ]
};
