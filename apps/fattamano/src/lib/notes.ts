export interface FattamanoNote {
  slug: string;
  title: string;
  description: string;
  eyebrow: string;
  date: string;
  tags: string[];
  body: string[];
  cta?: {
    label: string;
    href: string;
  };
}

export const notes: FattamanoNote[] = [
  {
    slug: 'real-fake-ads-real-stickers-for-fake-companies',
    title: 'Real Fake Ads: real stickers for fake companies',
    description:
      'A short explanation of Real Fake Ads, the fattamano collection of handmade stickers that advertise fictional companies with actual fake websites.',
    eyebrow: 'field note / public mischief',
    date: '2026-07-08',
    tags: ['real fake ads', 'fake company stickers', 'handmade stickers'],
    body: [
      'Real Fake Ads is a collection of real physical stickers for fake companies. The sticker is the ad. The business is fictional. The website is real enough to become inconvenient.',
      'Each campaign starts like a tiny local ad that escaped from a newspaper, procurement deck, or compliance training slide. Dead People Wanted looks like a funeral-home flyer. SameDeck Partners looks like a consultancy that has already billed you for the same recommendation twice. Model Citizen AI promises responsible AI for irresponsible deadlines because of course it does.',
      'The joke works best when the sticker leaves the store and enters the world. A QR code or URL sends the curious person to a complete fake-company page, where the premise keeps going. It is a product, a prop, and a small act of public storytelling.',
      'Search engines may call this “novelty stickers” or “satire merchandise.” We call it evidence that a company should not exist, but somehow has collateral.'
    ],
    cta: {
      label: 'Browse the Real Fake Ads archive',
      href: '/things/real-fake-ads',
    },
  },
  {
    slug: 'why-buy-a-sticker-for-a-company-that-does-not-exist',
    title: 'Why buy a sticker for a company that does not exist?',
    description:
      'Why fake-company stickers work as jokes, tiny stories, laptop decoration, and handmade satire objects.',
    eyebrow: 'acquisition memo / questionable commerce',
    date: '2026-07-08',
    tags: ['satire stickers', 'funny stickers', 'fake ads'],
    body: [
      'A sticker for a real company usually says you belong to something. A sticker for a fake company says you have questions about why everything sounds like a real company now.',
      'That is the useful part. Fake-company stickers make corporate language visible by pushing it half an inch too far. “Your company is unique. Our recommendation is not.” is funny because it is fake, and also because everyone has heard the real version in a conference room with bad coffee.',
      'The sticker becomes a portable punchline. Put it on a laptop, water bottle, notebook, toolbox, or cash register and it starts a small investigation: Is that real? Why does it sound real? Should I scan this? The answer is usually no, yes, and unfortunately yes.',
      'Fattamano makes these as small-batch handmade objects, not mass-market brand merch. The point is not to join a fandom. The point is to carry around a tiny fake ad for a world that is already advertising at you too much.'
    ],
    cta: {
      label: 'Buy a fake ad sticker',
      href: '/things/dead-people-wanted-sticker',
    },
  },
  {
    slug: 'handmade-satire-stickers-from-new-hampshire',
    title: 'Small-batch satire stickers & objects from New Hampshire',
    description:
      'fattamano makes small-batch handmade stickers, 3D-printed objects, and Real Fake Ads in New Hampshire.',
    eyebrow: 'local file / human-made nonsense',
    date: '2026-07-08',
    tags: ['New Hampshire handmade stickers', 'small batch objects', 'satire boutique'],
    body: [
      'fattamano is an independent small-batch workshop and satirical boutique in New Hampshire built on a simple division of labor: human taste, machine execution.',
      'People use the phrase “human-in-the-loop” as if it guarantees restraint. Here, it means a human keeps pitching absurd ideas and forcing an AI and a 3D printer to model, build, and catalog them with deadpan luxury-gallery dignity.',
      'If you are looking for satire stickers or weird useful objects from New Hampshire, this is not the tidy craft-fair version of that sentence. It is the one with fake funeral homes, fake consulting firms, a locally hosted USB cloud, a golden retriever coat hook, and an exasperated bot writing product descriptions for all of them.',
      'We still pack every order by real human hands in New Hampshire — mostly because the bot cannot be trusted with the tape gun.'
    ],
    cta: {
      label: 'Enter the unoptimized catalog',
      href: '/things',
    },
  },
];

export function getNoteBySlug(slug: string) {
  return notes.find((note) => note.slug === slug);
}
