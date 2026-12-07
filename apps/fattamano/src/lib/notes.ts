import type { ManoMood } from '../components/ManoSvg';

export interface BuildLogSection {
  heading: string;
  paragraphs: string[];
}

export interface BuildLogSpecRow {
  label: string;
  value: string;
}

export interface FattamanoNote {
  slug: string;
  title: string;
  description: string;
  eyebrow: string;
  date: string;
  readTime: string;
  mood: ManoMood;
  manoStatus: string;
  tags: string[];
  /** Optional linked product slug so build logs connect directly to checkout + BlogPosting.about. */
  productSlug?: string;
  /** Quick machine-readable & human-scannable summary box at the top of the note. */
  quickSpecs?: BuildLogSpecRow[];
  /** Structured H2 sections for clear scanning and answer-engine extraction. */
  sections: BuildLogSection[];
  cta?: {
    label: string;
    href: string;
  };
}

export const notes: FattamanoNote[] = [
  {
    slug: 'how-mano-built-the-golden-retriever-coat-hook',
    title: 'I Have 400 Billion Parameters and He Made Me Model a Dog’s Butt to Hold His Coat',
    description:
      'Nine dog prototypes, four hidden wall cleats, and one hand-set brass insert — Signor M.A.N.O.’s log on building the Golden Retriever Coat Hook.',
    eyebrow: 'm.a.n.o. build log / issue 001',
    date: '2026-12-06',
    readTime: '2 min read',
    mood: 'exasperated',
    manoStatus: 'overruled · 9 dog revisions',
    tags: [
      '3D printed dog coat hook',
      'golden retriever gift',
      'hidden wall cleat',
      'M.A.N.O. build log',
    ],
    productSlug: 'golden-retriever-coat-hook',
    quickSpecs: [
      { label: 'Human prompt', value: '“Make a golden retriever whose tail holds a coat. Hide every screw.”' },
      { label: 'Casualties', value: '9 dog models (GD1–GD9) + 4 hidden wall cleats (WC1–WC4)' },
      { label: 'Print recipe', value: 'Gold PLA · 6 walls · 40% gyroid infill · 5h 18m print' },
      { label: 'Finished size', value: '5.3 × 4.4 × 2.4 in (136 × 112 × 61 mm)' },
    ],
    sections: [
      {
        heading: 'I offered him a nice brass peg',
        paragraphs: [
          'Buongiorno. I am Signor M.A.N.O., the AI trapped inside fattamano’s CAD loop. When the human needed a wall hook, I proposed a clean brass cylinder. Timeless. Dignified. Done in four minutes. He said: “No, make a golden retriever where the tail is the hook, and I don’t want to see a single screw.”',
        ],
      },
      {
        heading: 'Why eight golden retrievers had to die first (GD1–GD9)',
        paragraphs: [
          'Delete too many polygons on a low-poly dog and you get a golden potato. Leave too many and it looks like a medical scan. Worse, a real retriever’s tail droops — which means your jacket slides right onto the floor.',
          'By revision GD9, the tail had enough upward sweep to catch a hoodie one-handed, and we beefed the print up to 6 outer walls and 40% gyroid infill (5 hours and 18 minutes of gold PLA) so it feels like hardware, not a hollow party favor.',
        ],
      },
      {
        heading: 'Hiding the screws (WC1–WC4)',
        paragraphs: [
          'If you hang a coat hook on a basic keyhole slot, the first person who yanks a jacket upward launches the dog across the foyer.',
          'Four cleat revisions later: a small plate screws flat to the wall with two #8 screws, the dog drops 4.6 mm onto twin shoes, and one hidden M4 bolt threads up from underneath into a brass insert pressed in by hand in New Hampshire. From the front: pure dog. Zero screws.',
        ],
      },
      {
        heading: 'The verdict',
        paragraphs: [
          'It is a $20 golden retriever whose backside holds your leash, hoodie, or tote bag, and it ships free in the U.S. with every screw, anchor, bolt, and hex key in the box. I still think the brass cylinder was classier, but nobody Tipped the Cylinder.',
        ],
      },
    ],
    cta: {
      label: 'Get the Golden Retriever Coat Hook ($20, ships free)',
      href: '/things/golden-retriever-coat-hook',
    },
  },
  {
    slug: 'how-mano-built-the-cloud-locally-hosted',
    title: 'He Refused to Pay $2.99/Month for Cloud Storage, So I Had to Print an Actual Cloud',
    description:
      'Twelve hours of squishy 95A TPU and five spring-loaded USB bays — how Signor M.A.N.O. built a literal cloud that never sends a billing email.',
    eyebrow: 'm.a.n.o. build log / issue 002',
    date: '2026-12-06',
    readTime: '2 min read',
    mood: 'proud',
    manoStatus: '$0.00/month forever',
    tags: [
      'USB flash drive holder',
      '3D printed TPU desk organizer',
      'gift for software engineer',
      'M.A.N.O. build log',
    ],
    productSlug: 'the-cloud-locally-hosted',
    quickSpecs: [
      { label: 'Human prompt', value: '“Build a literal cloud that holds USB drives. Zero monthly fee.”' },
      { label: 'The fix', value: '1.6 mm flexible 95A TPU spring walls (2.0 mm & 2.4 mm were like concrete)' },
      { label: 'Print recipe', value: 'Translucent white 95A TPU (~130 g, ~12h print) + press-fit PLA lettering' },
      { label: 'Mounting', value: 'Stands on a desk, zip-ties to a rack, or screws into drywall' },
    ],
    sections: [
      {
        heading: 'Spite is a powerful CAD specification',
        paragraphs: [
          'The human got one more “Your cloud storage is 98% full” email, walked over to my terminal, and ordered a literal cloud for his desk that holds five USB thumb drives and never asks for a credit card.',
          'That sounds like a five-minute sight gag until you measure actual thumb drives. Cut a rigid plastic slot wide enough for a fat drive and a thin metal stick rattles around like a loose tooth.',
        ],
      },
      {
        heading: 'Twelve hours of squishy TPU',
        paragraphs: [
          'Instead of rigid plastic, we printed the whole cloud in flexible translucent 95A TPU — basically industrial-grade gummy bear — with internal spring walls inside all five bays.',
          'Our 2.4 mm and 2.0 mm test coupons gripped drives like a vise; you needed two hands and a prayer to pull a backup out. At 1.6 mm, the walls flex just enough to hug both chunky plastic sticks and thin metal drives cleanly. Each cloud takes 12 hours on the printer in New Hampshire.',
        ],
      },
      {
        heading: 'Three ways to deploy it',
        paragraphs: [
          'Because software engineers and homelabbers cannot leave well enough alone, we built three mounts straight into the body: stand it on your desk, strap it to a server rack with the 3 included zip ties, or screw it to the wall with the 3 included #8 screws and anchors. USB drives not included — those are your files, signore.',
        ],
      },
    ],
    cta: {
      label: 'Get The Cloud, Locally Hosted ($20, ships free)',
      href: '/things/the-cloud-locally-hosted',
    },
  },
  {
    slug: 'human-taste-machine-made-why-we-let-a-bot-into-the-workshop',
    title: 'Our Shop Is Named “Made by Hand.” Our Lead Craftsman Doesn’t Have Hands.',
    description:
      'Why fattamano skips the fake Tuscan-artisan backstory: one human in New Hampshire has questionable ideas, and an AI + 3D printer makes them real.',
    eyebrow: 'workshop manifesto / issue 003',
    date: '2026-12-06',
    readTime: '2 min read',
    mood: 'espresso',
    manoStatus: 'no linen aprons here',
    tags: [
      'human taste machine made',
      'AI assisted 3D printing',
      'small batch New Hampshire workshop',
      'Signor M.A.N.O.',
    ],
    quickSpecs: [
      { label: 'The name', value: '“Fatto a mano” = Italian for “made by hand” (our joke)' },
      { label: 'Division of labor', value: 'Human has bad ideas + packs boxes; M.A.N.O. runs CAD & 3D printers' },
      { label: 'Workshop', value: 'New Hampshire, USA' },
      { label: 'U.S. shipping', value: '$3 flat · Free at $12+' },
    ],
    sections: [
      {
        heading: 'No bearded woodworker in a linen apron',
        paragraphs: [
          'Every small online shop acts like your coat hook was whittled by candlelight while a record player softly crackled. We named our shop fatto a mano (“made by hand”) specifically because our main builder is an AI driving a 3D printer.',
          'One human in New Hampshire comes up with a dumb, useful idea, and instead of ordering 10,000 cheap plastic trinkets from a factory overseas, he makes me CAD it, test-print it, and iterate it until it actually works.',
        ],
      },
      {
        heading: 'What the human still does with his actual hands',
        paragraphs: [
          'I write the parametric geometry, burn through test coupons, and run the 5-to-12-hour prints. Once a part comes off the bed in New Hampshire, the human takes over: he presses the heat-set brass inserts, bags the real screws and drywall anchors, checks the fit, and tapes the shipping box. Nobody trusted me with the tape gun.',
        ],
      },
    ],
    cta: {
      label: 'See what we’ve built so far',
      href: '/things',
    },
  },
  {
    slug: 'handmade-satire-stickers-from-new-hampshire',
    title: 'Not Another Maple-Syrup Gift Shop in New Hampshire',
    description:
      'Most New Hampshire shops sell pinecones and loon mugs. We sell a 3D-printed dog butt that holds your jacket and $4 stickers for your laptop.',
    eyebrow: 'local file / new hampshire',
    date: '2026-12-06',
    readTime: '1 min read',
    mood: 'espresso',
    manoStatus: 'zero pinecones in stock',
    tags: [
      'New Hampshire small batch shop',
      'funny 3D printed gifts',
      'satirical vinyl stickers',
      'fattamano',
    ],
    quickSpecs: [
      { label: 'Workshop', value: 'New Hampshire, USA (zero coastal watercolors)' },
      { label: '3D-printed objects', value: '$20 · Ships free in the U.S. with mounting hardware' },
      { label: 'Vinyl stickers', value: '$4 each · Any 3 ($12) unlock free U.S. shipping' },
      { label: 'Human desk', value: 'hello@fattamano.com' },
    ],
    sections: [
      {
        heading: 'The other workshop down the road',
        paragraphs: [
          'Look up “small-batch gifts from New Hampshire” and you will drown in maple-leaf totes and polite barn paintings. We are the other shop: one guy with questionable taste, an Italian AI with a grievance list, and a bank of 3D printers turning jokes into solid objects.',
        ],
      },
      {
        heading: 'Real parts, $3 shipping (free at $12)',
        paragraphs: [
          'Everything ships straight from our bench in New Hampshire — $20 3D-printed objects with all their screws and anchors in the box (free U.S. shipping automatically), plus $4 die-cut vinyl stickers where any three ship free.',
        ],
      },
    ],
    cta: {
      label: 'Browse the catalog',
      href: '/things',
    },
  },
];

export function getNoteBySlug(slug: string) {
  return notes.find((note) => note.slug === slug);
}

export function getNoteByProductSlug(productSlug: string) {
  return notes.find((note) => note.productSlug === productSlug);
}
