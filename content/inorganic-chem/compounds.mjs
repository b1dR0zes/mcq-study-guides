/*
 * Compound names: every compound in Tan and See that the book gives a common name, synonym or use for.
 * Facts and pages come only from the book (the same facts as the chapter notes). Formulas marked
 * "as printed" keep the book's form. Groups by element and by use are a study arrangement, not the book's.
 *
 * Each entry: el (element group), f (formula, '' if the book gives none), name (chemical name),
 * syn (common names and synonyms), use, page, cats (use groups), note (source note), noQuiz (synonyms kept out of quizzes).
 */
const E = {
  na: 'Sodium',
  k: 'Potassium',
  nh4: 'Ammonium and lithium',
  ca: 'Calcium',
  mg: 'Magnesium',
  al: 'Aluminum',
  zn: 'Zinc',
  cu: 'Copper, silver and gold',
  hm: 'Mercury, lead, cadmium and arsenic',
  sb: 'Antimony and bismuth',
  fe: 'Iron and other metals',
  s: 'Sulfur and selenium',
  si: 'Silicon, clays and carbon',
  ac: 'Acids',
  gas: 'Gases, peroxide and iodine',
  ba: 'Barium and strontium'
};
const U = {
  antacid: 'Antacids',
  cath: 'Cathartics and laxatives',
  elec: 'Electrolytes and acid-base',
  antidote: 'Antidotes',
  germ: 'Antiseptics, germicides and disinfectants',
  astr: 'Astringents, styptics and antiperspirants',
  prot: 'Protectives, adsorbents and antidiarrheals',
  skin: 'Skin agents: scabicides, keratolytics, anti-seborrheics',
  resp: 'Inhalants, respiratory stimulants and expectorants',
  dental: 'Dental agents',
  acid: 'Acids and acidifiers',
  antiox: 'Antioxidants',
  aid: 'Excipients and pharmaceutical aids',
  xray: 'Radiopaque agents',
  other: 'Other uses'
};

const c = (el, f, name, syn, use, page, cats, extra = {}) => ({ el: E[el], f, name, syn, use, page, cats: cats.map((k) => U[k]), ...extra });

export const ELEMENT_ORDER = Object.values(E);
export const USE_ORDER = Object.values(U);

export default [
  // Sodium
  c('na', 'NaCl', 'Sodium chloride', ['freezing salt', 'rock salt', 'table salt'], 'Electrolyte replenisher; prevents cramps; antidote to silver poisoning', '3, 60', ['elec', 'antidote']),
  c('na', 'Na₂CO₃', 'Sodium carbonate, anhydrous', ['soda ash'], 'Topically for dermatitis, mouthwash, douche; veterinary emergency emetic; antacid; carbonating agent', 3, ['other']),
  c('na', 'Na₂CO₃·2H₂O', 'Sodium carbonate dihydrate', ['trona'], '', 3, []),
  c('na', 'Na₂CO₃·10H₂O', 'Sodium carbonate decahydrate', ['soda crystals', 'sal soda', 'washing soda'], 'Water softener', '3–4', ['other']),
  c('na', 'Na₂CO₃·H₂O', 'Sodium carbonate monohydrate', ['monohydrated sodium carbonate'], 'Forms sodium salts of acidic drugs', 29, ['aid']),
  c('na', 'NaHCO₃', 'Sodium bicarbonate', ['baking soda', 'sodium hydrogen carbonate'], 'Systemic antacid; drug of choice for systemic acidosis; urine alkalinizer; antidote for zinc compounds and methyl alcohol; effervescent mixtures', '4, 29, 64', ['antacid', 'elec']),
  c('na', 'NaOH', 'Sodium hydroxide', ['caustic soda', 'lye', 'soda lye'], 'Soap making; saponifying agent like KOH but milder and cheaper', '4, 29', ['other']),
  c('na', 'Na₂B₄O₇·10H₂O', 'Sodium tetraborate (sodium borate)', ['borax'], 'Water softener and antiseptic; astringent for nose and throat in Dobell’s solution; eye wash', '4, 91', ['germ', 'astr']),
  c('na', 'NaNO₂', 'Sodium nitrite', ['Chile nitro', 'Chile saltpeter', 'natrium nitrosum'], 'Antidote to cyanide poisoning (2% solution, IV); antioxidant; meat and fish curing', '13, 35, 107', ['antidote', 'antiox'], {
    noQuiz: ['Chile nitro', 'Chile saltpeter'],
    note: 'The book lists “Chile nitro or Chile saltpeter” under sodium nitrite (p. 13). Chile saltpeter is usually sodium nitrate (NaNO₃), so these two names are left out of the quizzes.'
  }),
  c('na', 'Na₂S₂O₃·5H₂O', 'Sodium thiosulfate', ['antichlor', 'hypo'], 'Antidote for cyanide and iodine poisoning; photographic fixer; reducing agent', '35, 107–108', ['antidote', 'antiox']),
  c('na', 'NaHSO₃', 'Sodium bisulfite', [], 'Antioxidant: stops phenols and catechols oxidizing to quinones; reducing agent in ascorbic acid injections', 35, ['antiox']),
  c('na', 'Na₂S₂O₅', 'Sodium metabisulfite', [], 'Antioxidant, like sodium bisulfite; reducing agent in ascorbic acid injections', 35, ['antiox']),
  c('na', 'NaF', 'Sodium fluoride', [], 'Dental prophylactic: 2% topical solution in four treatments; anticariogenic', '18, 98', ['dental']),
  c('na', 'NaOCl', 'Sodium hypochlorite solution', ['Dakin’s solution', 'chlorinated soda solution'], 'Disinfectant and laundry bleach; germicide for areas, instruments and utensils', '19, 88', ['germ'], { note: 'The book also prints the formula as NaClO.5H2O (p. 19).' }),
  c('na', 'NaH₂PO₄', 'Sodium biphosphate', ['sodium dihydrogen phosphate', 'sodium acid phosphate', 'primary sodium phosphate'], 'Urinary acidifier and cathartic', 78, ['cath', 'acid']),
  c('na', 'Na₂HPO₄', 'Sodium phosphate', ['dibasic sodium phosphate', 'disodium hydrogen phosphate', 'secondary sodium phosphate'], 'Saline cathartic (4 g); in enemas', '14, 78', ['cath']),
  c('na', 'Na₂SO₄', 'Sodium sulfate', ['Glauber’s salt'], 'Nonofficial saline cathartic', 79, ['cath']),
  c('na', 'CH₃COONa·3H₂O', 'Sodium acetate', [], 'Metabolic acidosis of cholera and uremia; systemic alkalizer; diuretic, diaphoretic, mild cathartic', 64, ['elec']),
  c('na', 'Na₃(C₆H₅O₇)', 'Sodium citrate', [], 'Anticoagulant for whole blood; restores bicarbonate reserve in chronic acidosis; diuretic', 65, ['elec']),
  c('na', 'C₃H₅NaO₃', 'Sodium lactate', [], 'Fluid and electrolyte replenisher in metabolic acidosis', 66, ['elec']),

  // Potassium
  c('k', 'K₂CO₃', 'Potassium carbonate', ['potash'], 'Alkalizer and diuretic', 4, ['elec']),
  c('k', 'KNO₃', 'Potassium nitrate', ['saltpeter'], 'Meat preservative', 4, ['other']),
  c('k', 'KHC₄H₄O₆', 'Potassium bitartrate', ['cream of tartar', 'potassium acid tartrate', 'potassium hydrogen tartrate'], 'In laxatives; nonofficial saline cathartic', '4, 79', ['cath']),
  c('k', 'KOH', 'Potassium hydroxide', ['caustic potash', 'potassa'], 'Veterinary caustic; saponifying agent', 29, ['other']),
  c('k', 'KHCO₃', 'Potassium bicarbonate', ['potassium hydrogen carbonate', 'potassium acid carbonate'], 'Buffering agent; electrolyte replenisher (K-Lyte); antacid for sodium-restricted patients', '29, 65', ['elec', 'antacid']),
  c('k', 'KNaC₄H₄O₆', 'Potassium sodium tartrate', ['Rochelle salt', 'Seignette salt'], 'Cathartic and hydragogue; in Seidlitz powder (10 g)', 78, ['cath']),
  c('k', 'KCl', 'Potassium chloride', [], 'Drug of choice for oral potassium replacement; in Ringer’s; severe hypopotassemia; digitalis antidote', '60–61', ['elec', 'antidote']),
  c('k', 'KI', 'Potassium iodide', [], 'Expectorant; protects the thyroid from iodine-131; added to table salt against goiter', '19, 106', ['resp']),
  c('k', 'KMnO₄', 'Potassium permanganate', ['mineral chameleon'], 'Anti-infective for bacterial and fungal dermatitis (1:10,000 wet dressings); antidote for plant and animal toxins', '20, 87', ['germ']),
  c('k', 'KClO₃', 'Potassium chlorate', [], 'Mouthwashes, vaginal douches and local cleansing preparations', 19, ['germ']),
  c('k', 'K₂HPO₄', 'Potassium phosphate', ['dibasic potassium phosphate', 'dipotassium hydrogen phosphate'], 'Nonofficial saline cathartic', 79, ['cath']),
  c('k', 'CH₃COOK', 'Potassium acetate', [], 'Diaphoretic, diuretic, alkalizer; part of potassium triplex', 64, ['elec']),
  c('k', 'K₃(C₆H₅O₇)', 'Potassium citrate', [], 'Systemic alkalizer, diuretic, diaphoretic, expectorant, laxative, gastric antacid', 65, ['elec']),

  // Ammonium and lithium
  c('nh4', 'NH₄Cl', 'Ammonium chloride', ['muriate of Hartshorn', 'sal ammoniac (crude)'], 'Expectorant; systemic acidifier; combats alkalosis', '19, 66, 106', ['resp', 'elec']),
  c('nh4', '(NH₄)₂CO₃·H₂O', 'Ammonium carbonate', ['baker’s ammonia'], 'Smelling salts (reflex respiratory stimulant); expectorant; leavening agent; source of ammonia', '4, 104–105', ['resp']),
  c('nh4', 'NH₄OH', 'Strong ammonia solution', ['ammonium hydroxide', 'stronger ammonia water'], 'Makes nitric acid, sodium bicarbonate, aromatic ammonia spirit, ammoniacal silver nitrate', 28, ['aid']),
  c('nh4', '', 'Diluted ammonia solution', ['ammonia water', 'household ammonia'], 'Circulatory stimulant (vapors inhaled); external counter-irritant', 28, ['resp']),
  c('nh4', '', 'Aromatic ammonia spirit', [], 'Respiratory stimulant by inhaling the vapors; the only inorganic respiratory stimulant still official', '104–105', ['resp']),
  c('nh4', 'Li₂CO₃', 'Lithium carbonate', [], 'Mood stabilizer for hypomanic and manic states of bipolar disorder', '3, 50', ['other']),

  // Calcium
  c('ca', 'CaCO₃', 'Precipitated calcium carbonate', ['precipitated chalk'], 'Fast antacid (brand Tums); tablet diluent; dental base', '72, 118', ['antacid', 'aid']),
  c('ca', 'Ca(OH)₂', 'Calcium hydroxide', ['slaked lime', 'hydrated lime', 'calcium hydrate'], 'Topical astringent and protective solution; fluid electrolyte; forms calcium soaps; in soda lime', '7, 28', ['astr', 'elec']),
  c('ca', 'CaO', 'Calcium oxide', ['lime', 'quicklime'], 'Makes insecticides; with copper sulfate forms Bordeaux mixture, an algicide and fungicide', 7, ['other']),
  c('ca', 'CaCl₂', 'Calcium chloride', [], 'In Ringer’s; calcium deficiency, internal hemorrhage, bone disease, nervous disorders', '61', ['elec']),
  c('ca', 'Ca₅(OH)(PO₄)₃', 'Tribasic calcium phosphate', ['precipitated calcium phosphate', 'tertiary calcium phosphate', 'calcium phosphate'], 'Antacid for hyperacidity, no gas; anti-caking agent; tablet and capsule diluent', '72, 118', ['antacid', 'aid']),
  c('ca', 'CaSO₄', 'Calcium sulfate', [], 'Dihydrate: tablet and capsule diluent. Anhydrous: desiccant', 118, ['aid']),
  c('ca', '', 'Calcium gluconate', [], 'IV antidote to magnesium toxicity; preferred over calcium chloride for hypocalcemia', '7, 61', ['antidote', 'elec']),
  c('ca', 'Ca(ClO)₂ (as printed)', 'Chlorinated lime', ['bleaching powder', 'chloride of lime', 'calcium chloride hypochlorite'], 'Disinfects swimming pools and sterile rooms; bleach', 88, ['germ']),

  // Magnesium
  c('mg', 'Mg(OH)₂', 'Magnesium hydroxide', ['milk of magnesia', 'magnesia magma'], 'Antacid (5 mL four times a day) and cathartic (15–30 mL)', '7, 73, 79', ['antacid', 'cath']),
  c('mg', 'MgSO₄', 'Magnesium sulfate', ['Epsom salt', 'bitter salt'], 'Cathartic by mouth; anticonvulsant by injection (eclampsia); antidote for barium poisoning', '7, 8, 62, 78', ['cath', 'elec', 'antidote']),
  c('mg', 'MgO', 'Magnesium oxide', ['calcined magnesia'], 'Antacid, laxative, diuretic; antidote in arsenic poisoning', '7, 73', ['antacid']),
  c('mg', 'MgCO₃', 'Magnesium carbonate', ['carbonate of magnesia', 'heavy magnesium carbonate', 'magnesia'], 'Antacid; adsorbent excipient that absorbs odors', '73, 122', ['antacid', 'aid']),
  c('mg', '2MgO·3SiO₃·xH₂O (as printed)', 'Magnesium trisilicate', [], 'Antacid for peptic ulcer; its silica coats and protects the ulcer', 74, ['antacid']),
  c('mg', 'Mg₃(PO₄)₂·5H₂O', 'Magnesium phosphate', ['tribasic magnesium phosphate'], 'Antacid (1 g)', 74, ['antacid']),
  c('mg', 'C₆H₆MgO₇', 'Magnesium citrate solution', ['citrate of magnesia', 'purgative lemonade', 'lemonada purgante'], 'Saline cathartic (200 mL)', 79, ['cath']),
  c('mg', '', 'Magaldrate', ['hydrated magnesium aluminate'], 'Antacid, 400 to 800 mg between meals and at bedtime', 74, ['antacid']),
  c('mg', '', 'Magnesium stearate', [], 'Tablet lubricant; anti-adhesive', '7, 121–122', ['aid']),

  // Aluminum
  c('al', 'Al(OH)₃', 'Aluminum hydroxide gel', [], 'Antacid for hyperchlorhydria and peptic ulcer; no systemic alkalosis; binds phosphate', 71, ['antacid']),
  c('al', 'AlPO₄', 'Aluminum phosphate', [], 'Antacid for patients whose phosphate loss is a problem', 71, ['antacid']),
  c('al', 'NH₂CH₂COO-Al(OH)₂·xH₂O', 'Dihydroxyaluminum aminoacetate', [], 'Antacid, said to beat dried aluminum hydroxide gel', 72, ['antacid']),
  c('al', '(HO)₂AlOCO₂Na·xH₂O', 'Dihydroxyaluminum sodium carbonate', [], 'Fast antacid with a longer buffering action', 72, ['antacid']),
  c('al', 'AlCl₃·6H₂O', 'Aluminum chloride', [], 'Local astringent and mild antiseptic, 10–25% solution', 92, ['astr'], { note: 'The book prints the formula as Al(Cl3)·6H2O (p. 92).' }),
  c('al', 'Al₂(OH)₅Cl·2H₂O', 'Aluminum chlorohydrate', [], 'Antiperspirant (20%); replaced aluminum chloride', 92, ['astr']),
  c('al', 'Al₂(SO₄)₃', 'Aluminum sulfate', ['pickle alum', 'pearl alum', 'papermaker’s alum'], 'Antiperspirant component', 93, ['astr']),
  c('al', 'Al(CH₃COO)₃', 'Aluminum acetate solution', ['Burow’s solution'], 'Antiseptic and astringent, works even at 1%', 93, ['astr', 'germ']),
  c('al', 'C₄H₇AlO₅', 'Aluminum subacetate solution', [], 'Astringent soak, wash or wet dressing, diluted in 20 to 40 parts water', 93, ['astr']),
  c('al', 'KAl(SO₄)₂ or (NH₄)₂Al(SO₄)₂ (as printed)', 'Alum', ['tawas', 'potassium alum', 'ammonium alum'], 'Astringent; styptic pencils; footbaths; precipitates protein in biological products', 93, ['astr']),

  // Zinc
  c('zn', 'ZnO', 'Zinc oxide', ['zinc white', 'flores de zinc', 'zincite (the mineral)'], 'Astringent and protective in ointments, pastes and dusting powders', '8, 83', ['prot', 'astr']),
  c('zn', 'ZnO·Fe₂O₃', 'Calamine', [], 'Soothing, adsorbent, protective; lotion for exuding skin problems (brand Caladryl)', 83, ['prot']),
  c('zn', 'ZnCl₂', 'Zinc chloride', ['butter of zinc'], 'Astringent, dentin desensitizer, escharotic; precipitating germicide', '8, 93, 99', ['astr', 'dental']),
  c('zn', 'ZnSO₄', 'Zinc sulfate', ['white vitriol', 'zincosite (strong zinc sulfate)'], 'Ophthalmic astringent; in white lotion; strong zinc sulfate is an emetic', '8, 93', ['astr']),
  c('zn', 'Zn(C₁₈H₃₅O₂)₂', 'Zinc stearate', [], 'Protective dusting powder not wetted by moisture; tablet lubricant', 84, ['prot', 'aid']),

  // Copper, silver, gold
  c('cu', 'CuSO₄·5H₂O', 'Cupric sulfate', ['blue vitriol', 'blue stone', 'caparrosa azul', 'piedra lapis'], 'Antidote for phosphorus poisoning; occasionally an emetic; basis of Fehling’s and Benedict’s solutions', '5, 108', ['antidote']),
  c('cu', 'AgNO₃', 'Silver nitrate', ['lunar caustic', 'Azotas Argenticus', 'Cristales Lunares', 'lapis infernalis'], 'Germicide; 0.5% burn dressing; 1% newborn eye drops. Toughened sticks: styptic, cauterize, remove warts', '6, 89–90, 94', ['germ', 'astr']),
  c('cu', '', 'Aurothioglucose and gold sodium thiomalate', [], 'Rheumatoid arthritis and lupus, given IM', '6, 50', ['other']),

  // Mercury, lead, cadmium, arsenic
  c('hm', 'Hg₂Cl₂', 'Mercurous chloride', ['calomel', 'mild mercury chloride'], 'Nonofficial saline cathartic; diuretic', '52, 79', ['cath']),
  c('hm', 'PbCl₂ + Pb(CH₃COO)₂ + PbO', 'Goulard’s extract (lead chloride, acetate and oxide)', ['subacetate of lead'], 'Astringent', 51, ['astr']),
  c('hm', 'CdSO₄', 'Cadmium sulfate', [], 'Topical astringent; eye infections', 9, ['astr']),
  c('hm', 'CdS', 'Cadmium sulfide', [], 'Anti-seborrheic, less irritating than selenium sulfide; limited by toxicity', 91, ['skin']),
  c('hm', '', 'Potassium arsenite', ['Fowler’s solution'], 'Rat poison; trypanosomiasis, amoebiasis; leukemia', 50, ['other']),
  c('hm', 'As₂O₃', 'Arsenic trioxide', ['arsenolite'], 'Injection (1 mg/mL) for acute promyelocytic leukemia', 14, ['other']),

  // Antimony and bismuth
  c('sb', 'K₂Sb₂(C₄H₂O₆)₂', 'Antimony potassium tartrate', ['tartar emetic'], 'Schistosomiasis: drug of choice for Schistosoma japonicum; formerly emetic and expectorant', '14, 91', ['other']),
  c('sb', '', 'Bismuth subnitrate', ['basic bismuth nitrate', 'white bismuth', 'Spanish white'], 'Non-irritant intestinal antiseptic; diarrhea; in milk of bismuth', 76, ['prot']),
  c('sb', '', 'Bismuth subcarbonate', ['basic bismuth carbonate'], 'Protective with antacid effect; radiopaque; astringent; absorbent in diarrhea', 76, ['prot']),
  c('sb', '', 'Milk of bismuth', ['bismuth magma', 'bismuth cream'], 'Astringent and antacid, usual dose 5 mL', 76, ['prot']),
  c('sb', '', 'Bismuth subsalicylate', ['pink bismuth'], 'Diarrhea; part of a multidrug regimen against H. pylori', 76, ['prot']),

  // Iron and other metals
  c('fe', '', 'Ferrous sulfate', [], 'Oral iron for iron-deficiency anemia; 20% iron (Feosol, Ferglobin)', '43–44', ['other']),
  c('fe', '', 'Ferrous fumarate', [], 'Oral iron for iron-deficiency anemia; 33% iron (Ferrovit, Fergesol)', '43–44', ['other']),
  c('fe', '', 'Ferrous gluconate', [], 'Oral iron for iron-deficiency anemia; about 12% iron (Fergon)', '43–44', ['other']),
  c('fe', 'CoCl₂', 'Cobaltous chloride', [], 'Shows how wet a desiccant is: blue when anhydrous, violet, then pink', 22, ['aid']),
  c('fe', 'MnCl₂', 'Manganese chloride', ['scacchite'], 'Official manganese compound', 20, []),
  c('fe', 'TiO₂', 'Titanium dioxide', ['rutile'], 'Screens out UV in sunscreens; white pigment; opacifier', '13, 84', ['prot', 'aid']),
  c('fe', 'SnO₂', 'Tin dioxide', ['cassiterite'], 'External germicide against staphylococci', 12, ['germ']),
  c('fe', 'SnF₂', 'Stannous fluoride', [], 'Topical dental fluoride: fresh 2% solution, one application every 6 to 12 months', '18, 98', ['dental']),

  // Sulfur and selenium
  c('s', 'S', 'Sulfur', ['brimstone'], 'Skin agent for seborrhea, acne and psoriasis; keratolytic', '16, 90', ['skin']),
  c('s', 'S (sublimed)', 'Sublimed sulfur', ['flowers of sulfur', 'azufre'], 'Ointments for scabies; cathartic', '16–17, 90', ['skin', 'cath']),
  c('s', 'S (precipitated)', 'Precipitated sulfur', ['milk of sulfur'], 'Scabicide as a 10% ointment or paste', '16, 90', ['skin']),
  c('s', 'K₄S₃O₂ (as printed)', 'Sulfurated potash', ['liver of sulfur'], 'Parasiticide; acne and psoriasis; makes white lotion; source of sulfide', '16–17, 90–91', ['skin']),
  c('s', 'SeS₂', 'Selenium sulfide', ['selenium disulfide'], 'Anti-seborrheic, 2.5% suspension; keep from eyes and mouth', '17, 91', ['skin']),
  c('s', 'SO₂', 'Sulfur dioxide', [], 'Antioxidant in injectables (ampules, vials); bleaches wood pulp, fumigates grain', '34–35', ['antiox']),

  // Silicon, clays and carbon
  c('si', 'SiO₂', 'Siliceous earth (silica)', ['diatomaceous earth', 'Fuller’s earth', 'Kieselguhr', 'Celite'], 'Inert, nonabsorbent filter aid', 11, ['aid']),
  c('si', 'SiO₂ (colloidal)', 'Colloidal silica', ['fumed silica'], 'Glidant, anti-adhesive; preferred adsorbent, holds water up to 80% of its weight', '121–122', ['aid']),
  c('si', '3MgO·4SiO₂·H₂O', 'Talc (magnesium silicate)', ['French chalk', 'soapstone', 'Piedra grasca', 'Creta Gallica'], 'Lubricating, protective dusting powder; glidant; filter aid. Not on broken skin', '11, 82–83', ['prot', 'aid']),
  c('si', '', 'Bentonite (hydrated aluminum silicate)', [], 'Oil emulsifier; plaster and ointment base; suspending agent, protective colloid', '12, 113', ['aid']),
  c('si', '', 'Kaolin', ['porcelain clay', 'China clay', 'Bolus Alba'], 'Adsorbent and protective in diarrhea (with pectin); clarifying agent', '12, 76', ['prot']),
  c('si', '', 'Attapulgite', [], 'Adsorptive in antidiarrheals', 12, ['prot']),
  c('si', '', 'Pumice', ['pumice stone', 'piedra pomez'], 'Dental abrasive', '98–99', ['dental']),
  c('si', '', 'Simethicone', ['polymeric dimethylsiloxane'], 'Antiflatulent for bloating and postoperative gas', 12, ['prot']),
  c('si', 'C', 'Activated charcoal', ['carbon ligni'], 'General purpose antidote; diarrhea', '76, 108', ['antidote', 'prot']),

  // Acids
  c('ac', 'H₃BO₃', 'Boric acid', ['boracic acid', 'hydrogen borate', 'orthoboric acid', 'sassolite (native form)'], 'Weak bacteriostatic antiseptic; 2% eyewash; ophthalmic buffer; too toxic to swallow', '26, 91', ['germ', 'acid']),
  c('ac', 'HCl', 'Hydrochloric acid', ['chlorhydric acid', 'spirit of sea salt', 'muriatic acid'], 'Acidifying agent; diluted acid for achlorhydria', '26–27, 70', ['acid']),
  c('ac', 'HNO₃', 'Nitric acid', ['spirit of nitre', 'aquafortis', 'aqua fuerte'], 'Makes sulfuric acid, dyes, explosives; removes chancres and warts', 27, ['acid']),
  c('ac', 'H₃PO₄', 'Phosphoric acid', ['orthophosphoric acid', 'acido orthofosforico'], 'Acidifying agent; forms soluble salts of insoluble bases; diluted acid is a gastric tonic', '14, 27', ['acid']),
  c('ac', 'H₂SO₄', 'Sulfuric acid', ['oil of vitriol', 'vitriolic acid', 'aceite de vitriole'], 'Dehydrating agent in making pyroxylin', '27–28', ['acid']),
  c('ac', 'CH₃COOH', 'Acetic acid', ['glacial acetic acid'], 'Irrigation solution with some bacteriostatic action', 28, ['acid']),
  c('ac', 'HPH₂O₂', 'Hypophosphorous acid', [], 'Antioxidant: stops free iodine forming in hydriodic acid syrup; keeps ferrous iodide syrup free of ferric ion', '14, 34', ['antiox']),

  // Gases, peroxide and iodine
  c('gas', 'O₂', 'Oxygen', ['dephlogisticated air', 'aire vital', 'fire air', 'aire puro'], 'Inhalant for cyanosis and dyspnea; poisoning by carbon monoxide and others', 102, ['resp']),
  c('gas', 'CO₂', 'Carbon dioxide', ['carbonic acid gas', 'carbonic anhydride'], 'Respiratory stimulant mixed with O₂; dry ice destroys tissue by freezing', '102–103', ['resp']),
  c('gas', 'He', 'Helium', [], '80 : 20 mix with O₂ for difficult breathing; with O₂ in deep-sea diving', 103, ['resp']),
  c('gas', 'N₂O', 'Nitrous oxide', ['laughing gas', 'nitrogen monoxide', 'dinitrogen monoxide'], 'Momentary anesthesia, as for a dentist pulling teeth', '13, 104', ['other']),
  c('gas', 'N₂', 'Nitrogen', ['azote'], 'Pharmaceutical aid: displaces air to lengthen shelf life of easily oxidized products', '13, 35, 104', ['aid', 'antiox']),
  c('gas', 'NO', 'Nitric oxide', [], 'Neurotransmitter; causes vasodilation and lowers blood pressure', 13, ['other']),
  c('gas', 'H₂O₂', 'Hydrogen peroxide', ['aqua oxigenada', 'aqua oxinada'], 'Mild antiseptic and wound cleanser (3%); hair bleach (6%, 20-volume); diluted mouthwash', '16, 86–87', ['germ']),
  c('gas', 'I₂', 'Iodine solution and tincture', ['iodinum', 'jodum'], 'Skin antiseptic before surgery; antibacterial, antifungal; tincture disinfects water', '46, 88', ['germ']),
  c('gas', '', 'Povidone iodine', ['an iodophor'], 'Wound antiseptic; gargles for Vincent’s angina', '47, 89', ['germ']),

  // Barium and strontium
  c('ba', 'BaSO₄', 'Barium sulfate', ['barium meal', 'sulafato de bario', 'esophotrast'], 'Radiopaque contrast medium for the GI tract', '8, 131', ['xray']),
  c('ba', '', 'Strontium chloride', [], 'Dentin desensitizer in Sensodyne', '52, 99', ['dental'])
];

/* Look-alike names. Every fact is from the entries above; the pairing is a study arrangement. */
export const LOOKALIKES = [
  { html: '<b>Baking soda</b> NaHCO₃ · <b>soda ash</b> Na₂CO₃ · <b>sal soda</b> (washing soda) Na₂CO₃·10H₂O · <b>caustic soda</b> NaOH · <b>soda lye</b> NaOH.', page: '3–4, 29' },
  { html: '<b>Potash</b> K₂CO₃ · <b>caustic potash</b> KOH · <b>sulfurated potash</b> (liver of sulfur) · <b>saltpeter</b> KNO₃.', page: '4, 29, 90' },
  { html: '<b>Milk of magnesia</b> Mg(OH)₂ · <b>calcined magnesia</b> MgO · <b>magnesia</b> or carbonate of magnesia MgCO₃ · <b>citrate of magnesia</b> magnesium citrate.', page: '73, 79' },
  { html: 'Vitriols: <b>blue vitriol</b> CuSO₄·5H₂O · <b>white vitriol</b> ZnSO₄ · <b>oil of vitriol</b> H₂SO₄.', page: '5, 27, 93' },
  { html: 'Salts: <b>Epsom salt</b> MgSO₄ · <b>Glauber’s salt</b> Na₂SO₄ · <b>Rochelle salt</b> KNaC₄H₄O₆ · <b>table salt</b> NaCl.', page: '3, 78–79' },
  { html: 'Tartrates: <b>cream of tartar</b> KHC₄H₄O₆ (laxative) · <b>tartar emetic</b> antimony potassium tartrate (schistosomiasis).', page: '4, 91' },
  { html: 'Milks: <b>milk of magnesia</b> Mg(OH)₂ · <b>milk of bismuth</b> · <b>milk of sulfur</b> precipitated sulfur.', page: '73, 76, 90' },
  { html: 'Lime: <b>quicklime</b> CaO · <b>slaked lime</b> Ca(OH)₂ · <b>chlorinated lime</b> (bleaching powder).', page: '7, 28, 88' },
  { html: 'Chalk: <b>precipitated chalk</b> CaCO₃ · <b>French chalk</b> talc.', page: '72, 82' },
  { html: 'Alums: <b>tawas</b> alum · <b>pickle, pearl, papermaker’s alum</b> aluminum sulfate · <b>Burow’s solution</b> aluminum acetate.', page: '93' },
  { html: 'Solutions named after people: <b>Dakin’s</b> sodium hypochlorite · <b>Burow’s</b> aluminum acetate · <b>Fowler’s</b> potassium arsenite · <b>Dobell’s</b> has borax · <b>Goulard’s extract</b> lead salts.', page: '4, 19, 50, 51, 93' }
];
