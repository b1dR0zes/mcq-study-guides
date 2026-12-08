/* Bonus law drill: every numbered law in the course files, with its name as the slides give it.
 * Unit 4 p1 slides pages 2–9 (24 laws, four groups; the Primer on National Drug Policy has no number and is left out)
 * and Unit 1C pages 14–15 (the two COVID-19 laws). */
const G1 = 'Standards of practice and education';
const G2 = 'Food, drugs, cosmetics and devices';
const G3 = 'Dangerous and counterfeit drugs';
const G4 = 'Accessibility of drugs';
const G5 = 'Other laws on the list';
const G6 = 'COVID-19 laws';

export default [
  { law: 'RA 10918', desc: 'The Philippine Pharmacy Act of 2016', group: G1, page: 'four:6' },
  { law: 'RA 8981', desc: 'PRC Modernization Act of 2000', group: G1, page: 'four:6' },
  { law: 'RA 10912', desc: 'Continuing Professional Development Act of 2016', group: G1, page: 'four:6' },
  { law: 'RA 3720', desc: 'The Food, Drug, and Cosmetic Act (dated 1982 on the slide)', group: G2, page: 'four:7' },
  { law: 'RA 9711', desc: 'Food, Drugs and Cosmetics Act of 2008 (FDA Act)', group: G2, page: 'four:7' },
  { law: 'RA 8172', desc: 'ASIN Law', group: G2, page: 'four:7' },
  { law: 'RA 9211', desc: 'Tobacco Regulation Act of 2003', group: G2, page: 'four:7' },
  { law: 'RA 10643', desc: 'The Graphic Health Warnings Law of 2013', group: G2, page: 'four:7' },
  { law: 'RA 9165', desc: 'Comprehensive Dangerous Drugs Act of 2002', group: G3, page: 'four:8' },
  { law: 'RA 10640', desc: 'Amendment to the Comprehensive Dangerous Drugs Act of 2002', group: G3, page: 'four:8' },
  { law: 'RA 8203', desc: 'Special Law on Counterfeit Drugs of 1996', group: G3, page: 'four:8' },
  { law: 'RA 6675', desc: 'The Generics Act of 1988', group: G4, page: 'four:9' },
  { law: 'RA 7394', desc: 'Consumers Act of 1992', group: G4, page: 'four:9' },
  { law: 'RA 7581', desc: 'The Price Act of 1992', group: G4, page: 'four:9' },
  { law: 'RA 10909', desc: 'No Short-Changing Act of 2016', group: G4, page: 'four:9' },
  { law: 'RA 9994', desc: 'Expanded Senior Citizens Act of 2010', group: G4, page: 'four:9' },
  { law: 'RA 10645', desc: 'Mandatory PhilHealth coverage for all senior citizens', group: G4, page: 'four:9' },
  { law: 'RA 7876', desc: 'Senior Citizens Center Act of the Philippines of 1995', group: G4, page: 'four:9' },
  { law: 'RA 10911', desc: 'Anti-Age Discrimination in Employment Act of 2016', group: G4, page: 'four:9' },
  { law: 'RA 8423', desc: 'Traditional and Alternative Medicine Act of 1997', group: G4, page: 'four:9' },
  { law: 'RA 9502', desc: 'Universally Accessible Cheaper and Quality Medicines Act of 2008', group: G4, page: 'four:9' },
  { law: 'RA 7432', desc: 'Maximizes the contribution of senior citizens to nation building; grants them benefits and special privileges', group: G5, page: 'four:5' },
  { law: 'RA 11223', desc: 'Universal Health Care Act', group: G5, page: 'four:5' },
  { law: 'RA 11469', desc: 'Bayanihan to Heal as One Act (23 March 2020): national health emergency due to COVID-19; special powers to the President', group: G6, page: 'onec:14' },
  { law: 'RA 11525', desc: 'COVID-19 Vaccination Program Act (26 February 2021): speeds up vaccine procurement and administration', group: G6, page: 'onec:15' }
];
