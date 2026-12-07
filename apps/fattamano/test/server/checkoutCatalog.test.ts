import { describe, expect, it, vi } from 'vitest';
import { POST } from '../../src/pages/api/checkout';
import { sanityWriteFetch } from '../../src/lib/server/sanityWrite';
import { getStripe } from '../../src/lib/server/stripe';

vi.mock('../../src/lib/server/sanityWrite', () => ({ sanityWriteFetch: vi.fn(), sanityWriteClient: vi.fn() }));
vi.mock('../../src/lib/server/stripe', () => ({ getStripe: vi.fn() }));

describe('checkout for a saved cart', () => {
  it('returns a recoverable stock conflict for a retired slug even if it is still stocked in the CMS', async () => {
    vi.mocked(sanityWriteFetch).mockResolvedValueOnce([
      { _id: 'old', slug: { current: 'samedeck-partners-sticker' }, title: 'Retired sticker', priceCents: 400, status: 'available', stock: 10 },
      { _id: 'new', slug: { current: 'permanent-underclass' }, title: 'Current sticker', priceCents: 400, status: 'available', stock: 10 },
    ]);
    const request = new Request('https://fattamano.com/api/checkout', { method: 'POST', body: JSON.stringify([{ productId: 'old', qty: 1 }, { productId: 'new', qty: 1 }]) });
    const res = await POST({ request } as Parameters<typeof POST>[0]);
    expect(res.status).toBe(409);
    expect((await res.json()).unavailable).toEqual([{ productId: 'old', reason: 'missing' }]);
    expect(getStripe).not.toHaveBeenCalled();
  });
});
