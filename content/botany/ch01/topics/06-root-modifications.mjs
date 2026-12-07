/* 1.6 Root modifications. Source: Roots slides 44–51. */
import { ICON } from '../../../../lib/figures-bot.mjs';

export default {
  slug: 'root-modifications',
  number: '1.6',
  title: 'Root modifications',
  pages: [44, 51],
  intro: { html: 'Root modifications are structural changes that let roots do more than anchor and absorb. They are often adaptations to the environment or to an ecological role.', page: 44 },
  quick: [
    {
      type: 'figureGrid',
      id: 'mod-icons',
      title: 'Seven modified roots and their job',
      page: [45, 51],
      big: true,
      cols: 4,
      items: [
        { svg: ICON.storage, label: 'Storage root', value: 'Stores nutrients' },
        { svg: ICON.tuber, label: 'Root tuber', value: 'No nodes, internodes or eyes' },
        { svg: ICON.aerial, label: 'Aerial roots', value: 'Support and gas exchange' },
        { svg: ICON.prop, label: 'Prop roots', value: 'Stabilize the plant' },
        { svg: ICON.pneumato, label: 'Pneumatophores', value: 'Gas exchange' },
        { svg: ICON.adventitious, label: 'Adventitious', value: 'Stabilize the plant' },
        { svg: ICON.buttress, label: 'Buttress roots', value: 'Stability in shallow soils' }
      ],
      caption: 'Simplified drawings.'
    },
    {
      type: 'photos',
      id: 'mod-photos',
      title: 'Recognize them',
      page: [45, 51],
      items: [
        { src: 'bot/carrot.jpg', name: 'Carrot', note: 'Storage root' },
        { src: 'bot/beet.jpg', name: 'Beet', note: 'Storage root' },
        { src: 'bot/sweet-potato.jpg', name: 'Root tuber', note: 'No nodes or eyes' },
        { src: 'bot/root-tubers.jpg', name: 'Root tubers', note: 'Clustered' },
        { src: 'bot/orchid-aerial.jpg', name: 'Orchid', note: 'Aerial roots' },
        { src: 'bot/prop-roots.jpg', name: 'Mangrove', note: 'Prop roots' },
        { src: 'bot/pneumatophores.jpg', name: 'Mangrove mudflat', note: 'Pneumatophores' },
        { src: 'bot/buttress.jpg', name: 'Large tree', note: 'Buttress roots' }
      ],
      caption: 'Photos from the slides.'
    },
    {
      type: 'table',
      id: 'mod-table',
      title: 'Modification and function',
      page: [45, 51],
      columns: [{ label: 'Modification' }, { label: 'Function or feature on the slide', recall: true }],
      rows: [
        ['Storage roots', 'Anatomy adapted for storage of nutrients'],
        ['Root tubers', 'Lack nodes, internodes and eyes'],
        ['Aerial roots', 'Additional support and gas exchange'],
        ['Prop roots', 'Stabilizing the plant'],
        ['Pneumatophores', 'Structure and function in gas exchange'],
        ['Adventitious roots', 'Stabilizing the plant'],
        ['Buttress roots', 'Structural adaptations for stability in shallow soils']
      ]
    },
    {
      type: 'hook',
      items: ['<b>Pneu</b>matophore: “pneu” as in pneumonia, the lungs. They breathe (gas exchange).', '<b>Buttress</b>: like the buttress of a wall, it props a tall tree in shallow soil.']
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Root tubers <b>lack nodes, internodes and eyes</b>. Stem tubers such as potato have eyes (see <a href="@ch02/modified-stems#stem-mod-table">2.3</a>).', page: 46 },
        { html: 'Two modifications serve <b>gas exchange</b>: aerial roots and pneumatophores.', page: [47, 49] },
        { html: 'Prop roots and adventitious roots share the same listed job: <b>stabilizing the plant</b>.', page: [48, 50] }
      ]
    }
  ],
  full: [
    {
      id: 'definition',
      title: 'What a root modification is',
      page: 44,
      groups: [['Definition', ['Structural changes in roots that let them perform additional or specialized functions beyond anchoring the plant and absorbing water and nutrients.', 'Seen across many plant species, often as adaptations to specific environmental conditions or ecological roles.']]]
    },
    {
      id: 'mods',
      title: 'The modifications',
      page: [45, 51],
      groups: [
        ['Storage roots', [['Anatomy adapted for storage of nutrients (carrot and beet pictured).', 45]]],
        ['Root tubers', [['Lack nodes, internodes and eyes.', 46]]],
        ['Aerial roots', [['Role in additional support and gas exchange (orchid pictured).', 47]]],
        ['Prop roots', [['Function in stabilizing the plant (mangrove pictured).', 48]]],
        ['Pneumatophores', [['Structure and function in gas exchange.', 49]]],
        ['Adventitious roots', [['Function in stabilizing the plant. The slide’s drawing labels a stolon, new plants, the crown, fibrous roots and a rhizome.', 50]]],
        ['Buttress roots', [['Structural adaptations for stability in shallow soils.', 51]]]
      ]
    }
  ],
  summary: [
    'Root modifications add functions beyond anchorage and absorption; often environmental adaptations.',
    'Storage roots store nutrients; root tubers lack nodes, internodes and eyes.',
    'Aerial roots: support and gas exchange. Pneumatophores: gas exchange.',
    'Prop and adventitious roots stabilize; buttress roots give stability in shallow soils.'
  ],
  rapid: [
    ['Modified roots that lack nodes, internodes and eyes', 'root tubers', 46],
    ['Modified roots for support and gas exchange', 'aerial roots', 47],
    ['Modified roots for gas exchange (mudflats)', 'pneumatophores', 49],
    ['Modified roots for stability in shallow soils', 'buttress roots', 51],
    ['Two modifications that stabilize the plant', 'prop roots and adventitious roots', [48, 50]]
  ],
  questions: [
    ['bot1-mod-def', 'r', 44, 'What are root modifications?', ['Structural changes that let roots do more than anchor and absorb', 'This is the slide’s definition (slide 44).'], ['Diseases of the root cap', 'The slide defines them as structural changes for extra functions (slide 44).'], ['The three regions of the root tip', 'Those are cell division, elongation and maturation (slides 21–23).'], ['Roots that grow only from leaves', 'That describes some adventitious roots (slide 8).']],
    ['bot1-mod-tuber', 'r', 46, 'Which modified roots lack nodes, internodes and eyes?', ['Root tubers', 'This is the root tuber slide (slide 46).'], ['Prop roots', 'Prop roots stabilize the plant (slide 48).'], ['Aerial roots', 'Aerial roots give support and gas exchange (slide 47).'], ['Buttress roots', 'Buttress roots give stability in shallow soils (slide 51).']],
    ['bot1-mod-aerial', 'r', 47, 'What roles do aerial roots play?', ['Additional support and gas exchange', 'This is the aerial roots slide (slide 47).'], ['Storage of nutrients only', 'That is storage roots (slide 45).'], ['Stability in shallow soils', 'That is buttress roots (slide 51).'], ['Lateral root formation', 'The pericycle forms lateral roots (slide 39).']],
    ['bot1-mod-pneu', 'r', 49, 'Pneumatophores are adapted for what?', ['Gas exchange', 'The slide lists structure and function in gas exchange (slide 49).'], ['Storing water', 'The slide lists gas exchange (slide 49).'], ['Climbing', 'The slide lists gas exchange (slide 49).'], ['Anchoring in deep soil', 'The slide lists gas exchange (slide 49).']],
    ['bot1-mod-buttress', 'r', 51, 'Buttress roots are structural adaptations for what?', ['Stability in shallow soils', 'This is the buttress roots slide (slide 51).'], ['Gas exchange in mud', 'That is pneumatophores (slide 49).'], ['Vegetative reproduction', 'Adventitious roots can do that (slide 13).'], ['Nutrient storage', 'That is storage roots (slide 45).']],
    ['bot1-mod-prop', 'r', 48, 'Which modified roots are shown with the function of stabilizing the plant?', ['Prop roots', 'Prop roots function in stabilizing the plant (slide 48).'], ['Storage roots', 'Storage roots hold nutrients (slide 45).'], ['Pneumatophores', 'Pneumatophores serve gas exchange (slide 49).'], ['Root tubers', 'Root tubers lack nodes and eyes (slide 46).']],
    ['bot1-h-pneumato', 'ap', 49, 'A mangrove growing in waterlogged mud sends root tips upward above the mud. These roots serve mainly for:', ['Gas exchange, as pneumatophores', 'Pneumatophores: structure and function in gas exchange (slide 49).'], ['Nutrient storage, as storage roots', 'Storage roots store nutrients (slide 45).'], ['Stability in shallow soil, as buttress roots', 'Buttress roots are for stability (slide 51).'], ['Vegetative reproduction, as root tubers', 'Root tubers lack nodes, internodes and eyes (slide 46).']],
    ['bot1-h-tuber', 'an', 46, 'A root tuber and a potato are both swollen underground storage organs. What separates them?', ['The root tuber has no nodes, internodes or eyes; the potato is a stem tuber whose eyes are nodes with buds', 'Root tubers lack eyes; tuber eyes are nodes with buds (slides 23, 46).'], ['The root tuber has eyes; the potato does not', 'It is the other way round (slides 23, 46).'], ['Both are modified roots', 'The potato is a modified stem (slide 14).'], ['Both are bulbs of fleshy leaves', 'Bulbs are onion and garlic (slide 16).']]
  ]
};
