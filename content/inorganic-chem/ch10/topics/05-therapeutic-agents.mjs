/* 10.5 Therapeutic radionuclides. Source: p. 130. */
export default {
  slug: 'therapeutic-agents',
  number: '10.5',
  title: 'Therapeutic radionuclides',
  pages: [130, 130],
  intro: { html: 'Therapeutic radionuclides deliver radiation where it is needed: inside tumors, into joints or to bone. Many relieve pain rather than cure.', page: 130 },
  quick: [
    {
      type: 'table',
      id: 'therapy-cancer',
      title: 'Therapeutic agents: cancer and blood',
      page: 130,
      columns: [{ label: 'Agent' }, { label: 'Use', recall: true }],
      rows: [
        ['Iodine-125', 'Cancer brachytherapy (prostate and brain)'],
        ['Iodine-131', 'Treat thyroid cancer'],
        ['Iridium-192', 'Wire-form internal radiotherapy source for cancer'],
        ['Lutetium-177', 'Beta radiation for therapy of small tumors'],
        ['Palladium-103', 'Permanent brachytherapy; seeds in early-stage prostate cancer'],
        ['Phosphorus-32', 'Treat polycythemia vera (excess red blood cells)']
      ]
    },
    {
      type: 'table',
      id: 'therapy-pain',
      title: 'Therapeutic agents: joints and bone pain',
      page: 130,
      columns: [{ label: 'Agent' }, { label: 'Use', recall: true }],
      rows: [
        ['Dysprosium-165', 'Aggregated hydroxide for synovectomy in arthritis'],
        ['Erbium-169', 'Relieve arthritic pain in synovial joints'],
        ['Rhenium-186', 'Relieve pain in bone cancer'],
        ['Samarium-153 (Quadramet)', 'Pain of secondary cancers in bone; also prostate and breast cancer'],
        ['Strontium-89', 'Reduce pain of prostate and bone cancer'],
        ['Yttrium-90', 'Cancer brachytherapy; as silicate colloid, arthritis pain in larger synovial joints']
      ]
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Iodine-131 both <b>diagnoses</b> (thyroid imaging) and <b>treats</b> (thyroid cancer).', page: 130 },
        { html: 'Lutetium-177 <b>treats</b> small tumors with beta radiation and gives just enough gamma for <b>imaging</b>.', page: 130 },
        { html: 'Samarium-153 is sold as <b>Quadramet</b>.', page: 130 }
      ]
    }
  ],
  full: [
    {
      id: 'therapeutic',
      title: 'Therapeutic radionuclides',
      page: 130,
      groups: [
        ['Cancer and blood', [
          'Iodine-125: cancer brachytherapy (prostate and brain).',
          'Iodine-131: treats thyroid cancer (see <a href="@ch10/diagnostic-agents-1#diagnostic-iodine">10.3</a> for its diagnostic uses).',
          'Iridium-192: supplied in wire form as an internal radiotherapy source for cancer treatment.',
          'Lutetium-177: emits beta radiation for the therapy of small tumors.',
          'Palladium-103: makes brachytherapy permanent; seeds are implanted, as printed, “for the detection” of early-stage prostate cancer.',
          'Phosphorus-32: treats polycythemia vera (excess red blood cells).'
        ]],
        ['Joints and bone pain', [
          'Dysprosium-165: an aggregated hydroxide for synovectomy treatment of arthritis.',
          'Erbium-169: relieves arthritic pain in synovial joints.',
          'Rhenium-186: relieves pain in bone cancer.',
          'Samarium-153, sold as Quadramet: relieves the pain of secondary cancers lodged in bone; also relief in prostate and breast cancer.',
          'Strontium-89: reduces the pain of prostate and bone cancer (see <a href="@ch03/nonessential-silver-to-strontium#nickel-strontium">3.6 Strontium</a>).',
          'Yttrium-90: cancer brachytherapy and, as a silicate colloid, relief of arthritis pain in larger synovial joints.'
        ]]
      ]
    }
  ],
  summary: [
    'Cancer: iodine-125 brachytherapy (prostate, brain); iodine-131 thyroid cancer; iridium-192 wire source; lutetium-177 beta for small tumors; palladium-103 permanent seeds (prostate).',
    'Phosphorus-32: polycythemia vera.',
    'Joints: dysprosium-165 synovectomy; erbium-169 synovial pain; yttrium-90 silicate colloid for larger joints (also brachytherapy).',
    'Bone pain: rhenium-186; samarium-153 (Quadramet) for secondary bone cancers; strontium-89 for prostate and bone cancer.'
  ],
  rapid: [
    ['Radionuclide for polycythemia vera', 'phosphorus-32', 130],
    ['Radionuclide supplied in wire form', 'iridium-192', 130],
    ['Brand name of samarium-153', 'Quadramet', 130],
    ['Aggregated hydroxide for synovectomy', 'dysprosium-165', 130],
    ['Radionuclide used as a silicate colloid for larger joints', 'yttrium-90', 130]
  ],
  questions: [
    ['ch10-tx-p32', 'r', 130, 'Which radionuclide treats polycythemia vera?', ['Phosphorus-32', 'This is its listed use (p. 130).'], ['Iridium-192', 'It is a wire-form radiotherapy source (p. 130).'], ['Erbium-169', 'It relieves synovial joint pain (p. 130).'], ['Iodine-131', 'It treats thyroid cancer (p. 130).']],
    ['ch10-tx-sm153', 'r', 130, 'Which radionuclide is sold as Quadramet?', ['Samarium-153', 'The book names this brand (p. 130).'], ['Strontium-89', 'It reduces prostate and bone cancer pain (p. 130).'], ['Rhenium-186', 'It relieves bone cancer pain (p. 130).'], ['Yttrium-90', 'It is used for brachytherapy and as a silicate colloid (p. 130).']],
    ['ch10-tx-ir192', 'u', 130, 'How is iridium-192 supplied for cancer treatment?', ['In wire form, as an internal radiotherapy source', 'This is the book’s description (p. 130).'], ['As an aggregated hydroxide', 'That is dysprosium-165 (p. 130).'], ['As a silicate colloid', 'That is yttrium-90 (p. 130).'], ['As seleno-methionine', 'That is selenium-75 (p. 129).']],
    ['ch10-tx-joint', 'r', 130, 'Which radionuclide form is used for arthritis pain in large synovial joints?', ['Yttrium-90 as a silicate colloid', 'This is its listed use (p. 130).'], ['Iodine-125 brachytherapy', 'It is for prostate and brain cancer (p. 130).'], ['Phosphorus-32', 'It treats polycythemia vera (p. 130).'], ['Iridium-192 wire', 'It is an internal cancer radiotherapy source (p. 130).']],
    ['ch10-tx-i131', 'u', 130, 'How is iodine-131 used?', ['For thyroid imaging as a diagnostic agent, and to treat thyroid cancer', 'It appears in both tables (pp. 128, 130).'], ['Only to treat polycythemia vera', 'That is phosphorus-32 (p. 130).'], ['Only for prostate and brain brachytherapy', 'That is iodine-125 (p. 130).'], ['As the generator parent of technetium-99m', 'That is molybdenum-99 (p. 129).']],
    ['ch10-tx-lu177', 'u', 130, 'Why can lutetium-177 both treat and image?', ['It emits beta radiation for small tumors and just enough gamma for imaging', 'The book lists both uses (pp. 128, 130).'], ['It emits only alpha particles', 'Targeted alpha therapy is bismuth-213 (p. 128).'], ['It is a cyclotron positron emitter for PET', 'The PET emitters are carbon-11, nitrogen-13, oxygen-15 and fluorine-18 (p. 128).'], ['It is a radiopaque contrast agent', 'Barium sulfate is the contrast agent the book describes (p. 131).']],
    ['ch10-ap-pd', 'ap', 130, 'Early-stage prostate cancer is to be treated with permanently implanted seeds. The radionuclide is:', ['Palladium-103', 'It is used for permanent brachytherapy seeds in early-stage prostate cancer (p. 130).'], ['Phosphorus-32', 'It treats polycythemia vera (p. 130).'], ['Dysprosium-165', 'It is used for synovectomy in arthritis (p. 130).'], ['Iodine-131', 'It treats thyroid cancer (p. 130).']]
  ]
};
