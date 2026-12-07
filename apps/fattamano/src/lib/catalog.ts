import type { FattamanoProduct, RichTextBlock } from './types';

export const ALL_PRODUCTS_DETAILED_QUERY = `*[_type == "fattamanoProduct"] | order(dateAdded desc) {
  _id, title, slug, tagline, description, images, category, priceCents, priceDisplayOverride,
  buyUrl, status, stock, dateAdded, featured, tags, seo
}`;

/**
 * Retired Real Fake Ads sticker SKUs. Filtered out of the storefront, sitemap,
 * llms.txt, and merchant feed even if legacy documents remain published in Sanity.
 */
export const RETIRED_PRODUCT_SLUGS = new Set<string>([
  'dead-people-wanted-sticker',
  'samedeck-partners-sticker',
]);

export interface ProductDimensions {
  widthMm: number;
  heightMm: number;
  depthMm: number;
  display: string;
}

export interface ProductFaqItem {
  question: string;
  answer: string;
}

export interface ProductSpecProfile {
  /** Human-readable product category for Schema.org Product.category. */
  schemaCategory: string;
  /** Google Product Taxonomy string for Google Merchant Center free listings. */
  googleProductCategory: string;
  /** Material description for shoppers, schema, and shopping feeds. */
  material: string;
  /** Optional physical dimensions (millimeters + human-readable string). */
  dimensions?: ProductDimensions;
  /** Short workshop fabrication note (shown in specs & machine summaries). */
  fabrication: string;
  /** What ships in the package. */
  inTheBox: string;
  /** Plain-English gift and use-case phrases (helps AEO/GEO matching). */
  idealFor: string[];
  /** Handling time range in business days. */
  handlingDays: [number, number];
  /** Human-readable lead time copy. */
  leadTimeNote: string;
  /** Optional M.A.N.O. Build Log slug linked from the product page. */
  buildLogSlug?: string;
  /** Short product-specific Q&A for shoppers and FAQPage schema. */
  faqs: ProductFaqItem[];
}

export const PRODUCT_SPECS: Record<string, ProductSpecProfile> = {
  'golden-retriever-coat-hook': {
    schemaCategory: 'Wall-Mounted Dog Coat & Leash Hook',
    googleProductCategory:
      'Home & Garden > Household Supplies > Storage & Organization > Clothing & Closet Storage > Coat Hooks & Racks',
    material: 'Gold PLA (3D printed) + hand-set M4 brass insert',
    dimensions: {
      widthMm: 136,
      heightMm: 112,
      depthMm: 61,
      display: '5.3 × 4.4 × 2.4 in (136 × 112 × 61 mm)',
    },
    fabrication: '9 dog revisions + 4 cleat revisions · 6 walls · 40% gyroid infill (~5h 18m print in NH)',
    inTheBox:
      'Retriever hook, hidden wall cleat, two #8 screws, two drywall anchors, M4 locking bolt + washer, 3 mm hex key, install card',
    idealFor: [
      'Golden retriever owners & dog lovers',
      'Entryway leash, hoodie, or tote hook',
      'Funny housewarming gifts under $25',
    ],
    handlingDays: [3, 5],
    leadTimeNote: 'Printed to order in New Hampshire — ships in 3–5 business days.',
    buildLogSlug: 'how-mano-built-the-golden-retriever-coat-hook',
    faqs: [
      {
        question: 'How does it mount with zero visible screws?',
        answer:
          'Screw the small hidden cleat to your wall (two #8 screws + anchors included), slide the dog down onto it, and tighten one M4 bolt from underneath into a brass insert. From the front: pure dog.',
      },
      {
        question: 'What can the tail actually hold?',
        answer:
          '6 outer walls and 40% gyroid infill handle everyday entryway duty — dog leashes, jackets, hoodies, and tote bags. Not load-rated for bowling balls.',
      },
      {
        question: 'Are screws and tools in the box?',
        answer:
          'Yes — screws, drywall anchors, locking bolt, washer, and a 3 mm hex key are all in the bag. You just need a drill and 10 minutes.',
      },
      {
        question: 'How much is shipping?',
        answer:
          'Free in the U.S. (every $12+ order ships free). Printed in New Hampshire and ships in 3–5 business days.',
      },
    ],
  },
  'the-cloud-locally-hosted': {
    schemaCategory: '5-Bay 3D-Printed USB Flash Drive Holder & Desk Organizer',
    googleProductCategory:
      'Electronics > Electronics Accessories > Computer Accessories > USB Flash Drive Cases & Organizers',
    material: 'Squishy translucent 95A TPU body + press-fit blue PLA lettering',
    dimensions: {
      widthMm: 167,
      heightMm: 97,
      depthMm: 34,
      display: '6.6 × 3.8 × 1.3 in (167 × 97 × 34 mm)',
    },
    fabrication: '12-hour flexible TPU print in NH with five 1.6 mm spring-grip USB bays',
    inTheBox:
      '5-bay TPU USB cloud, 3 zip ties, 3 #8 wall screws + drywall anchors (USB drives not included)',
    idealFor: [
      'Software engineers, sysadmins & homelabbers',
      'Anyone tired of $2.99/mo cloud storage emails',
      'Desk, server-rack, or wall thumb-drive storage',
    ],
    handlingDays: [3, 5],
    leadTimeNote: 'Printed in New Hampshire — ships in 3–5 business days.',
    buildLogSlug: 'how-mano-built-the-cloud-locally-hosted',
    faqs: [
      {
        question: 'What USB drives fit without falling out?',
        answer:
          'The five bays have flexible 1.6 mm TPU spring walls that flex to grip both fat plastic USB-A thumb drives and thin metal sticks without rattling.',
      },
      {
        question: 'How do you mount it?',
        answer:
          'Three ways out of the box: stand it on your desk, zip-tie it to a server rack or shelf post, or screw it to the wall (zip ties, screws, and anchors are all included).',
      },
      {
        question: 'Are USB drives included?',
        answer:
          'No — those are your files, signore. It holds up to five of your own USB-A drives.',
      },
      {
        question: 'Is there a monthly subscription?',
        answer:
          '$0.00/month forever. Dust occasionally.',
      },
    ],
  },
};

const STICKER_DEFAULT_SPEC: ProductSpecProfile = {
  schemaCategory: 'Die-Cut Vinyl Satirical Sticker',
  googleProductCategory: 'Arts & Entertainment > Hobbies & Creative Arts > Arts & Crafts > Decorative Stickers',
  material: 'Durable adhesive-backed vinyl',
  fabrication: 'Small-batch satirical vinyl sticker, inspected and packed by hand in New Hampshire',
  inTheBox: '1 vinyl sticker packed flat in a protective mailer',
  idealFor: [
    'Laptops, water bottles, notebooks, and toolboxes',
    'Funny stocking stuffers and small gifts under $5',
    'Bundling three stickers ($12) for free U.S. shipping',
  ],
  handlingDays: [1, 3],
  leadTimeNote: 'In stock in New Hampshire — ships in 1–3 business days.',
  faqs: [
    {
      question: 'Where can I put this sticker?',
      answer:
        'Clean, smooth surfaces — laptops, water bottles, notebooks, hard cases, and workshop toolboxes.',
    },
    {
      question: 'How does shipping work for $4 stickers?',
      answer:
        'U.S. shipping is a flat $3, or free on any U.S. order of $12 or more — so grabbing three $4 stickers (or pairing a sticker with a $20 3D-printed object) unlocks free U.S. shipping.',
    },
    {
      question: 'How fast do stickers ship?',
      answer:
        'In-stock stickers are packed by real human hands in New Hampshire and ship within 1–3 business days.',
    },
  ],
};

const OBJECT_DEFAULT_SPEC: ProductSpecProfile = {
  schemaCategory: 'Small-Batch 3D-Printed Novelty Object',
  googleProductCategory: 'Home & Garden > Decor',
  material: '3D-printed polymer, finished and packed in New Hampshire',
  fabrication: 'Machine-made in small batches in New Hampshire with Signor M.A.N.O.',
  inTheBox: '1 small-batch 3D-printed object packed by hand in New Hampshire',
  idealFor: ['Unique 3D-printed gifts', 'Desk and home oddities'],
  handlingDays: [3, 5],
  leadTimeNote: 'Small-batch made in New Hampshire — ships in 3–5 business days.',
  faqs: [
    {
      question: 'How is this made?',
      answer:
        'Designed with AI-assisted CAD, 3D printed in small batches in our New Hampshire workshop, and finished, inspected, and packed by a real human.',
    },
    {
      question: 'How much is U.S. shipping?',
      answer:
        'U.S. orders ship for $3 flat and ship free at $12 or more.',
    },
  ],
};

export function getProductSpec(slug: string, category?: string | null): ProductSpecProfile {
  if (PRODUCT_SPECS[slug]) return PRODUCT_SPECS[slug];
  return category === 'sticker' ? STICKER_DEFAULT_SPEC : OBJECT_DEFAULT_SPEC;
}

export function isActiveProduct(product: Pick<FattamanoProduct, 'slug'> | null | undefined): boolean {
  const slug = product?.slug?.current;
  if (!slug) return false;
  return !RETIRED_PRODUCT_SLUGS.has(slug);
}

export function filterActiveProducts<T extends Pick<FattamanoProduct, 'slug'>>(products: T[]): T[] {
  return products.filter(isActiveProduct);
}

/**
 * Clean legacy "Real Fake Ads / Local Copy Department" references out of Sanity
 * text on kept products (such as the USB cloud) so public pages, meta tags, and
 * feeds stay consistent even before Sanity Studio copy is edited.
 */
export function sanitizeProductText(text: string): string {
  return text
    .replace(/^The flagship object of the Local Copy Department:\s*/i, 'A ')
    .replace(/\s*The Local Copy Department flagship from Real Fake Ads by fattamano\.?/gi, ' Small-batch 3D-printed in New Hampshire by fattamano.')
    .replace(/\bfrom Real Fake Ads by fattamano\b/gi, 'by fattamano')
    .replace(/\bA a\b/g, 'A')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

export function sanitizeProductBlocks(blocks?: RichTextBlock[]): string[] {
  if (!blocks?.length) return [];
  return blocks
    .filter((block) => block._type === 'block')
    .map((block) => sanitizeProductText(block.children?.map((c) => c.text ?? '').join('') ?? ''))
    .filter(Boolean);
}

export function productMetaDescription(product: FattamanoProduct): string {
  const raw =
    product.seo?.metaDescription ||
    product.tagline ||
    `${product.title} — small-batch 3D-printed and packed in New Hampshire by fattamano.`;
  return sanitizeProductText(raw);
}
