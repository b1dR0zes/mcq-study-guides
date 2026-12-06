# Build progress (working notes)

User approved (2026-12-05): build ALL chapters straight through, no review stops, no subagents, keep token use low.
Publishing (Phase 6) and downloading `OFL.txt` still need the user's OK. Ask at the end.

Book text per printed page: scratchpad `pages/pNNN.txt` (PDF page minus 10).

## Chapter status
| Ch | Status | Topics | Questions |
|---|---|---|---|
| 1 | Done: element tiles visual added | 10 | 45 |
| 2 | Done | 7 | 41 |
| 3 | Done | 6 | 40 |
| 4 | Done | 6 | 45 |
| 5 | Done | 6 | 45 |
| 6 | Done | 6 | 45 |
| 7 | Done | 4 | 29 |
| 8 | Done: 5 topics, 43 questions, engine verified | 5 | 43 |
| 9 | Done | 7 | 43 |
| 10 | Done | 6 | 40 |

## Book errors: keep the book's wording, add a Book note, no questions on them
- Ch 1 p 2: xenon "sodium pexenate" (suspect spelling)
- Ch 1 p 10: bentonite printed BaTiSi3O9; p 12 calls it hydrated aluminum silicate (book note)
- Ch 1 p 13: nitrogen "brown"; p 104 says colorless (book note)
- Ch 1 p 22: cyanocobalamin "only official cobalt compound", yet cobaltous chloride is USP (book note)
- Ch 1 p 17: chromic chloride printed CrCl2; p 19 NaClO.5H2O and CaOCl2 kept "as printed", not tested
- Ch 1 p 13, p 18: minus signs in "-3" and "-1" are not machine-readable in the PDF; restored from the book's own reasoning
- Ch 2 p 27: "phenylamine" among aromatic amino acids (book note). p 35 bisulfite synonym "sodium acid sulfate", p 32 Gifford "hypotonic", p 40 heavy water "deuterium and tritium": kept as printed, not tested
- Ch 2 p 32: "4060% w/v" and "110o-120o" are lost dashes in the PDF text; written 40–60% and 110–120°
- Ch 3 p 49 NaF "prevent osteoporosis" vs Ch 1 p 18 (book note, cross-linked); p 50 "Ar3+" (book note); p 51 "barium sulfite (BaSO4)" (book note). Silently fixed: kilonychia, disathesis, trypanosamiasis, ammoniate mercury. Kept as printed: "alkaline phosphate", aluminum "chlorine", gold "USP 28"
- Ch 4: p 59 hypophosphatemia causes break off at "possible long term aluminum" (book note); p 63 compensation table cells misaligned, read column by column (book note, respiratory lung/kidney cells untested). Kept as printed, untested: hypernatremia in mmol/L, Mg "second most abundant cation", K "large amounts in the GI tract", Salinase "irrigated" nasal passages, metabolic alkalosis renal "reabsorption of HCO3-". Silently fixed: "familial hypocalciuric; hypercalcemia" joined, "fever hysteria" to "fever, hysteria", sodium acetate "3H20" to 3H2O.
- Ch 5: p 75 "bismuth sulfate" from H2S (book note); p 76 Kaopectate printed for both bismuth subsalicylate and kaolin-pectin (book note). Kept as printed: Mg trisilicate "2MgO.3SiO3", ideal antacid "not a laxative to cause constipation" (noted), MgSO4 "anesthetic to reduce inflammation". Silently fixed: "diarhea", "reabsoprtion", "xH20"/"5H20" to H2O. Ch 4 p 58 Mg "second most abundant cation" vs Ch 1 p 7 "intracellular" now noted in 4.3. Backlinks done: 4.4 MgSO4 <-> 5.6, 4.6 NaHCO3 <-> 5.2.
- Ch 6: p 88 chlorinated lime printed Ca(ClO)2 vs p 19 CaOCl2 (book note). Kept as printed: "pastelike foliated talc", alum "(NH4)2Al(SO4)2", aluminum chloride "Al(Cl3).6H2O", sulfurated potash "K4S3O2", zinc oxide "lana or algodonfilosoficos" (spaced). Silently fixed: "lapis infernularis" to lapis infernalis, "Burrow" to Burow, "seborrhea dermatitis" to seborrheic dermatitis, "2H20" to 2H2O.
- Ch 7: p 97 fluoride reduces caries "by demineralization" (book note); p 98 NaF "sole official dental topical prophylactic" though SnF2 is also listed (book note); p 98 SnF2 "melts at about 2.3 C" (book note, figure not repeated); p 99 strontium chloride printed SnCl2 (book note, cross-linked to 3.6). Silently fixed: "Peridontal", "aide attack". Backlinks added: 1.9 and 3.5 to 7.3, 3.6 to 7.4.
- Ch 9: p 111 dosage-form table cells shifted for preservatives and binders (book note); p 113 lithium printed "Li+++" in the flocculating ion list (book note); p 114 "sodium bisulfate" listed as an antioxidant vs bisulfite in 2.5 (book note); p 117 sorbitol table misaligned, only the four aligned rows tested (book note); p 122 silica holds water up to 80% of its "height and weight" (kept with a remark). Silently fixed: quartenary, carboxylmethylcellulose, bullying (bulking), freezer-dried, descant (desiccant), calcium sulfate and calcium phosphate "dehydrate" (dihydrate), dye (die), MMC (MCC), Avicel symbol. Backlinks added: 2.5 to 9.3.
- Ch 10: p 126 gamma velocity printed "3.0X1012 m/sec" (book note, figure not repeated); p 128 Bismuth-213 (targeted alpha therapy) listed under diagnostic agents (book note); p 128 "Indium-11" and iopanoic acid (no isotope) in the radionuclide table (book note); p 129 "Strontium-92" as parent of Rb-82 kept as printed, not tested; p 130 palladium-103 seeds "for the detection" of prostate cancer kept as printed, not tested. Silently fixed: "Radiosisotopes", "ro emit", "hyroid". Rows of the three radionuclide tables map one to one in printed order (16, 16 and 12 rows).
- Ch 1 p 18 vs Ch 3 p 49: NaF "to prevent osteoporosis" (p 49) vs "controversial" (p 18)
- Ch 3 p 50: arsenic written "Ar³⁺, Ar⁵⁺" (book uses As on p 13)
- Ch 3 p 51: "barium sulfite (BaSO₄)" (formula is sulfate; Ch 10 says barium sulfate)
- Ch 7 p 98: SnF₂ melts at about 2.3 °C (suspect)
- Ch 7 p 99: strontium chloride "(SnCl₂)" vs SrCl₂ on p 52
- Ch 8 p 108: charcoal "inactivated" by heating, then called "activation"
- Ch 10 p 126: gamma rays at "3.0×10¹² m/sec" (suspect)
- Ch 10 p 128: "Indium-11"; Bi-213 (therapy) listed under Diagnostic; iopanoic acid in the radionuclide table

## Cross-chapter overlaps (cross-link both ways)
- Antioxidants: Ch 2.5 and Ch 9.3
- Sodium fluoride: Ch 1, Ch 3.6, Ch 7.5
- Sodium thiosulfate and sodium nitrite: Ch 2.5 and Ch 8.5
- Magnesium sulfate: Ch 4.6 and Ch 5.5
- Nitrogen: Ch 2.5 and Ch 8.2

## Defaults chosen (report these)
- Flashcards: Leitner boxes; intervals 0, 1, 2, 4, 8, 16 days; up to 20 new cards per session; due cards first.
- Timed Exam: 60 seconds per question.
- Mistake Review pool: any question answered wrong and not yet answered right twice in a row since.
- Combined exam: questions split evenly across selected chapters (remainder to the first chapters); default 40.
- Coverage checklist: every Full Notes bullet, in book-page order, linked to its place; ticks saved by text hash.
- Exam traps: derived from every Watch Out item in the chapter.
- Flashcards: Rapid Recall pairs plus key terms.

## Pending backlinks (add when the target chapter exists)
- (done) Ch 8.2 nitrogen and 8.5 thiosulfate/nitrite ↔ Ch 2.5 and Ch 1
- (done) NaF: Ch 1.9 and 3.5 to 7.3; 3.6 to 7.4
- (done) MgSO₄: Ch 4.6 ↔ 5.6
- (done) Antioxidants: Ch 2.5 ↔ 9.3

## Per-chapter checks
`node build.mjs --check`, then `node <scratchpad>/fid.mjs . chNN` (numbers and formulas must appear on the cited page ±1; misses that are fair paraphrase are fine).

## Spelling rule
Plain misspellings in the book (barrium, dessicant, hydrodic, Hypophosphorus) are silently corrected. Odd names that could be real terms (sodium "pexenate") or wrong formulas are kept as printed with a Book note, and are never tested.

## Watch Out wording rule
Do not add qualifiers the book lacks (only, also, never, insoluble, by mouth). Watch Out items feed the Exam traps page.

## Status (2026-12-05)
All ten chapters built. Fidelity checker: 0 misses for Ch 3-7, 9, 10; Ch 1, 2, 8 (built before the checker) show symbol-for-name paraphrase misses only (spot-checked: 80:20 = "80 parts helium, 20 parts oxygen", SO2 = sulfur dioxide, Na2O = sodium oxide). Phase 6 done: source at https://github.com/b1dR0zes/mcq-study-guides (public, branch main); site at https://b1dr0zes.github.io/mcq-study-guides/ served from the gh-pages branch. Update with `npm run deploy` (stop `npm run dev` first). The repo sets core.longpaths and LF line endings locally; the deploy script pushes with the GitHub CLI login.
- Build note: the dev server watches and rebuilds; run only `node build.mjs --check` while it runs (a manual full build raced it once and left dist without assets). Do a clean full build with the server stopped before Phase 6.
- Site-wide: .topic-intro max-width changed from 68ch to 60ch (detector line-length finding).

## Layout change (one page per chapter) and diagrams
- Each chapter is now one page. Topics are numbered sections (`#topic-slug`); ids inside a section get the topic slug as a prefix (`scopeIds` in `lib/pages.mjs`), so `@chNN/slug#anchor` resolves to `chNN/#slug-anchor`.
- Practice lives only on the separate quiz pages (chapter quiz, combined exam). Old topic and practice URLs are redirect stubs.
- Full notes sit in a folded "Full notes" panel under each section's quick review.
- New `diagram` block: shapes in `lib/figures.mjs`, every label word in the topic file. Six so far: tooth (7.2), radiation ranges (10.1), fluid compartments (4.1), GI tract (5.1), Brønsted acid/base (2.1), antidote mechanisms (8.5). Only draw parts the topic text names.
- Removed by request: the coverage checklist page (URL redirects to the chapter), topic status markers (New/Learning/Mastered) and the Exam traps box. Chapter pages and the side menu end with previous/next chapter links.
- Quiz rule (user request): every question is recall, a direct question on what the book says. No scenario stems. The build rejects any other kind.

- Diagrams round 2 (9 more): group map (1.1), buffer action (2.4), iron in the body (3.1), acid-base grid (4.5), antacid balance (5.4), antimicrobial kill modes (6.3), fluoride scale (7.3), excipient jobs (9.7), contrast agents (10.6). Labels anchor by edge; drawings scroll sideways on phones (min 560px).
- Search (header button, / or Ctrl+K; phone tab bar): build writes assets/search.json from lib/search.mjs (topics, key boxes, full-note parts, flashcards); src/assets/js/search.js loads it on first open. Phone tab bar: Chapters, Search, Quiz, Cards. Wide screens (1440/1800/2200px) scale type tokens and --measure.
