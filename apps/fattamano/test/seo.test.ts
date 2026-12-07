import { describe, expect, it } from 'vitest';
import {
  absoluteUrl,
  buildMerchantFeedXml,
  collectionPageSchema,
  faqPageSchema,
  organizationSchema,
  productSchema,
} from '../src/lib/seo';
import { filterActiveProducts, sanitizeProductText } from '../src/lib/catalog';
import { buildLlmsFullTxt, buildLlmsTxt } from '../src/lib/llms';
import { faqs } from '../src/lib/faq';
import type { FattamanoProduct, FattamanoSettings } from '../src/lib/types';

const settings: FattamanoSettings = {
  contactEmail: 'hello@fattamano.com',
  shippingZones: [
    {
      label: 'United States',
      countryCodes: ['US'],
      rateCents: 300,
      freeShippingThresholdCents: 1200,
    },
  ],
};

const sampleProducts: FattamanoProduct[] = [
  {
    _id: 'prod-dog',
    title: 'Golden Retriever Coat Hook',
    slug: { current: 'golden-retriever-coat-hook' },
    tagline: 'A very good boy who holds your leash.',
    category: 'other',
    priceCents: 2000,
    status: 'available',
    stock: 2,
    seo: {
      metaDescription: 'Low-poly 3D-printed golden retriever coat and leash hook with hidden wall cleat.',
    },
  },
  {
    _id: 'prod-cloud',
    title: 'The Cloud, Locally Hosted',
    slug: { current: 'the-cloud-locally-hosted' },
    tagline: 'Five-bay flexible TPU USB cloud.',
    category: 'other',
    priceCents: 2000,
    status: 'available',
    stock: 1,
    seo: {
      metaDescription:
        'A 3D-printed flexible cloud that holds five USB drives. The Local Copy Department flagship from Real Fake Ads by fattamano.',
    },
  },
  {
    _id: 'prod-sticker',
    title: 'Permanent Underclass',
    slug: { current: 'permanent-underclass' },
    tagline: 'A durable label for late-stage vibes.',
    category: 'sticker',
    priceCents: 400,
    status: 'available',
    stock: 10,
  },
  {
    _id: 'prod-retired',
    title: 'Dead People Wanted Sticker',
    slug: { current: 'dead-people-wanted-sticker' },
    tagline: 'Retired Real Fake Ad.',
    category: 'sticker',
    priceCents: 400,
    status: 'available',
    stock: 10,
  },
];

describe('AEO & GEO helpers', () => {
  it('normalizes canonical absolute URLs without trailing slashes except root', () => {
    expect(absoluteUrl('/')).toBe('https://fattamano.com/');
    expect(absoluteUrl('/things/')).toBe('https://fattamano.com/things');
    expect(absoluteUrl('/things/golden-retriever-coat-hook/')).toBe(
      'https://fattamano.com/things/golden-retriever-coat-hook',
    );
  });

  it('filters retired Real Fake Ads stickers and sanitizes legacy campaign prose', () => {
    const active = filterActiveProducts(sampleProducts);
    expect(active.map((p) => p.slug.current)).toEqual([
      'golden-retriever-coat-hook',
      'the-cloud-locally-hosted',
      'permanent-underclass',
    ]);
    expect(
      sanitizeProductText(
        'The flagship object of the Local Copy Department: a soft, translucent 3D-printed cloud.',
      ),
    ).toBe('A soft, translucent 3D-printed cloud.');
    expect(
      sanitizeProductText(
        'Desk or wall mount. The Local Copy Department flagship from Real Fake Ads by fattamano.',
      ),
    ).not.toMatch(/Real Fake Ads|Local Copy Department/i);
  });

  it('emits rich Product JSON-LD with descriptive category, dimensions, free/flat shipping, and return policy', () => {
    const dogSchema = productSchema(sampleProducts[0], settings);
    expect(dogSchema.category).toBe('Wall-Mounted Dog Coat & Leash Hook');
    expect(dogSchema.material).toContain('Gold PLA');
    expect((dogSchema as any).width?.value).toBe(136);
    expect((dogSchema.offers as any).shippingDetails.shippingRate.value).toBe('0.00');
    expect((dogSchema.offers as any).hasMerchantReturnPolicy.merchantReturnDays).toBe(30);

    const stickerSchema = productSchema(sampleProducts[2], settings);
    expect(stickerSchema.category).toBe('Die-Cut Vinyl Satirical Sticker');
    expect((stickerSchema.offers as any).shippingDetails.shippingRate.value).toBe('3.00');
  });

  it('keeps the Merchant Center policy URL, offers and machine-readable copy aligned with the public FAQ', () => {
    const entry = faqs.find((faq) => faq.id === 'returns-damaged');
    expect(entry?.answer).toContain('return or exchange new, unused items by mail within 30 days of delivery');
    expect(entry?.answer).toContain('prepaid, printable return label');
    expect(entry?.answer).toContain('no restocking fee');
    expect(entry?.answer).toContain('send a photo and we’ll replace it or refund you');

    const policy = organizationSchema().hasMerchantReturnPolicy;
    expect(policy).toMatchObject({
      applicableCountry: 'US',
      merchantReturnLink: 'https://fattamano.com/faq#returns-damaged',
      merchantReturnDays: 30,
      itemCondition: 'https://schema.org/NewCondition',
      returnMethod: 'https://schema.org/ReturnByMail',
      returnLabelSource: 'https://schema.org/ReturnLabelDownloadAndPrint',
      returnFees: 'https://schema.org/FreeReturn',
      restockingFee: { currency: 'USD', value: 0 },
      description: entry?.answer,
    });
    expect(productSchema(sampleProducts[0], settings).offers?.hasMerchantReturnPolicy).toEqual(policy);
    expect(buildLlmsTxt([], settings)).toContain(`[Returns & exchanges](${policy.merchantReturnLink}): ${policy.description}`);
  });

  it('builds a valid Google Merchant XML feed for active products with accurate shipping & escaping', () => {
    const active = filterActiveProducts(sampleProducts);
    const xml = buildMerchantFeedXml(active, settings);
    expect(xml).toContain('xmlns:g="http://base.google.com/ns/1.0"');
    expect(xml).toContain('<g:title>Golden Retriever Coat Hook</g:title>');
    expect(xml).toContain('<g:product_type>Wall-Mounted Dog Coat &amp; Leash Hook</g:product_type>');
    expect(xml).not.toContain('<g:google_product_category>');
    expect(xml).toContain('<g:price>20.00 USD</g:price>');
    expect(xml).toContain('<g:service>Free Standard U.S. Shipping</g:service>');
    expect(xml).toContain('<g:price>0.00 USD</g:price>');
    expect(xml).toContain('<g:service>Standard U.S. Shipping</g:service>');
    expect(xml).toContain('<g:price>3.00 USD</g:price>');
    expect(xml).not.toContain('Dead People Wanted');
    expect(xml).not.toMatch(/Real Fake Ads|Local Copy Department/i);
  });

  it('generates llms.txt and llms-full.txt with live products, build logs, FAQs, and zero Real Fake Ads', () => {
    const active = filterActiveProducts(sampleProducts);
    const shortTxt = buildLlmsTxt(active, settings);
    const fullTxt = buildLlmsFullTxt(active, settings);

    for (const doc of [shortTxt, fullTxt]) {
      expect(doc).toContain('Golden Retriever Coat Hook');
      expect(doc).toContain('The Cloud, Locally Hosted');
      expect(doc).toContain('https://fattamano.com/things/golden-retriever-coat-hook');
      expect(doc).toContain('https://fattamano.com/notes/how-mano-built-the-golden-retriever-coat-hook');
      expect(doc).toContain('https://fattamano.com/faq');
      expect(doc).toContain('https://fattamano.com/merchant-feed.xml');
      expect(doc).not.toMatch(/Real Fake Ads|Dead People Wanted|SameDeck|BurialCoin|AlwaysWatch/i);
    }
    expect(fullTxt).toContain('## Detailed product specifications');
    expect(fullTxt).toContain('## Frequently Asked Questions');
    expect(fullTxt).toContain('## M.A.N.O. Build Log (full text)');
  });

  it('builds Organization, CollectionPage ItemList, and FAQPage schemas cleanly', () => {
    const org = organizationSchema();
    expect(org.email).toBe('mailto:hello@fattamano.com');
    expect(org.address.addressRegion).toBe('NH');

    const col = collectionPageSchema({
      name: 'Catalog',
      description: 'Test',
      path: '/things',
      items: [{ name: 'Golden Retriever Coat Hook', path: '/things/golden-retriever-coat-hook' }],
    });
    expect((col as any).mainEntity['@type']).toBe('ItemList');
    expect((col as any).mainEntity.numberOfItems).toBe(1);

    const faqLd = faqPageSchema(faqs);
    expect(faqLd['@type']).toBe('FAQPage');
    expect(faqLd.mainEntity.length).toBeGreaterThanOrEqual(8);
  });
});
