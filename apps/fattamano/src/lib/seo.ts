import { urlFor } from './sanity';
import { formatPrice } from './format';
import { getProductSpec, productMetaDescription } from './catalog';
import type { FattamanoProduct, FattamanoSettings, SanityImageLike } from './types';
import { returnPolicyFaq, type FaqEntry } from './faq';

export const SITE_URL = 'https://fattamano.com';
export const SITE_NAME = 'fattamano';
export const CONTACT_EMAIL = 'hello@fattamano.com';
export const DEFAULT_DESCRIPTION =
  'Human taste, machine-made. A New Hampshire workshop for funny 3D-printed gifts, desk organizers, and small-batch satirical stickers built with Signor M.A.N.O.';

/**
 * Canonical slashless absolute URL (root stays "https://fattamano.com/").
 * Keeps <link rel="canonical">, sitemap, JSON-LD, llms.txt, and merchant feeds
 * pointing at the exact same URL format.
 */
export function absoluteUrl(path = '/') {
  const clean = path.startsWith('/') ? path : `/${path}`;
  const normalized = clean === '/' ? '/' : clean.replace(/\/+$/, '');
  return new URL(normalized, SITE_URL).toString();
}

export function productImageUrl(image?: SanityImageLike | null, width = 1200) {
  if (!image) return null;
  return urlFor(image)?.width(width).url() ?? null;
}

export function productImageUrls(product: Pick<FattamanoProduct, 'images'>, width = 1200): string[] {
  const imgs = product.images ?? [];
  return imgs
    .map((img) => productImageUrl(img, width))
    .filter((url): url is string => Boolean(url));
}

export function merchantReturnPolicySchema() {
  return {
    '@type': 'MerchantReturnPolicy',
    '@id': `${SITE_URL}/#return-policy`,
    applicableCountry: 'US',
    returnPolicyCategory: 'https://schema.org/MerchantReturnFiniteReturnWindow',
    merchantReturnDays: 30,
    merchantReturnLink: absoluteUrl(`/faq#${returnPolicyFaq.id}`),
    itemCondition: 'https://schema.org/NewCondition',
    returnMethod: 'https://schema.org/ReturnByMail',
    returnLabelSource: 'https://schema.org/ReturnLabelDownloadAndPrint',
    returnFees: 'https://schema.org/FreeReturn',
    restockingFee: { '@type': 'MonetaryAmount', currency: 'USD', value: 0 },
    description: returnPolicyFaq.answer,
  };
}

export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'OnlineStore'],
    '@id': `${SITE_URL}/#organization`,
    name: SITE_NAME,
    alternateName: ['fatto a mano', 'fattamano workshop'],
    url: absoluteUrl('/'),
    logo: absoluteUrl('/og-default.png'),
    email: `mailto:${CONTACT_EMAIL}`,
    description: DEFAULT_DESCRIPTION,
    areaServed: {
      '@type': 'Country',
      name: 'United States',
    },
    address: {
      '@type': 'PostalAddress',
      addressRegion: 'NH',
      addressCountry: 'US',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer support',
      email: CONTACT_EMAIL,
      areaServed: 'US',
      availableLanguage: ['English'],
    },
    hasMerchantReturnPolicy: merchantReturnPolicySchema(),
    brand: {
      '@type': 'Brand',
      name: SITE_NAME,
    },
  };
}

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    name: SITE_NAME,
    url: absoluteUrl('/'),
    description: DEFAULT_DESCRIPTION,
    publisher: { '@id': `${SITE_URL}/#organization` },
  };
}

export function aboutPageSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: 'About fattamano',
    description:
      'How fattamano turns questionable human ideas into small-batch 3D-printed objects and stickers with Signor M.A.N.O. in New Hampshire.',
    url: absoluteUrl('/about'),
    isPartOf: { '@id': `${SITE_URL}/#website` },
    mainEntity: { '@id': `${SITE_URL}/#organization` },
  };
}

export function breadcrumbSchema(items: Array<{ name: string; path: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function collectionPageSchema({
  name,
  description,
  path,
  items,
}: {
  name: string;
  description: string;
  path: string;
  items?: Array<{ name: string; path: string; image?: string | null; price?: string }>;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name,
    description,
    url: absoluteUrl(path),
    isPartOf: { '@id': `${SITE_URL}/#website` },
    publisher: { '@id': `${SITE_URL}/#organization` },
    ...(items && items.length > 0
      ? {
          mainEntity: {
            '@type': 'ItemList',
            numberOfItems: items.length,
            itemListElement: items.map((item, index) => ({
              '@type': 'ListItem',
              position: index + 1,
              name: item.name,
              url: absoluteUrl(item.path),
              ...(item.image ? { image: item.image } : {}),
            })),
          },
        }
      : {}),
  };
}

export function faqPageSchema(entries: Array<Pick<FaqEntry, 'question' | 'answer'>>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: entries.map((entry) => ({
      '@type': 'Question',
      name: entry.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: entry.answer,
      },
    })),
  };
}

export function articleSchema({
  title,
  description,
  path,
  datePublished,
  dateModified = datePublished,
  tags,
  aboutPath,
}: {
  title: string;
  description: string;
  path: string;
  datePublished: string;
  dateModified?: string;
  tags?: string[];
  aboutPath?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: title,
    description,
    url: absoluteUrl(path),
    datePublished,
    dateModified,
    author: {
      '@type': 'Organization',
      name: 'Signor M.A.N.O. & fattamano',
      url: absoluteUrl('/about'),
    },
    publisher: { '@id': `${SITE_URL}/#organization` },
    mainEntityOfPage: absoluteUrl(path),
    ...(tags?.length ? { keywords: tags.join(', ') } : {}),
    ...(aboutPath ? { about: { '@type': 'Product', url: absoluteUrl(aboutPath) } } : {}),
  };
}

export interface UsShippingConfig {
  rateCents: number;
  freeThresholdCents: number;
}

export function resolveUsShipping(settings?: FattamanoSettings | null): UsShippingConfig {
  const usZone = settings?.shippingZones?.find((z) =>
    z.countryCodes?.some((c) => c.trim().toUpperCase() === 'US'),
  );
  return {
    rateCents: typeof usZone?.rateCents === 'number' ? usZone.rateCents : 300,
    freeThresholdCents:
      typeof usZone?.freeShippingThresholdCents === 'number' ? usZone.freeShippingThresholdCents : 1200,
  };
}

export function productShippingCostCents(
  priceCents: number | undefined,
  shipping: UsShippingConfig,
): number {
  if (typeof priceCents === 'number' && shipping.freeThresholdCents > 0 && priceCents >= shipping.freeThresholdCents) {
    return 0;
  }
  return shipping.rateCents;
}

export function productSchema(product: FattamanoProduct, settings?: FattamanoSettings | null) {
  const price = typeof product.priceCents === 'number' ? (product.priceCents / 100).toFixed(2) : undefined;
  const images = productImageUrls(product);
  const path = `/things/${product.slug.current}`;
  const spec = getProductSpec(product.slug.current, product.category);
  const shipping = resolveUsShipping(settings);
  const shipCents = productShippingCostCents(product.priceCents, shipping);
  const availability =
    product.status === 'available' && (product.stock ?? 0) > 0
      ? 'https://schema.org/InStock'
      : product.status === 'coming_soon' || product.status === 'concept'
        ? 'https://schema.org/PreOrder'
        : 'https://schema.org/OutOfStock';

  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.title,
    description: productMetaDescription(product),
    image: images.length > 0 ? images : undefined,
    url: absoluteUrl(path),
    brand: {
      '@type': 'Brand',
      name: SITE_NAME,
    },
    category: spec.schemaCategory,
    material: spec.material,
    countryOfOrigin: {
      '@type': 'Country',
      name: 'US',
    },
    ...(spec.dimensions
      ? {
          width: { '@type': 'QuantitativeValue', value: spec.dimensions.widthMm, unitCode: 'MMT' },
          height: { '@type': 'QuantitativeValue', value: spec.dimensions.heightMm, unitCode: 'MMT' },
          depth: { '@type': 'QuantitativeValue', value: spec.dimensions.depthMm, unitCode: 'MMT' },
        }
      : {}),
    sku: product._id,
    offers: price
      ? {
          '@type': 'Offer',
          url: absoluteUrl(path),
          priceCurrency: 'USD',
          price,
          availability,
          itemCondition: 'https://schema.org/NewCondition',
          seller: { '@id': `${SITE_URL}/#organization` },
          hasMerchantReturnPolicy: merchantReturnPolicySchema(),
          shippingDetails: {
            '@type': 'OfferShippingDetails',
            shippingRate: {
              '@type': 'MonetaryAmount',
              value: (shipCents / 100).toFixed(2),
              currency: 'USD',
            },
            shippingDestination: {
              '@type': 'DefinedRegion',
              addressCountry: 'US',
            },
            deliveryTime: {
              '@type': 'ShippingDeliveryTime',
              handlingTime: {
                '@type': 'QuantitativeValue',
                minValue: spec.handlingDays[0],
                maxValue: spec.handlingDays[1],
                unitCode: 'DAY',
              },
              transitTime: {
                '@type': 'QuantitativeValue',
                minValue: 3,
                maxValue: 5,
                unitCode: 'DAY',
              },
            },
          },
        }
      : undefined,
    additionalProperty: [
      {
        '@type': 'PropertyValue',
        name: 'Display price',
        value: formatPrice(product.priceCents, product.priceDisplayOverride) || 'Contact for price',
      },
      {
        '@type': 'PropertyValue',
        name: 'Workshop origin',
        value: 'Designed and small-batch made in New Hampshire, USA',
      },
      {
        '@type': 'PropertyValue',
        name: 'In the box',
        value: spec.inTheBox,
      },
    ],
  };
}

export function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

/**
 * Google Merchant Center RSS 2.0 XML product feed for Free Listings and AI
 * shopping surfaces. Only includes purchasable/available active products with a price.
 */
export function buildMerchantFeedXml(
  products: FattamanoProduct[],
  settings?: FattamanoSettings | null,
): string {
  const shipping = resolveUsShipping(settings);
  const itemsXml = products
    .filter((p) => typeof p.priceCents === 'number' && p.priceCents > 0)
    .map((p) => {
      const link = absoluteUrl(`/things/${p.slug.current}`);
      const images = productImageUrls(p, 1400);
      const spec = getProductSpec(p.slug.current, p.category);
      const shipCents = productShippingCostCents(p.priceCents, shipping);
      const availability =
        p.status === 'available' && (p.stock ?? 0) > 0
          ? 'in_stock'
          : p.status === 'coming_soon'
            ? 'preorder'
            : 'out_of_stock';
      const priceStr = `${((p.priceCents ?? 0) / 100).toFixed(2)} USD`;
      const shipStr = `${(shipCents / 100).toFixed(2)} USD`;
      const desc = productMetaDescription(p);

      const additionalImages = images
        .slice(1, 10)
        .map((url) => `      <g:additional_image_link>${escapeXml(url)}</g:additional_image_link>`)
        .join('\n');

      return [
        '    <item>',
        `      <g:id>${escapeXml(p._id)}</g:id>`,
        `      <g:title>${escapeXml(p.title)}</g:title>`,
        `      <g:description>${escapeXml(desc)}</g:description>`,
        `      <g:link>${escapeXml(link)}</g:link>`,
        images[0] ? `      <g:image_link>${escapeXml(images[0])}</g:image_link>` : '',
        additionalImages,
        `      <g:availability>${availability}</g:availability>`,
        `      <g:price>${priceStr}</g:price>`,
        `      <g:brand>${escapeXml(SITE_NAME)}</g:brand>`,
        '      <g:condition>new</g:condition>',
        '      <g:identifier_exists>false</g:identifier_exists>',
        // Keep the shop's descriptive type; let Google assign its own taxonomy category.
        `      <g:product_type>${escapeXml(spec.schemaCategory)}</g:product_type>`,
        `      <g:material>${escapeXml(spec.material)}</g:material>`,
        `      <g:min_handling_time>${spec.handlingDays[0]}</g:min_handling_time>`,
        `      <g:max_handling_time>${spec.handlingDays[1]}</g:max_handling_time>`,
        '      <g:shipping>',
        '        <g:country>US</g:country>',
        `        <g:service>${shipCents === 0 ? 'Free Standard U.S. Shipping' : 'Standard U.S. Shipping'}</g:service>`,
        `        <g:price>${shipStr}</g:price>`,
        '      </g:shipping>',
        '    </item>',
      ]
        .filter(Boolean)
        .join('\n');
    })
    .join('\n');

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">',
    '  <channel>',
    `    <title>${escapeXml(SITE_NAME)} — Catalog Feed</title>`,
    `    <link>${SITE_URL}/things</link>`,
    `    <description>${escapeXml(DEFAULT_DESCRIPTION)}</description>`,
    itemsXml,
    '  </channel>',
    '</rss>',
    '',
  ].join('\n');
}
