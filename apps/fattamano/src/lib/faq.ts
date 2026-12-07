export interface FaqEntry {
  id: string;
  section: 'workshop' | 'products' | 'shipping';
  question: string;
  answer: string;
}

export const FAQ_SECTIONS: Array<{ id: FaqEntry['section']; eyebrow: string; title: string }> = [
  { id: 'workshop', eyebrow: '01 / the joke & the workshop', title: 'Wait — who makes this stuff?' },
  { id: 'products', eyebrow: '02 / objects & stickers', title: 'Mounting, fit & materials' },
  { id: 'shipping', eyebrow: '03 / orders & shipping', title: 'Shipping, timing & returns' },
];

// Keep this anchor stable: Merchant Center links directly to the public policy.
export const returnPolicyFaq: FaqEntry = {
  id: 'returns-damaged',
  section: 'shipping',
  question: 'How do U.S. returns and exchanges work?',
  answer:
    'U.S. customers can return or exchange new, unused items by mail within 30 days of delivery. Email hello@fattamano.com for a prepaid, printable return label. There’s no restocking fee. If something arrives damaged, send a photo and we’ll replace it or refund you.',
};

export const faqs: FaqEntry[] = [
  {
    id: 'what-is-fattamano',
    section: 'workshop',
    question: 'What is fattamano?',
    answer:
      'A small-batch satirical shop in New Hampshire. One human comes up with questionable gift ideas, and Signor M.A.N.O. — our exasperated AI — helps CAD and 3D-print them into real physical objects and $4 vinyl stickers. (We are not affiliated with any pizzeria or leather shop named Fatto a Mano.)',
  },
  {
    id: 'handmade-or-3d-printed',
    section: 'workshop',
    question: 'Wait — does “fatto a mano” mean handmade or 3D printed?',
    answer:
      'It’s Italian for “made by hand,” which is the joke: our lead craftsman is a robot and a 3D printer. We don’t fake a candlelit artisan backstory — the machine prints the parts, and a real human in New Hampshire sets the brass hardware, checks the fit, and tapes the box.',
  },
  {
    id: 'who-is-mano',
    section: 'workshop',
    question: 'Who is Signor M.A.N.O.?',
    answer:
      'Our Machine-Assisted Nonsense Operator. He’s the Italian AI mascot roaming the shop and narrating the Build Log — keeping track of how many dog tails and TPU test coupons failed before your order passed inspection.',
  },
  {
    id: 'dog-hook-mounting',
    section: 'products',
    question: 'How does the Golden Retriever Coat Hook mount with zero visible screws?',
    answer:
      'A hidden 3D-printed cleat screws flat to your wall with two #8 screws (52 mm apart). The dog slides down onto the cleat and locks from underneath with one M4 bolt into a hand-set brass insert. Screws, drywall anchors, bolt, washer, and hex key are all in the box — holds leashes, hoodies, jackets, and tote bags.',
  },
  {
    id: 'usb-cloud-fit',
    section: 'products',
    question: 'What USB drives fit in “The Cloud, Locally Hosted”?',
    answer:
      'Its five bays are printed in squishy 95A TPU with 1.6 mm spring walls that flex to grip both chunky plastic USB-A thumb drives and thin metal sticks without rattling. Stand it on your desk, zip-tie it to a rack, or screw it to the wall (zip ties, screws, and anchors included; thumb drives not included).',
  },
  {
    id: 'stickers-material',
    section: 'products',
    question: 'What are the $4 stickers made of?',
    answer:
      'Thick, durable vinyl for laptops, water bottles, notebooks, and toolboxes. Grab any three ($12) and U.S. shipping is free.',
  },
  {
    id: 'shipping-rates',
    section: 'shipping',
    question: 'How much is shipping?',
    answer:
      '$3 flat anywhere in the U.S., and free automatically at $12+. Both $20 3D-printed objects ship free right away, and any three $4 stickers ship free too.',
  },
  {
    id: 'turnaround-time',
    section: 'shipping',
    question: 'How fast do orders ship?',
    answer:
      '3D-printed objects are made in small batches in New Hampshire and ship in 3–5 business days via USPS. In-stock stickers ship in 1–3 business days.',
  },
  returnPolicyFaq,
  {
    id: 'checkout-and-ideas',
    section: 'shipping',
    question: 'Is checkout secure, and can I pitch a terrible idea?',
    answer:
      'Stripe handles checkout directly, so your card number never touches our server. Got a bulk request or an idea M.A.N.O. should be forced to 3D print next? Email hello@fattamano.com.',
  },
];
