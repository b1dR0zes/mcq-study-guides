/* 8.1 The four groups at a glance. Source: p. 101. */
export default {
  slug: 'four-groups',
  number: '8.1',
  title: 'The four groups at a glance',
  pages: 101,
  intro: { html: 'Chapter 8 groups its agents by what they do: inhalants, expectorants, emetics and antidotes.', page: 101 },
  quick: [
    {
      type: 'table',
      id: 'groups',
      title: 'What each group does',
      columns: [{ label: 'Group' }, { label: 'What it does', recall: true }, { label: 'Topic', cls: 'pgc' }],
      rows: [
        ['Inhalants', 'Usually gases. Manage conditions where hypoxia is a symptom, or act as respiratory stimulants. Some give ampules and vials an inert atmosphere against oxidation.', '<a href="@ch08/inhalants">8.2</a>'],
        ['Expectorants', 'Stimulate respiratory secretions and make hard, sticky phlegm easier to cough out.', '<a href="@ch08/expectorants-emetics">8.4</a>'],
        ['Emetics', 'Induce vomiting, as in some cases of poisoning.', '<a href="@ch08/expectorants-emetics">8.4</a>'],
        ['Antidotes', 'Counter the action of poisons.', '<a href="@ch08/antidotes">8.5</a>']
      ],
      caption: 'Respiratory stimulants (8.3) are covered in the chapter but not defined in the overview.'
    },
    {
      type: 'watch',
      id: 'where-kept',
      items: [{ html: 'Some of these agents end up in finished products. Others are kept in emergency and operating rooms, where the pharmacist may be responsible for the inventory.', page: 101 }]
    }
  ],
  full: [
    {
      id: 'overview',
      title: 'Chapter overview',
      page: 101,
      groups: [
        ['Scope', ['The chapter covers inhalants, expectorants and emetics, and antidotes.', 'Some of these agents may be part of finished products; others are found in emergency and operating rooms, and the pharmacist may be responsible for their inventory.']],
        ['Definitions', [
          'Inhalants: agents, usually gases, used to manage conditions in which hypoxia is a symptom, or as respiratory stimulants.',
          'Some inhalant gases give ampules and vials an inert environment to prevent oxidation of the product.',
          'Expectorants: agents that stimulate respiratory secretions. They also make it easier to cough out hard, sticky phlegm.',
          'Emetics: agents that induce vomiting, as in some cases of poisoning.',
          'Antidotes: agents given to counter the action of poisons.'
        ]]
      ]
    }
  ],
  summary: ['Four groups: inhalants, expectorants, emetics, antidotes.', 'Inhalants (usually gases) treat hypoxia or stimulate breathing; some protect products from oxidation.', 'Expectorants raise respiratory secretions; emetics cause vomiting; antidotes counter poisons.'],
  rapid: [
    ['Inhalants', 'usually gases; for hypoxia or as respiratory stimulants', 101],
    ['Expectorants', 'stimulate respiratory secretions; ease coughing out phlegm', 101],
    ['Emetics', 'induce vomiting, as in some poisonings', 101],
    ['Antidotes', 'counter the action of poisons', 101],
    ['Gas in ampules and vials', 'inert environment to prevent oxidation', 101]
  ],
  questions: [
    ['ch08-grp-emetic', 'r', 101, 'What are emetics used for?', ['To induce vomiting, as in some cases of poisoning', 'This is the book’s definition of emetics (p. 101).'], ['To stimulate respiratory secretions', 'That is what expectorants do (p. 101).'], ['To counter the action of poisons', 'That is what antidotes do (p. 101).'], ['To manage conditions where hypoxia is a symptom', 'That is a use of inhalants (p. 101).']],
    ['ch08-grp-antidote', 'r', 101, 'An agent given to counter the action of a poison is called:', ['An antidote', 'Antidotes counter the action of poisons (p. 101).'], ['An emetic', 'Emetics induce vomiting (p. 101).'], ['An expectorant', 'Expectorants stimulate respiratory secretions (p. 101).'], ['An inhalant', 'Inhalants are mostly gases for hypoxia or as respiratory stimulants (p. 101).']],
    ['ch08-grp-inert', 'u', 101, 'Why are some inhalant gases put into ampules and vials?', ['To give an inert environment that prevents oxidation of the product', 'The book gives this use for some inhalant gases (p. 101).'], ['To stimulate respiratory secretions', 'That describes expectorants (p. 101).'], ['To counter the action of poisons', 'That describes antidotes (p. 101).'], ['To induce vomiting', 'That describes emetics (p. 101).']],
    ['ch08-grp-expect', 'u', 101, 'Besides stimulating respiratory secretions, what else do expectorants do?', ['Make hard, sticky phlegm easier to cough out', 'The book says expectorants also ease coughing out hard, sticky phlegm (p. 101).'], ['Prevent oxidation of products in vials', 'That is a use of some inhalant gases (p. 101).'], ['Induce vomiting in poisoning', 'That is what emetics do (p. 101).'], ['Counter the action of poisons', 'That is what antidotes do (p. 101).']]
  ]
};
