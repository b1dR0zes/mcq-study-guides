/* 5.5 Protectives and adsorbents. Source: pp. 75–76. */
const S = (n) => `<sub>${n}</sub>`;
export default {
  slug: 'protectives-adsorbents',
  number: '5.5',
  title: 'Protectives and adsorbents',
  pages: [75, 76],
  intro: { html: 'These agents treat mild diarrhea. They adsorb toxins, bacteria and viruses and coat the intestinal lining. Bismuth salts, kaolin and activated charcoal are the book’s examples.', page: 75 },
  quick: [
    {
      type: 'table',
      id: 'protective-products',
      title: 'Protectives and adsorbents',
      page: 76,
      columns: [{ label: 'Product' }, { label: 'Also called', recall: true }, { label: 'Use', recall: true }],
      rows: [
        ['Bismuth subnitrate', 'Basic bismuth nitrate, white bismuth, Spanish white', 'Non-irritant intestinal antiseptic; diarrhea; said to inhibit pepsin; mainly in milk of bismuth'],
        ['Bismuth subcarbonate', 'Basic bismuth carbonate', 'Protective with antacid effect; radiopaque contrast medium; astringent; absorbent in diarrhea'],
        ['Milk of bismuth', 'Bismuth magma, bismuth cream', 'Astringent and antacid; usual dose 5 mL'],
        ['Bismuth subsalicylate', 'Pink bismuth', 'Diarrhea; part of a multidrug regimen to eradicate H. pylori'],
        ['Kaolin', 'Porcelain clay, China clay, Bolus Alba', 'With pectin, a protective and adsorbent in diarrhea'],
        ['Activated charcoal', 'None given', 'Antidote in certain poisonings; diarrhea']
      ]
    },
    {
      type: 'flow',
      id: 'milk-of-bismuth',
      title: 'Making milk of bismuth',
      page: 76,
      steps: [
        { title: 'Start', text: 'Bismuth subnitrate.' },
        { title: 'Add nitric acid', text: 'It becomes bismuth nitrate.' },
        { title: 'Add ammonium carbonate and ammonia solution', text: 'Bismuth nitrate becomes bismuth hydroxide and bismuth subcarbonate.' },
        { title: 'Product', text: 'Both, suspended in water, make milk of bismuth.' }
      ]
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Black stools after bismuth come from intestinal <b>hydrogen sulfide</b> acting on the bismuth salts.', page: 75 },
        { html: 'Diarrhea is a <b>symptom</b>, not a disease.', page: 75 },
        { html: 'Antibacterials work only when a <b>real microbial infection</b> is present.', page: 75 }
      ]
    }
  ],
  full: [
    {
      id: 'diarrhea',
      title: 'Diarrhea and its treatment',
      page: 75,
      groups: [
        ['Diarrhea', [
          'Protectives and adsorbents are commonly used for mild diarrhea.',
          'Diarrhea is a symptom, not a disease. When digestion or absorption is impaired, intestinal bulk rises, stimulating peristalsis that pushes the contents to the anus.',
          'It is serious in the very young and the elderly: fluid and electrolyte loss quickly leads to dehydration and electrolyte imbalance.'
        ]],
        ['Parts of an antidiarrheal product', [
          'Most products contain an adsorptive-protective, an antidiarrheal agent and possibly an antibacterial.',
          'The antidiarrheal acts directly on gut smooth muscle, giving a spasm-like effect that decreases peristalsis and increases segmentation.',
          'Antibacterials work only if a real microbial infection is present.',
          'The adsorbent-protective supposedly adsorbs toxins, bacteria and viruses and coats the intestinal mucosa.'
        ]]
      ]
    },
    {
      id: 'bismuth',
      title: 'Bismuth-containing products',
      page: [75, 76],
      official: 'USP 38 / NF 33',
      groups: [
        ['How bismuth acts', [
          ['How bismuth harms H. pylori is unclear. Studies link the antimicrobial action of heavy metals such as bismuth to their effect on bacterial iron uptake (see <a href="@ch01/titanium-nitrogen-vanadium#arsenic-antimony-bismuth">1.7 Bismuth</a>).', 75],
          ['Iron is a cofactor for many essential enzyme processes, so many of bismuth’s effects may come from iron limitation.', 75],
          ['These effects: less intracellular ATP; blocked protein and cell wall synthesis and membrane function; less capsular polysaccharide (Bland et al., 2004).', 75],
          ['The soluble bismuth cation supposedly acts as a mild astringent and antiseptic.', 75],
          ['Intestinal hydrogen sulfide acts on bismuth salts to form what the book calls bismuth sulfate, hence the black stools after oral bismuth.', 75]
        ], [{ type: 'booknote', id: 'sulfate-note', html: 'The book names the product of hydrogen sulfide and bismuth salts “bismuth sulfate”. A sulfide would be expected from hydrogen sulfide, so the name may be a misprint. The site keeps the book’s wording, and no question tests the product’s name.', page: 75 }]],
        ['Bismuth subnitrate and subcarbonate', [
          [`Bismuth subnitrate ([Bi(OH)${S(2)}NO${S(3)}]${S(4)}·BiO(OH)): basic bismuth nitrate, white bismuth, Spanish white.`, 76],
          ['A non-irritant intestinal antiseptic for gastric ulcers and inflammation, and a common diarrhea remedy; said to inhibit pepsin.', 76],
          ['Its main use is in milk of bismuth, where it probably acts as a mild astringent-protective.', 76],
          [`Bismuth subcarbonate (Bi${S(2)}O${S(2)}(CO${S(3)})): basic bismuth carbonate.`, 76],
          ['A protective with antacid effect in stomach and bowel inflammation; also a radiopaque contrast medium, an astringent and an absorbent in diarrhea.', 76]
        ]],
        ['Milk of bismuth and bismuth subsalicylate', [
          ['Milk of bismuth (also an antacid): bismuth magma, bismuth cream. Bismuth hydroxide and bismuth subcarbonate in water suspension.', 76],
          ['Made by turning bismuth subnitrate into bismuth nitrate with nitric acid; ammonium carbonate and ammonia solution then turn it into the hydroxide and subcarbonate.', 76],
          ['Applied as an astringent and taken as an antacid. Usual dose: 5 mL.', 76],
          [`Bismuth subsalicylate (C${S(7)}H${S(6)}BiO${S(4)}): pink bismuth, listed with Kaopectate. Treats diarrhea and is part of a multidrug regimen to eradicate H. pylori, lowering the risk of duodenal ulcer.`, 76]
        ], [{ type: 'booknote', id: 'kaopectate-note', html: 'The book lists Kaopectate as a name for bismuth subsalicylate, and also names kaolin with pectin as Kaopectate. The site keeps both as printed, and no question tests the brand name.', page: 76 }]]
      ]
    },
    {
      id: 'kaolin-charcoal',
      title: 'Kaolin and activated charcoal',
      page: 76,
      official: 'USP 38 / NF 33',
      groups: [
        ['Adsorbents', [
          `Kaolin (Al${S(2)}O${S(3)}·2SiO${S(2)}·2H${S(2)}O): porcelain clay, China clay, Bolus Alba.`,
          'Used with the vegetable carbohydrate pectin as a protective and adsorbent in diarrheal disorders.',
          'Activated charcoal: recommended as an antidote in certain types of poisoning; it also treats diarrhea.'
        ]]
      ]
    }
  ],
  summary: [
    'Diarrhea is a symptom; serious in the very young and elderly. Products: adsorptive-protective, antidiarrheal (less peristalsis, more segmentation), maybe an antibacterial.',
    'Bismuth may starve bacteria of iron; soluble bismuth is a mild astringent and antiseptic; hydrogen sulfide on bismuth gives black stools.',
    'Subnitrate (Spanish white): antiseptic, mainly in milk of bismuth. Subcarbonate: protective, radiopaque. Subsalicylate (pink bismuth): diarrhea, H. pylori.',
    'Kaolin (Bolus Alba) with pectin: protective-adsorbent. Activated charcoal: poisoning antidote, diarrhea.'
  ],
  rapid: [
    ['Three parts of most antidiarrheal products', 'adsorptive-protective, antidiarrheal agent, possibly an antibacterial', 75],
    ['Why diarrhea is serious in the very young or elderly', 'fluid and electrolyte loss: dehydration, imbalance', 75],
    ['Action of the soluble bismuth cation', 'mild astringent and antiseptic', 75],
    ['Bismuth subnitrate main use', 'in milk of bismuth, as a mild astringent-protective', 76],
    ['Milk of bismuth contents', 'bismuth hydroxide and bismuth subcarbonate in water', 76],
    ['Milk of bismuth dose', '5 mL', 76],
    ['Kaolin is paired with', 'pectin', 76],
    ['Activated charcoal uses', 'antidote in certain poisonings; diarrhea', 76]
  ],
  questions: [
    ['ch05-pa-symptom', 'r', 75, 'How does the book describe diarrhea?', ['As a symptom, not a disease', 'The book states this (p. 75).'], ['As a disease in its own right', 'The book calls it a symptom, not a disease (p. 75).'], ['As always caused by infection', 'Antibacterials help only with a real infection (p. 75).'], ['As a problem only in adults', 'It is serious in the very young and the elderly (p. 75).']],
    ['ch05-pa-antidiarrheal', 'u', 75, 'How should the antidiarrheal agent in a product act?', ['Directly on gut smooth muscle, decreasing peristalsis and increasing segmentation', 'This is the book’s description (p. 75).'], ['By increasing peristalsis', 'Increased peristalsis drives diarrhea (p. 75).'], ['By killing microorganisms', 'That is the antibacterial’s role (p. 75).'], ['By adsorbing toxins', 'That is the adsorbent-protective’s role (p. 75).']],
    ['ch05-pa-black-stool', 'a', 75, 'A patient taking a bismuth preparation reports black stools. What explains this, per the book?', ['Intestinal hydrogen sulfide acting on the bismuth salts', 'The book gives this explanation (p. 75).'], ['A bleeding gastric ulcer', 'The book explains the black stools by hydrogen sulfide acting on bismuth (p. 75).'], ['Iron limitation in bacteria', 'Iron limitation is bismuth’s proposed effect on bacteria (p. 75).'], ['Aluminum in kaolin', 'The book links black stools to bismuth and hydrogen sulfide (p. 75).']],
    ['ch05-pa-hpylori', 'u', 75, 'Studies cited by the book link bismuth’s action on bacteria such as H. pylori to what?', ['Its effect on bacterial iron uptake', 'Iron limitation may explain many of its effects (p. 75).'], ['Neutralizing gastric acid', 'The book links its antimicrobial action to iron uptake (p. 75).'], ['Lowering gas bubble surface tension', 'That is simethicone (p. 74).'], ['Raising the osmotic load of the gut', 'That is how saline cathartics work (p. 77).']],
    ['ch05-pa-spanish-white', 'r', 76, 'What is Spanish white?', ['Bismuth subnitrate', 'The book gives this synonym (p. 76).'], ['Bismuth subcarbonate', 'Its synonym is basic bismuth carbonate (p. 76).'], ['Kaolin', 'Kaolin is Bolus Alba (p. 76).'], ['Precipitated calcium carbonate', 'That is precipitated chalk (p. 72).']],
    ['ch05-pa-radiopaque', 'r', 76, 'Which bismuth compound is also a radiopaque contrast medium?', ['Bismuth subcarbonate', 'The book lists this use (p. 76).'], ['Bismuth subnitrate', 'It is an intestinal antiseptic used mainly in milk of bismuth (p. 76).'], ['Bismuth subsalicylate', 'It treats diarrhea and helps eradicate H. pylori (p. 76).'], ['Milk of bismuth', 'It is an astringent and antacid (p. 76).']],
    ['ch05-pa-milk-prep', 'u', 76, 'How is milk of bismuth made?', ['Bismuth subnitrate is turned into bismuth nitrate with nitric acid, then into the hydroxide and subcarbonate with ammonium carbonate and ammonia', 'This is the book’s method (p. 76).'], ['Kaolin is mixed with pectin', 'Kaolin with pectin is a separate product (p. 76).'], ['Bismuth subsalicylate is dissolved in water', 'The book starts from bismuth subnitrate (p. 76).'], ['Magnesium oxide is added to water', 'That is how magnesium oxide is given (p. 73).']],
    ['ch05-pa-subsalicylate', 'a', 76, 'A patient starts a multidrug regimen to eradicate H. pylori and lower duodenal ulcer risk. Which bismuth product is part of it?', ['Bismuth subsalicylate', 'The book lists this use (p. 76).'], ['Bismuth subnitrate', 'Its main use is in milk of bismuth (p. 76).'], ['Bismuth subcarbonate', 'It is a protective, radiopaque medium, astringent and absorbent (p. 76).'], ['Milk of bismuth', 'It is an astringent and antacid (p. 76).']]
  ]
};
