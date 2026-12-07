/* 1.1 Great moments in pharmacy history. Source: History of Pharmacy deck (Great Moments in Pharmacy, slides 2–41 = moments 1–40; facts only, the paintings are copyrighted) and the Canvas Module 1 page on Philippine pharmacy. */
import { PICON as ICON } from '../../../../lib/figures-persp.mjs';

export default {
  slug: 'history',
  number: '1.1',
  title: 'Great moments in pharmacy history',
  pages: 'hist:2-41',
  intro: { html: 'The history deck walks through <b>40 great moments</b>, from healing before recorded history to modern antibiotics. In the Philippines, the Module 1 page names <b>Botica Boie</b> in Escolta, Manila, <b>Leon Ma. Guerrero</b>, the first licensed pharmacist, and <b>General Antonio Luna</b>, also a pharmacist.', page: 'hist:2-41' },
  quick: [
    {
      type: 'figureGrid',
      id: 'ph',
      title: 'Philippine pharmacy, from the Module 1 page',
      page: 'mod:1',
      cols: 3,
      items: [
        { svg: ICON.store, label: 'Botica Boie', value: 'Notable drugstore in Escolta, Manila' },
        { svg: ICON.person, label: 'Leon Ma. Guerrero', value: 'First licensed pharmacist in the Philippines' },
        { svg: ICON.person, label: 'General Antonio Luna', value: 'Was also a pharmacist' }
      ],
      caption: 'Simplified icons.'
    },
    {
      type: 'flow',
      id: 'ancient',
      title: 'Ancient world (moments 1–8)',
      page: 'hist:2-9',
      steps: [
        { title: 'Before history', text: 'Healing with what nature gave: cool water, a leaf, dirt, mud' },
        { title: 'Babylonia, about 2600 BC', text: 'Priest, pharmacist and physician in one; records on clay tablets' },
        { title: 'China, about 2000 BC', text: 'Shen Nung; the first Pen T-Sao, 365 drugs; ma huang (Ephedra)' },
        { title: 'Egypt, 1500 BC', text: 'Papyrus Ebers: about 800 prescriptions and 700 drugs' },
        { title: 'Greece, about 300 BC', text: 'Theophrastus, father of botany' },
        { title: 'About 100 BC', text: 'Mithridates VI, royal toxicologist; Mithridatum' },
        { title: 'Lemnos, before 500 BC', text: 'Terra sigillata, an early “trademarked” drug' },
        { title: '1st century AD', text: 'Dioscorides studies materia medica; his texts were basic science until the 16th century' }
      ]
    },
    {
      type: 'flow',
      id: 'medieval',
      title: 'Rome to the Renaissance (moments 9–15)',
      page: 'hist:10-16',
      steps: [
        { title: 'Galen, 130–200 AD', text: 'Practiced and taught pharmacy and medicine in Rome; galenicals; cold cream formula; his principles ruled for 1,500 years' },
        { title: 'Damian and Cosmas', text: 'Twin brothers, apothecary and physician; martyred in 303; patron saints of pharmacy and medicine' },
        { title: '5th–12th centuries', text: 'Monastic pharmacy keeps Western knowledge alive' },
        { title: 'Baghdad, late 8th century', text: 'Arabs open the first privately owned drug stores' },
        { title: 'Avicenna (Ibn Sina), about 980–1037', text: 'The “Persian Galen”; his teachings were authority in the West until the 17th century' },
        { title: 'About 1240', text: 'Frederick II of Hohenstaufen separates pharmacy from medicine (edict at Palermo)' },
        { title: 'Florence, 1498', text: 'Nuovo Receptario, the first official pharmacopoeia' }
      ]
    },
    {
      type: 'table',
      id: 'modern',
      title: '1600s to today (moments 16–40)',
      page: 'hist:17-41',
      columns: [{ label: 'Moment' }, { label: 'What happened', recall: true }],
      rows: [
        ['Society of Apothecaries of London, 1617', 'First pharmacist organization in the Anglo-Saxon world (King James I; Francis Bacon)'],
        ['Louis Hébert, 1605', 'Apothecary to New France'],
        ['John Winthrop, about 1640', 'The governor who healed the sick'],
        ['Marshall Apothecary, Philadelphia, 1729', 'Elizabeth Marshall, America’s first woman pharmacist'],
        ['Pennsylvania Hospital, 1751', 'First hospital in colonial America; hospital pharmacy 1752 (Jonathan Roberts; John Morgan)'],
        ['Scheele', 'Discovered oxygen, chlorine, glycerin and more'],
        ['Andrew Craigie, 1777', 'First Apothecary General'],
        ['Sertürner, 1816', 'Morphine; the alkaloids'],
        ['Caventou and Pelletier', 'Emetine 1817, strychnine 1818, quinine 1820'],
        ['1821', 'Philadelphia College of Pharmacy'],
        ['1852', 'American Pharmaceutical Association (Daniel B. Smith president, William Procter Jr. secretary)'],
        ['William Procter Jr.', 'Father of American pharmacy'],
        ['Albert B. Prescott, Michigan 1868', 'Revolution in pharmaceutical education'],
        ['USP, 1820', 'Committee on Revision 1877 (Squibb, Charles Rice, Remington)'],
        ['Henry Hurd Rusby, 1884', 'Coca; 45,000 specimens'],
        ['Stanislas Limousin', 'Dropper, wafer cachets, glass ampoules'],
        ['Biologicals', 'Behring and Roux diphtheria antitoxin 1894; polio vaccine 1955'],
        ['Ernest Fourneau', 'Chemotherapy'],
        ['Antibiotics', 'Pasteur 1877; Fleming, penicillin 1929; Florey and Chain 1940'],
        ['Pharmacy today', '50 centuries of service']
      ]
    },
    {
      type: 'hook',
      items: ['Separation then statute: <b>1240</b> pharmacy splits from medicine; <b>1498</b> first pharmacopoeia. “Twelve-forty split, fourteen-ninety-eight book.”']
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: '<b>Damian</b> was the apothecary and <b>Cosmas</b> the physician.', page: 'hist:11' },
        { html: 'The “Persian Galen” is <b>Avicenna</b>; Galen himself practiced in <b>Rome</b>.', page: 'hist:14' },
        { html: 'Theophrastus is the father of <b>botany</b>; Procter is the father of <b>American pharmacy</b>.', page: 'hist:6' }
      ]
    }
  ],
  full: [
    {
      id: 'world',
      title: 'History of pharmacy in the world',
      page: 'hist:2-41',
      groups: [
        ['Ancient', [['Before history; Babylonia; Shen Nung; Papyrus Ebers; Theophrastus; Mithridates VI; terra sigillata; Dioscorides.', 'hist:2-9']]],
        ['Rome to Renaissance', [['Galen; Damian and Cosmas; monastic pharmacy; Baghdad shops; Avicenna; separation of pharmacy and medicine (about 1240); Nuovo Receptario (1498).', 'hist:10-16']]],
        ['1600s–1800s', [['London apothecaries 1617; Hébert; Winthrop; Marshall; Pennsylvania Hospital; Scheele; Craigie; Sertürner; Caventou and Pelletier; Philadelphia College 1821; Shakers; APhA 1852; Paris 1867; Procter; Prescott; USP; standardization; Rusby.', 'hist:17-34']]],
        ['Modern', [['Limousin; biologicals; Fourneau; research (antipyrine 1883); manufacturing; antibiotics; pharmacy today.', 'hist:35-41']]]
      ]
    },
    {
      id: 'philippines',
      title: 'History of pharmacy in the Philippines',
      page: 'mod:1',
      groups: [['Module 1 page', [['Humble beginnings; Botica Boie in Escolta, Manila; Leon Ma. Guerrero, first licensed pharmacist; General Antonio Luna was also a pharmacist.', 'mod:1']]]]
    }
  ],
  summary: [
    'Ancient: Babylonia 2600 BC; Shen Nung’s Pen T-Sao; Papyrus Ebers 1500 BC; Theophrastus (botany); Dioscorides (materia medica).',
    'Galen (galenicals) in Rome; Avicenna the Persian Galen; Frederick II separates pharmacy from medicine about 1240; Nuovo Receptario 1498.',
    'Modern: Sertürner morphine 1816; Procter father of American pharmacy; Fleming penicillin 1929.',
    'Philippines: Botica Boie (Escolta); Leon Ma. Guerrero, first licensed pharmacist; Antonio Luna, pharmacist.'
  ],
  rapid: [
    ['First licensed pharmacist in the Philippines', 'Leon Ma. Guerrero', 'mod:1'],
    ['Notable drugstore in Escolta, Manila', 'Botica Boie', 'mod:1'],
    ['Father of botany', 'Theophrastus', 'hist:6'],
    ['The “Persian Galen”', 'Avicenna (Ibn Sina)', 'hist:14'],
    ['First official pharmacopoeia', 'Nuovo Receptario, Florence, 1498', 'hist:16'],
    ['Who separated pharmacy from medicine, about 1240', 'Frederick II of Hohenstaufen', 'hist:15'],
    ['Father of American pharmacy', 'William Procter Jr.', 'hist:30']
  ],
  questions: [
    ['per1-hi-guerrero', 'r', 'mod:1', 'Who was the first licensed pharmacist in the Philippines?', ['Leon Ma. Guerrero', 'Stated on the Module 1 page (Canvas Module 1).'], ['General Antonio Luna', 'Luna was a pharmacist, but the first licensed one named is Guerrero (Canvas Module 1).'], ['William Procter Jr.', 'Procter is the father of American pharmacy (History slide 30).'], ['Louis Hébert', 'Hébert was apothecary to New France (History slide 18).']],
    ['per1-hi-boie', 'r', 'mod:1', 'Botica Boie, a notable early drugstore, was located in:', ['Escolta, Manila', 'Stated on the Module 1 page (Canvas Module 1).'], ['Intramuros, Manila', 'The page says Escolta (Canvas Module 1).'], ['Cebu City', 'The page says Escolta, Manila (Canvas Module 1).'], ['Baguio City', 'The page says Escolta, Manila (Canvas Module 1).']],
    ['per1-hi-luna', 'r', 'mod:1', 'Which Philippine general was also a pharmacist?', ['Antonio Luna', 'Stated on the Module 1 page (Canvas Module 1).'], ['Emilio Aguinaldo', 'The page names Antonio Luna (Canvas Module 1).'], ['Gregorio del Pilar', 'The page names Antonio Luna (Canvas Module 1).'], ['Artemio Ricarte', 'The page names Antonio Luna (Canvas Module 1).']],
    ['per1-hi-ebers', 'r', 'hist:5', 'The Papyrus Ebers (Egypt, 1500 BC) held about:', ['800 prescriptions and 700 drugs', 'Stated on the slide (History slide 5).'], ['365 drugs', 'That is Shen Nung’s Pen T-Sao (History slide 4).'], ['45,000 specimens', 'That is Rusby’s coca collection (History slide 34).'], ['20 normal liquids', 'That is Parke-Davis standardization (History slide 33).']],
    ['per1-hi-shen', 'r', 'hist:4', 'Shen Nung’s Pen T-Sao listed 365 drugs and is linked with:', ['Ma huang (Ephedra)', 'Stated on the slide (History slide 4).'], ['Belladonna', 'Belladonna is held by Theophrastus (History slide 6).'], ['Morphine', 'Morphine was isolated by Sertürner (History slide 24).'], ['Quinine', 'Quinine came from Caventou and Pelletier (History slide 25).']],
    ['per1-hi-theo', 'r', 'hist:6', 'Theophrastus (about 300 BC) is known as the father of:', ['Botany', 'Stated on the slide (History slide 6).'], ['American pharmacy', 'That is William Procter Jr. (History slide 30).'], ['Toxicology', 'Mithridates VI was the royal toxicologist (History slide 7).'], ['Chemotherapy', 'Chemotherapy is linked to Fourneau (History slide 37).']],
    ['per1-hi-galen', 'r', 'hist:10', 'Pharmaceuticals compounded by mechanical means are named “galenicals” after:', ['Galen, who practiced and taught pharmacy and medicine in Rome', 'Stated on the slide (History slide 10).'], ['Avicenna, the Persian scholar', 'Avicenna is called the “Persian Galen” (History slide 14).'], ['Dioscorides, the Roman army botanist', 'Dioscorides studied materia medica (History slide 9).'], ['Cosmas, the patron saint', 'Cosmas was the physician twin (History slide 11).']],
    ['per1-hi-twins', 'r', 'hist:11', 'Of the twin patron saints, Damian was the ___ and Cosmas the ___.', ['Apothecary; physician', 'Stated on the slide (History slide 11).'], ['Physician; apothecary', 'Reversed (History slide 11).'], ['Priest; physician', 'Damian was the apothecary (History slide 11).'], ['Chemist; surgeon', 'Damian was the apothecary and Cosmas the physician (History slide 11).']],
    ['per1-hi-avic', 'r', 'hist:14', 'Who is called the “Persian Galen”?', ['Avicenna (Ibn Sina)', 'Stated on the slide (History slide 14).'], ['Shen Nung', 'Shen Nung is the Chinese emperor of the Pen T-Sao (History slide 4).'], ['Mithridates VI', 'Mithridates was the royal toxicologist (History slide 7).'], ['Frederick II', 'Frederick II separated pharmacy from medicine (History slide 15).']],
    ['per1-hi-sep', 'r', 'hist:15', 'Pharmacy was separated from medicine about 1240 AD by:', ['Frederick II of Hohenstaufen, at Palermo', 'Stated on the slide (History slide 15).'], ['King James I of England', 'James I chartered the Society of Apothecaries in 1617 (History slide 17).'], ['Savonarola in Florence', 'Savonarola is linked to the 1498 Nuovo Receptario (History slide 16).'], ['The Arabs in Baghdad', 'The Arabs opened the first drug stores (History slide 13).']],
    ['per1-hi-nuovo', 'r', 'hist:16', 'The first official pharmacopoeia, the Nuovo Receptario, was published in:', ['Florence, 1498', 'Stated on the slide (History slide 16).'], ['London, 1617', '1617 is the Society of Apothecaries (History slide 17).'], ['Philadelphia, 1821', '1821 is the Philadelphia College of Pharmacy (History slide 26).'], ['Palermo, 1240', '1240 is the separation edict (History slide 15).']],
    ['per1-hi-mor', 'r', 'hist:24', 'Sertürner is known for isolating, in 1816:', ['Morphine', 'Stated on the slide (History slide 24).'], ['Quinine', 'Quinine was isolated by Caventou and Pelletier (History slide 25).'], ['Penicillin', 'Penicillin was Fleming’s, 1929 (History slide 40).'], ['Oxygen', 'Oxygen is among Scheele’s discoveries (History slide 22).']],
    ['per1-hi-marsh', 'r', 'hist:20', 'America’s first woman pharmacist, of the Marshall Apothecary in Philadelphia, was:', ['Elizabeth Marshall', 'Stated on the slide (History slide 20).'], ['Hygieia', 'Hygieia is the Greek goddess of good health (Unit 1C page 5).'], ['Marie Curie', 'Not on the slides (History slide 20).'], ['Florence Nightingale', 'Not on the slides (History slide 20).']],
    ['per1-hi-peni', 'r', 'hist:40', 'According to the history deck, penicillin was discovered by Fleming in:', ['1929', 'Stated on the slide (History slide 40).'], ['1877', '1877 is Pasteur (History slide 40).'], ['1940', '1940 is Florey and Chain (History slide 40).'], ['1955', '1955 is the polio vaccine (History slide 36).']]
  ]
};
