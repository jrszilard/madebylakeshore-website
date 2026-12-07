// @vitest-environment jsdom
import { act, createElement } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { loadStripe } from '@stripe/stripe-js/pure';
import CheckoutEmbed from '../../src/components/checkout/CheckoutEmbed';
import CartDrawer from '../../src/components/cart/CartDrawer';
import { dispatch } from '../../src/lib/cart/cartStore';

vi.mock('@stripe/stripe-js/pure', () => ({ loadStripe: vi.fn() }));
vi.mock('../../src/lib/analytics/client', () => ({ trackFunnelEvent: vi.fn() }));

const sticker = { productId: 'flag', slug: 'flag', title: 'Flag sticker', priceCents: 400, qty: 1 };
const request = vi.fn<typeof fetch>();
let root: Root;
let host: HTMLDivElement;

// Exercise the installed CheckoutFormProvider and CheckoutForm, not a pretend React provider.
// Only the Stripe network, iframe and /api/checkout are replaced.
function stubStripe(actionsFail = false) {
  const listeners = new Map<string, () => void>();
  const sdk = {
    on: vi.fn(),
    loadActions: async () => actionsFail ? { type: 'error', error: {} } : {
      type: 'success', actions: { getSession: () => ({ id: 'mock-session' }) },
    },
    createForm: () => ({
      mount: vi.fn(), destroy: vi.fn(),
      on: (event: string, cb: () => void) => listeners.set(event, cb),
      off: (event: string) => listeners.delete(event),
    }),
  };
  const stripe = { elements: vi.fn(), createToken: vi.fn(), createPaymentMethod: vi.fn(), confirmCardPayment: vi.fn(), initCheckoutFormSdk: () => sdk };
  const instance = stripe as unknown as NonNullable<Awaited<ReturnType<typeof loadStripe>>>;
  vi.mocked(loadStripe).mockResolvedValue(instance);
  return { instance, listeners };
}

async function enter() {
  await act(async () => root.render(createElement(CheckoutEmbed, { publishableKey: 'pk_test_offline' })));
}

beforeEach(() => {
  vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true);
  host = document.createElement('div'); document.body.append(host); root = createRoot(host);
  dispatch({ type: 'replace', state: { items: [sticker] } });
  vi.mocked(loadStripe).mockReset();
  request.mockReset().mockResolvedValue(Response.json({ clientSecret: 'fake-secret' }));
  vi.stubGlobal('fetch', request);
});
afterEach(async () => {
  await act(async () => root.unmount()); host.remove();
  vi.useRealTimers(); vi.restoreAllMocks(); vi.unstubAllGlobals();
});

describe('checkout start and recovery', () => {
  it('does not request Stripe or create an order for an empty cart', async () => {
    dispatch({ type: 'clear' }); await enter();
    expect(host.textContent).toContain('Your cart is empty');
    expect(host.querySelector('a[href="/things"]')).not.toBeNull();
    expect(loadStripe).not.toHaveBeenCalled(); expect(request).not.toHaveBeenCalled();
  });

  it('shows the live stock conflict and opens the editable cart without deleting anything', async () => {
    stubStripe(); request.mockResolvedValue(Response.json({ unavailable: [{ productId: 'flag', reason: 'out_of_stock' }] }, { status: 409 }));
    await enter(); expect(host.querySelector('[role="alert"]')?.textContent).toContain('Flag sticker');
    const opened = vi.fn(); window.addEventListener('ft-cart-open', opened, { once: true });
    host.querySelector('button')!.click(); expect(opened).toHaveBeenCalledOnce();
  });

  it.each([Response.json({}, { status: 400 }), new Response('', { status: 503 }), Response.json({ clientSecret: null })])('recovers from a rejected cart, server error or missing secret', async (response) => {
    stubStripe(); request.mockResolvedValue(response); await enter();
    expect(host.querySelector('[role="alert"]')).not.toBeNull();
    expect(host.querySelector('a[href="/checkout"]')).not.toBeNull();
  });

  it('keeps the cart open if it cannot persist across navigation', async () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new Error('Storage full'); });
    await act(async () => root.render(createElement(CartDrawer, {})));
    await act(async () => { window.dispatchEvent(new Event('ft-cart-open')); });
    const proceed = host.querySelector<HTMLAnchorElement>('[role="dialog"] a[href="/checkout"]')!;
    const click = new MouseEvent('click', { bubbles: true, cancelable: true });
    await act(async () => { proceed.dispatchEvent(click); });
    expect(click.defaultPrevented).toBe(true);
    expect(host.querySelector('[role="alert"]')?.textContent).toContain('couldn’t save your cart');
    expect(host.textContent).toContain('Flag sticker'); expect(request).not.toHaveBeenCalled();
  });

  it('handles a blocked Stripe script before creating a session', async () => {
    vi.mocked(loadStripe).mockRejectedValue(new Error('blocked by client')); await enter();
    expect(host.querySelector('[role="alert"]')?.textContent).toContain('Stripe');
    expect(request).not.toHaveBeenCalled();
  });

  it('bounds a stalled script and ignores its late result', async () => {
    vi.useFakeTimers(); const { instance: stripe } = stubStripe();
    let resume!: () => void;
    vi.mocked(loadStripe).mockImplementation(() => new Promise(resolve => { resume = () => resolve(stripe); }));
    await enter(); expect(host.querySelector('[role="status"]')).not.toBeNull();
    await act(async () => vi.advanceTimersByTime(30_000));
    await act(async () => resume());
    expect(host.querySelector('[role="alert"]')).not.toBeNull(); expect(request).not.toHaveBeenCalled();
  });

  it.each([JSON.stringify(null), JSON.stringify({ items: [null] }), '{'])('can recover from malformed cart storage (%s)', async raw => {
    localStorage.setItem('ft_cart_v1', raw);
    window.dispatchEvent(new StorageEvent('storage', { key: 'ft_cart_v1' }));
    await enter(); expect(host.textContent).toContain('Your cart is empty');
    expect(request).not.toHaveBeenCalled();
  });

  it('aborts an unresponsive session request and ignores its late secret', async () => {
    vi.useFakeTimers(); stubStripe(); let finish!: (r: Response) => void;
    request.mockImplementation(() => new Promise(resolve => { finish = resolve; })); await enter();
    await act(async () => vi.advanceTimersByTime(30_000));
    expect(request.mock.calls[0][1]?.signal?.aborted).toBe(true);
    await act(async () => finish(Response.json({ clientSecret: 'late-secret' })));
    expect(host.querySelector('[role="alert"]')?.textContent).toContain('Checkout couldn’t start');
  });

  it('recovers if the Stripe frame never reports ready', async () => {
    vi.useFakeTimers(); stubStripe(); await enter();
    await act(async () => vi.advanceTimersByTime(30_000));
    expect(host.querySelector('[role="alert"]')?.textContent).toContain('The payment form didn’t load');
  });

  it('handles a provider error and a form load error', async () => {
    stubStripe(true); await enter(); expect(host.querySelector('[role="alert"]')).not.toBeNull();
    await act(async () => root.unmount()); root = createRoot(host);
    const { listeners } = stubStripe(); request.mockResolvedValue(Response.json({ clientSecret: 'retry-secret' })); await enter();
    await act(async () => listeners.get('loaderror')!());
    expect(host.querySelector('[role="alert"]')).not.toBeNull();
  });

  it('keeps help visible until the actual form is ready; never times out a ready form', async () => {
    vi.useFakeTimers(); const { listeners } = stubStripe(); await enter();
    expect(request).toHaveBeenCalledTimes(1);
    expect(JSON.parse(String(request.mock.calls[0][1]?.body))).toEqual([{ productId: 'flag', qty: 1 }]);
    expect(host.querySelector('[role="status"]')).not.toBeNull();
    await act(async () => listeners.get('ready')!());
    await act(async () => vi.advanceTimersByTime(30_000));
    expect(host.querySelector('[role="status"], [role="alert"]')).toBeNull();
    await act(async () => dispatch({ type: 'setQty', productId: 'flag', qty: 2 }));
    expect(host.textContent).toContain('Your cart changed'); expect(request).toHaveBeenCalledTimes(1);
  });
});
