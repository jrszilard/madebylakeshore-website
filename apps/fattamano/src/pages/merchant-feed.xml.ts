export const prerender = true;

import type { APIRoute } from 'astro';
import { sanityClient, queries } from '../lib/sanity';
import { ALL_PRODUCTS_DETAILED_QUERY, filterActiveProducts } from '../lib/catalog';
import { buildMerchantFeedXml } from '../lib/seo';
import type { FattamanoProduct, FattamanoSettings } from '../lib/types';

export const GET: APIRoute = async () => {
  const [rawProducts, settings] = await Promise.all([
    sanityClient.fetch<FattamanoProduct[]>(ALL_PRODUCTS_DETAILED_QUERY).catch(() => [] as FattamanoProduct[]),
    sanityClient.fetch<FattamanoSettings | null>(queries.fattamanoSettings).catch(() => null),
  ]);
  const products = filterActiveProducts(rawProducts);
  return new Response(buildMerchantFeedXml(products, settings), {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
