/* 2.5 Guidelines for the unknown analysis. Source: the Canvas page "Guidelines for Unknown Analysis" (Pre-Midterm Exam module),
 * cited as Canvas page 1. The page gives no analysis scheme of its own. */
import { PICON as ICON } from '../../../../lib/figures-persp.mjs';

export default {
  slug: 'unknown-analysis',
  number: '2.5',
  title: 'Guidelines for the unknown analysis',
  pages: 'canvas:1',
  intro: { html: 'The Canvas page for the Pre-Midterm exam sets the rules for analysing an <b>unknown sample</b>: preparation, the analysis proper and clean-up. Analyses must be finished by <b>4 PM</b>.', page: 'canvas:1' },
  quick: [
    {
      type: 'flow',
      id: 'stages',
      title: 'The three stages',
      page: 'canvas:1',
      steps: [
        { title: 'Preparation', text: 'Borrow your own materials; get your unknown; bring the schematic diagram for your group only; no refills.' },
        { title: 'Analysis proper', text: 'Work alone and quietly; flame test first; write procedures and results on the test paper; up to three chances.' },
        { title: 'Post-analysis', text: 'Clean up, return borrowed items, dispose of waste properly, leave the area clean and dry.' }
      ]
    },
    {
      type: 'figureGrid',
      id: 'rules',
      title: 'Rules to remember',
      page: 'canvas:1',
      cols: 4,
      items: [
        { svg: ICON.doc, label: 'Schematic diagram', value: 'Only for your group (e.g. Group 1 analysis only if your cation is Group 1)' },
        { svg: ICON.person, label: 'Work independently', value: 'No talking with group mates or classmates' },
        { svg: ICON.bulb, label: 'Bunsen burner', value: 'Only one, available for one hour: do the flame test first' },
        { svg: ICON.exam, label: 'Three chances', value: 'Submit your first guess; analyse again only if it is wrong' }
      ],
      caption: 'Simplified icons.'
    },
    {
      type: 'table',
      id: 'details',
      title: 'Details',
      page: 'canvas:1',
      columns: [{ label: 'Item' }, { label: 'Rule', recall: true }],
      rows: [
        ['Materials', 'Borrow your own set (test tubes, rack, holder) from the counter'],
        ['Unknown sample', 'From the counter; no refills for whatever reason'],
        ['Water baths', 'Set up at Table 3 for everyone'],
        ['Recording', 'All procedures and results on the test paper provided'],
        ['All tests and all three answers at once', 'Extra charges for use of chemicals'],
        ['Deadline', 'Analyses completed by 4 PM']
      ]
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [{ html: 'Doing every test and giving all three answers at the same time results in <b>extra charges</b> for chemicals.', page: 'canvas:1' }]
    }
  ],
  full: [
    {
      id: 'rules-notes',
      title: 'The guidelines',
      page: 'canvas:1',
      groups: [
        ['Preparation', [['Borrow your own materials from the counter; get your unknown from the counter; prepare the schematic diagram for your group only; no refills.', 'canvas:1']]],
        ['Analysis proper', [['Work independently and quietly. Water baths at Table 3. One Bunsen burner for one hour: flame test first. Write all procedures and results on the test paper.', 'canvas:1'], ['Three chances: submit the first guess; analyse again only if wrong. All tests and three answers at once = extra chemical charges.', 'canvas:1']]],
        ['Post-analysis', [['After the correct answer: clean up, return what you borrowed, exit. Dispose of waste properly; leave the area clean and dry. Finish by 4 PM.', 'canvas:1']]]
      ]
    }
  ],
  summary: [
    'Unknown analysis: bring the schematic diagram for your group only; no refills of the unknown.',
    'Work alone and quietly; one Bunsen burner for one hour, so flame test first; water baths at Table 3.',
    'Three chances; all tests and answers at once means extra charges. Clean up and finish by 4 PM.'
  ],
  rapid: [
    ['How many chances to answer in the unknown analysis', 'Three', 'canvas:1'],
    ['Which test to do first, and why', 'The flame test: one Bunsen burner, available for only one hour', 'canvas:1'],
    ['Where the water baths are', 'Table 3', 'canvas:1'],
    ['Deadline for analyses', '4 PM', 'canvas:1']
  ],
  questions: [
    ['lab2-un-chances', 'r', 'canvas:1', 'How many chances are given to answer in the unknown analysis?', ['Three', 'Stated in the guidelines (Canvas page 1).'], ['One', 'The guidelines give three (Canvas page 1).'], ['Two', 'The guidelines give three (Canvas page 1).'], ['Unlimited', 'The guidelines give three (Canvas page 1).']],
    ['lab2-un-flame', 'r', 'canvas:1', 'Why should the flame test be done first?', ['Only one Bunsen burner is set up, and only for one hour', 'Stated in the guidelines (Canvas page 1).'], ['The flame test uses up the unknown', 'The reason given is the single burner for one hour (Canvas page 1).'], ['Water baths are needed afterward', 'The reason given is the single burner for one hour (Canvas page 1).'], ['It is the only test allowed', 'The reason given is the single burner for one hour (Canvas page 1).']],
    ['lab2-un-diagram', 'r', 'canvas:1', 'If your cation sample belongs to Group 1, which schematic diagram should you have with you?', ['The diagram for Group 1 analysis only', 'Stated in the guidelines (Canvas page 1).'], ['Diagrams for all cation groups', 'The guidelines say Group 1 only (Canvas page 1).'], ['No diagram at all', 'You prepare the diagram for your group (Canvas page 1).'], ['The anion diagrams', 'The guidelines say Group 1 only (Canvas page 1).']],
    ['lab2-un-refill', 'r', 'canvas:1', 'Under the guidelines, refills of the unknown are:', ['Not given, for whatever reason', 'Stated in the guidelines (Canvas page 1).'], ['Given once', 'No refills are given (Canvas page 1).'], ['Given on request', 'No refills are given (Canvas page 1).'], ['Given after the first wrong answer', 'No refills are given (Canvas page 1).']],
    ['lab2-un-charge', 'r', 'canvas:1', 'Performing all tests and giving all three answers at the same time results in:', ['Extra charges for use of chemicals', 'Stated in the guidelines (Canvas page 1).'], ['A bonus point', 'The guidelines give extra charges (Canvas page 1).'], ['A refill of the unknown', 'No refills are given (Canvas page 1).'], ['Nothing', 'The guidelines give extra charges (Canvas page 1).']]
  ]
};
