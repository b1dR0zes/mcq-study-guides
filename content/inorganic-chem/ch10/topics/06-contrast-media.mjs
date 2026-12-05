/* 10.6 Radiopaque contrast media. Source: p. 131. */
export default {
  slug: 'contrast-media',
  number: '10.6',
  title: 'Radiopaque contrast media',
  pages: [131, 131],
  intro: { html: 'Contrast agents make organs stand out on a radiograph. Negative agents make structures more see-through; positive agents make them more opaque. Barium sulfate is the positive agent the book describes for the gut.', page: 131 },
  quick: [
    {
      type: 'diagram',
      id: 'contrast-drawing',
      art: 'contrast',
      title: 'Negative and positive contrast agents',
      page: 131,
      caption: 'Simplified radiograph.',
      labels: { neg: 'Negative agents: air and other gases', negText: 'Make the structure more translucent', pos: 'Positive agents, such as barium sulfate', posText: 'Make the structure more opaque' }
    },
    {
      type: 'table',
      id: 'contrast-types',
      title: 'Negative vs positive contrast agents',
      page: 131,
      columns: [{ label: 'Type' }, { label: 'Effect', recall: true }, { label: 'Examples', recall: true }],
      rows: [
        ['Negative', 'Make a structure, such as the gut, more translucent', 'Air and other gases'],
        ['Positive', 'Increase the radiographic opacity of an organ or tissue', 'Barium sulfate; most agents in diagnostic radiology']
      ]
    },
    {
      type: 'numbers',
      id: 'barium-numbers',
      items: [
        { n: '50–210%', label: 'Concentrated barium suspensions (w/v) for traditional imaging', page: 131 },
        { n: '1.5–5%', label: 'Dilute barium suspensions (w/v) for CT studies', page: 131 }
      ]
    },
    {
      type: 'flow',
      id: 'bowel-flow',
      title: 'Dosing for total bowel opacification',
      page: 131,
      steps: [
        { title: 'Night before', text: 'First dose of contrast agent.' },
        { title: 'A few hours before', text: 'Second dose.' },
        { title: 'About 15 minutes before', text: 'Third dose, then the examination.' }
      ]
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Upper GI studies: contrast <b>just before</b> imaging. Lower GI studies: <b>several hours before</b>.', page: 131 },
        { html: 'Patients find the flavor tolerable but dislike barium’s <b>heavy texture</b>.', page: 131 }
      ]
    }
  ],
  full: [
    {
      id: 'radiographs',
      title: 'Radiographs and contrast agents',
      page: 131,
      groups: [
        ['Terms', [
          'A radiograph is a photographic film holding a radiographic image, commonly called an x-ray or a film.',
          'Radiographic contrast is the relative difference between the light and dark areas of the image.',
          'A contrast agent is any agent given to a patient to improve the visualization of an organ or tissue.'
        ]],
        ['Negative and positive agents', [
          'Air and other gases are negative contrast agents: they make a structure, such as the gut, more translucent.',
          'An agent that increases the radiographic opacity of an organ or tissue is a positive contrast agent.',
          'Most contrast agents in diagnostic radiology are positive.'
        ]]
      ]
    },
    {
      id: 'barium-sulfate',
      title: 'Barium sulfate',
      page: 131,
      groups: [
        ['Barium sulfate', [
          'Synonyms: barium meal, sulafato de bario, esophotrast (see <a href="@ch03/nonessential-silver-to-strontium#silver-barium-cadmium">3.6 Barium</a>).',
          'Given orally or rectally to study the esophagus, stomach, duodenum, entire small bowel, colon or total bowel.',
          'Most patients find the flavored mixtures tolerable but dislike the heavy texture of barium.'
        ]],
        ['Dosing', [
          'Concentrated suspensions of 50% to 210% w/v are often chosen for traditional radiographic imaging.',
          'Dilute suspensions of 1.5% to 5% w/v are typically taken for CT studies.',
          'Upper GI studies give the contrast agent just before imaging; lower GI studies recommend intake several hours before.',
          'For total bowel opacification: a dose the night before, another a few hours before, and a third about 15 minutes before the examination.'
        ]]
      ]
    }
  ],
  summary: [
    'Radiograph: a film image (x-ray). Contrast agent: improves visualization. Negative (air, gases): more translucent. Positive (most agents): more opaque.',
    'Barium sulfate (barium meal, esophotrast): oral or rectal, esophagus to colon; tolerable taste, heavy texture.',
    'Concentrated 50–210% w/v for traditional imaging; dilute 1.5–5% w/v for CT.',
    'Upper GI: just before imaging; lower GI: hours before; total bowel: night before, hours before, 15 minutes before.'
  ],
  rapid: [
    ['Common name for a radiograph', 'an x-ray or a film', 131],
    ['Negative contrast agents', 'air and other gases', 131],
    ['Barium sulfate synonyms', 'barium meal, sulafato de bario, esophotrast', 131],
    ['Barium suspension strength for CT studies', '1.5% to 5% w/v', 131],
    ['Patients’ main complaint about barium', 'its heavy texture', 131]
  ],
  questions: [
    ['ch10-cm-negative', 'r', 131, 'Which are negative contrast agents?', ['Air and other gases', 'They make structures more translucent (p. 131).'], ['Barium sulfate suspensions', 'Barium sulfate increases opacity (p. 131).'], ['Technetium-99m agents', 'They are radiopharmaceuticals (p. 127).'], ['Iodine-131', 'It is a radionuclide (p. 128).']],
    ['ch10-cm-positive', 'r', 131, 'What makes a contrast agent positive?', ['It increases the radiographic opacity of an organ or tissue', 'This is the book’s definition (p. 131).'], ['It makes the structure more translucent', 'That is a negative agent (p. 131).'], ['It emits positrons', 'Positron emitters are PET radionuclides (p. 128).'], ['It is given rectally', 'Barium sulfate can be given orally or rectally either way (p. 131).']],
    ['ch10-cm-ct', 'r', 131, 'Which barium suspension strength does the book give as typical for CT studies?', ['A dilute 1.5% to 5% w/v suspension', 'This is the book’s CT range (p. 131).'], ['A concentrated 50% to 210% w/v suspension', 'That is for traditional radiographic imaging (p. 131).'], ['Dry barium sulfate powder', 'The book gives suspensions (p. 131).'], ['Air only', 'Air is a negative contrast agent, not a barium suspension (p. 131).']],
    ['ch10-cm-timing', 'r', 131, 'How does contrast timing differ between upper and lower GI studies?', ['Upper GI: just before imaging; lower GI: several hours before', 'This is the book’s timing (p. 131).'], ['Upper GI: several hours before; lower GI: just before imaging', 'This reverses the book (p. 131).'], ['Both start the night before', 'Only total bowel opacification starts the night before (p. 131).'], ['Both are given 15 minutes before', 'Only the third total-bowel dose is 15 minutes before (p. 131).']],
    ['ch10-cm-total', 'r', 131, 'What dosing does the book describe for total bowel opacification?', ['A dose the night before, another a few hours before, and a third about 15 minutes before the examination', 'This is the book’s schedule (p. 131).'], ['A single dose 15 minutes before', 'The book gives three doses (p. 131).'], ['A single dose the night before', 'The book gives three doses (p. 131).'], ['Two doses on the morning of the examination', 'The book gives three doses, starting the night before (p. 131).']],
    ['ch10-cm-complaint', 'r', 131, 'What do most patients dislike about barium sulfate preparations?', ['Their heavy texture', 'This is the book’s complaint (p. 131).'], ['Their bitter taste', 'Most find the flavored mixtures tolerable (p. 131).'], ['Their strong odor', 'The book’s complaint is the heavy texture (p. 131).'], ['Their sting on swallowing', 'The book’s complaint is the heavy texture (p. 131).']]
  ]
};
