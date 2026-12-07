/* 6.8 Novel and advanced systems. Source: Activity 3 study guide (group activity, condensed from Ansel), page 4 (group six) and page 5 (rapid recall). */
import { PICON as ICON } from '../../../../lib/figures-persp.mjs';

export default {
  slug: 'novel',
  number: '6.8',
  title: 'Novel and advanced systems',
  pages: 'guide:4',
  intro: { html: 'Newer technologies that use <b>radioactivity</b>, <b>living cells</b> or <b>engineered carriers</b>: radiopharmaceuticals, products of biotechnology and novel drug delivery technologies.', page: 'guide:4' },
  quick: [
    {
      type: 'table',
      id: 'forms',
      title: 'Definitions and examples',
      page: 'guide:4',
      columns: [{ label: 'Dosage form' }, { label: 'Definition', recall: true }, { label: 'Commercial examples' }],
      rows: [
        ['Radiopharmaceuticals', 'Drugs containing a <b>radionuclide</b> (radioactive isotope), used for diagnosis (imaging) or therapy', 'Cardiolite (Tc-99m sestamibi), Sodium Iodide I-131, F-18 FDG, Thallium-201'],
        ['Products of biotechnology', 'Drugs made using living organisms, mainly by <b>recombinant DNA</b> and <b>monoclonal antibody (hybridoma)</b> technology', 'Humulin (human insulin), Eprex (epoetin alfa), Neupogen (filgrastim), Herceptin (trastuzumab), Activase (alteplase)'],
        ['Novel dosage forms and drug delivery technologies', 'New systems that control the <b>rate, site or timing</b> of drug release or target the drug to a specific tissue', 'Doxil (liposomal doxorubicin), Nexplanon (implant), Lupron Depot (microspheres), Abraxane, drug-eluting stents']
      ]
    },
    {
      type: 'table',
      id: 'radio',
      title: 'Radionuclides to know',
      page: 'guide:4',
      columns: [{ label: 'Radionuclide' }, { label: 'Use', recall: true }],
      rows: [
        ['Tc-99m', 'Most used diagnostic (t½ ≈ 6 h)'],
        ['I-131', 'Thyroid therapy'],
        ['F-18 FDG', 'PET scans']
      ]
    },
    {
      type: 'figureGrid',
      id: 'carriers',
      title: 'Novel delivery technologies',
      page: 'guide:4',
      cols: 4,
      items: [
        { svg: ICON.atom, label: 'Radiopharmaceuticals', value: 'Radionuclide for imaging or therapy' },
        { svg: ICON.dna, label: 'Biotechnology', value: 'rDNA and monoclonal antibodies' },
        { svg: ICON.target, label: 'Targeted carriers', value: 'Liposomes, nanoparticles, microspheres' },
        { svg: ICON.capsule, label: 'Devices', value: 'Implants, osmotic pumps (OROS), drug-eluting stents, insulin pumps' }
      ],
      caption: 'Simplified icons.'
    },
    {
      type: 'hook',
      items: ['“<b>Radio = Rays, Bio = Bugs, Novel = New carriers</b>”: radioactive isotope; made by living cells; liposome, implant or pump.']
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Humulin is both a parenteral (injection) and a biotech product. If the question stresses <b>recombinant DNA</b>, the answer is biotechnology.', page: 'guide:4' },
        { html: 'First rDNA drug: <b>human insulin</b> (Humulin, 1982).', page: 'guide:4' }
      ]
    }
  ],
  full: [
    {
      id: 'notes',
      title: 'Group six notes',
      page: 'guide:4',
      groups: [
        ['Radiopharmaceuticals', [['Contain a radionuclide; diagnosis (imaging) or therapy. Tc-99m: most used diagnostic, t½ ≈ 6 h. I-131: thyroid therapy. F-18 FDG: PET.', 'guide:4']]],
        ['Biotechnology', [['Made with living organisms, mainly rDNA and monoclonal antibody (hybridoma) technology. First rDNA drug: human insulin (Humulin, 1982).', 'guide:4']]],
        ['Novel delivery', [['Control rate, site or timing of release, or target a tissue: liposomes, nanoparticles, implants, osmotic pumps (OROS), microspheres, drug-eluting stents, insulin pumps.', 'guide:4']]]
      ]
    }
  ],
  summary: [
    'Radiopharmaceuticals contain a radionuclide: Tc-99m (most used diagnostic, t½ ≈ 6 h), I-131 (thyroid therapy), F-18 FDG (PET).',
    'Biotech products: rDNA and monoclonal antibodies; first rDNA drug = human insulin (1982).',
    'Novel delivery: liposomes, nanoparticles, implants, OROS pumps, microspheres, drug-eluting stents, insulin pumps.'
  ],
  rapid: [
    ['Contains a radionuclide', 'Radiopharmaceuticals', 'guide:5'],
    ['Recombinant DNA, monoclonal antibodies', 'Products of biotechnology', 'guide:5'],
    ['Liposomes, implants, osmotic pumps', 'Novel drug delivery', 'guide:5'],
    ['First rDNA drug (1982)', 'Human insulin', 'guide:5'],
    ['Tc-99m sestamibi', 'Radiopharmaceutical', 'guide:5'],
    ['Herceptin', 'Biotech (monoclonal antibody)', 'guide:5'],
    ['Doxil', 'Liposome (novel)', 'guide:5']
  ],
  questions: [
    ['per6-nv-radio', 'r', 'guide:4', 'Drugs containing a radioactive isotope, used for imaging or therapy, are:', ['Radiopharmaceuticals', 'Defined in group six (Activity 3 guide p. 4).'], ['Products of biotechnology', 'Biotech products are made by living organisms (Activity 3 guide p. 4).'], ['Biologics', 'Biologics come from living organisms (Activity 3 guide p. 4).'], ['Novel delivery systems', 'Novel systems control release or target tissue (Activity 3 guide p. 4).']],
    ['per6-nv-tc', 'r', 'guide:4', 'The most used diagnostic radionuclide, with a half-life of about 6 hours, is:', ['Technetium-99m', 'Stated in group six (Activity 3 guide p. 4).'], ['Iodine-131', 'I-131 is for thyroid therapy (Activity 3 guide p. 4).'], ['Fluorine-18', 'F-18 FDG is for PET scans (Activity 3 guide p. 4).'], ['Thallium-201', 'Thallium-201 is an example only (Activity 3 guide p. 4).']],
    ['per6-nv-i131', 'r', 'guide:4', 'Iodine-131 is used mainly for:', ['Thyroid therapy', 'Stated in group six (Activity 3 guide p. 4).'], ['PET scans', 'F-18 FDG is for PET (Activity 3 guide p. 4).'], ['Bone imaging', 'The guide gives thyroid therapy (Activity 3 guide p. 4).'], ['Peritoneal dialysis', 'Dianeal is for dialysis (Activity 3 guide p. 4).']],
    ['per6-nv-pet', 'r', 'guide:4', 'Which radiopharmaceutical is used for PET scans?', ['F-18 FDG', 'Stated in group six (Activity 3 guide p. 4).'], ['I-131', 'I-131 is for thyroid therapy (Activity 3 guide p. 4).'], ['Tc-99m sestamibi', 'Cardiolite is a Tc-99m diagnostic (Activity 3 guide p. 4).'], ['Humulin', 'Humulin is human insulin (Activity 3 guide p. 4).']],
    ['per6-nv-biotech', 'r', 'guide:4', 'Drugs made mainly by recombinant DNA and hybridoma technology are:', ['Products of biotechnology', 'Defined in group six (Activity 3 guide p. 4).'], ['Radiopharmaceuticals', 'Radiopharmaceuticals contain a radionuclide (Activity 3 guide p. 4).'], ['Special solutions', 'Special solutions are sterile eye, irrigation and dialysis products (Activity 3 guide p. 4).'], ['Dispersed systems', 'Dispersed systems are liquids (Activity 3 guide p. 3).']],
    ['per6-nv-first', 'r', 'guide:4', 'The first recombinant DNA drug (1982) was:', ['Human insulin', 'Stated in group six (Activity 3 guide p. 4).'], ['Epoetin alfa', 'Eprex is a biotech example, not the first (Activity 3 guide p. 4).'], ['Trastuzumab', 'Herceptin is a monoclonal antibody example (Activity 3 guide p. 4).'], ['Scopolamine', 'Scopolamine was in the first TDDS (Activity 3 guide p. 5).']],
    ['per6-nv-herc', 'r', 'guide:5', 'Herceptin (trastuzumab) is classified as a:', ['Biotechnology product (monoclonal antibody)', 'Listed in the product recall (Activity 3 guide p. 5).'], ['Radiopharmaceutical', 'Tc-99m sestamibi is the radiopharmaceutical example (Activity 3 guide p. 5).'], ['Liposome', 'Doxil is the liposome example (Activity 3 guide p. 5).'], ['Vaccine', 'BCG is the vaccine example (Activity 3 guide p. 5).']],
    ['per6-nv-doxil', 'r', 'guide:4', 'Doxil (liposomal doxorubicin) is an example of a:', ['Novel drug delivery technology', 'Listed in group six (Activity 3 guide p. 4).'], ['Radiopharmaceutical', 'Doxil has no radionuclide (Activity 3 guide p. 4).'], ['Transdermal system', 'TDDS are patches (Activity 3 guide p. 3).'], ['Biologic vaccine', 'Vaccines are biologics (Activity 3 guide p. 4).']],
    ['per6-nv-humulin', 'r', 'guide:4', 'A question stresses that Humulin is made by recombinant DNA technology. Humulin is then best classified as a:', ['Product of biotechnology', 'Stated in the watch-out box (Activity 3 guide p. 4).'], ['Radiopharmaceutical', 'Humulin has no radionuclide (Activity 3 guide p. 4).'], ['Special solution', 'Special solutions are eye, irrigation and dialysis products (Activity 3 guide p. 4).'], ['Novel delivery device', 'Implants and pumps are novel devices (Activity 3 guide p. 4).']]
  ]
};
