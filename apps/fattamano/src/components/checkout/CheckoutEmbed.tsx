import { loadStripe } from '@stripe/stripe-js/pure';
import type { Stripe, StripeCheckoutFormChangeEvent, StripeCheckoutFormConfirmEvent } from '@stripe/stripe-js';
import { CheckoutFormProvider, CheckoutForm, useCheckoutForm } from '@stripe/react-stripe-js/checkout';
import { Component, useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { useCart } from '../../lib/cart/useCart';
import type { CartItem } from '../../lib/types';
import CheckoutNotice, { CheckoutLoading, type CheckoutIssue } from './CheckoutNotice';
import { trackFunnelEvent } from '../../lib/analytics/client';

interface Props {
  publishableKey: string;
}

const LOAD_TIMEOUT_MS = 20_000;

// Express wallets collect the shipping address inside their own sheet, which
// bypasses the runServerUpdate flow that applies our zone rate — a wallet order
// would ship at the $0 placeholder. `permissions: update_shipping_details` used
// to disable these automatically; Stripe has retired that parameter, so we turn
// them off explicitly to keep the same behaviour.
const CHECKOUT_FORM_OPTIONS = {
  expressCheckout: {
    paymentMethods: {
      applePay: 'never',
      googlePay: 'never',
      amazonPay: 'never',
      paypal: 'never',
      klarna: 'never',
      link: 'never',
    },
  },
} as const;

// A synchronous SDK/iframe mount error must not take out the island's recovery UI.
class FormBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? <CheckoutNotice kind="stripe" /> : this.props.children; }
}

// Resolves the zone rate for the entered address. The server is authoritative:
// it re-reads the zone table and writes shipping_options onto the session with
// our secret key. The customer never picks their own price.
async function applyShippingRate(sessionId: string, shippingAddress: unknown) {
  const res = await fetch('/api/calculate-shipping-options', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ checkoutSessionId: sessionId, shippingDetails: shippingAddress }),
  });
  const result = await res.json().catch(() => null);
  if (!res.ok || result?.type === 'error') {
    throw new Error(result?.message || "We can't ship there yet.");
  }
  return result;
}

function CheckoutPage() {
  const checkoutState = useCheckoutForm();
  const [formReady, setFormReady] = useState(false);
  const [loadFailed, setLoadFailed] = useState(false);
  const loading = !loadFailed && checkoutState.type !== 'error' && !(formReady && checkoutState.type === 'success');
  useEffect(() => {
    if (!loading) return;
    const timer = window.setTimeout(() => setLoadFailed(true), LOAD_TIMEOUT_MS);
    return () => window.clearTimeout(timer);
  }, [loading]);

  // The change event fires on every keystroke; this latch keeps us to one
  // server round-trip per completed address, and re-arms if the customer edits it.
  const rateRequested = useRef(false);

  const handleChange = useCallback(
    async (event: StripeCheckoutFormChangeEvent) => {
      const { value, status } = event;
      if (checkoutState.type !== 'success') return;

      // The provider has already resolved the SDK actions, so runServerUpdate and
      // the session id sit directly on `checkout`.
      const { checkout } = checkoutState;

      if (status.shippingAddress?.complete && !rateRequested.current) {
        rateRequested.current = true;
        try {
          // runServerUpdate refreshes the session state afterwards so the
          // displayed total matches what our server just set. It times out at 20s.
          await checkout.runServerUpdate(() =>
            applyShippingRate(checkout.id, value.shippingAddress)
          );
        } catch {
          rateRequested.current = false;
        }
      } else if (!status.shippingAddress?.complete && rateRequested.current) {
        rateRequested.current = false;
      }
    },
    [checkoutState]
  );

  const handleConfirm = useCallback(
    async (event: StripeCheckoutFormConfirmEvent) => {
      if (checkoutState.type !== 'success') return;
      try {
        await checkoutState.checkout.confirm({ formConfirmEvent: event });
      } catch (err) {
        console.error('[checkout] confirm failed', err);
      }
    },
    [checkoutState]
  );

  if (checkoutState.type === 'error' || loadFailed) return <CheckoutNotice kind="stripe" />;
  return <>
    {loading && <CheckoutLoading />}
    <CheckoutForm
      options={CHECKOUT_FORM_OPTIONS}
      onReady={() => setFormReady(true)}
      onLoadError={() => setLoadFailed(true)}
      onChange={handleChange}
      onConfirm={handleConfirm}
    />
  </>;
}

function CheckoutAttempt({ publishableKey, items }: Props & { items: CartItem[] }) {
  const [session, setSession] = useState<{ stripe: Stripe; clientSecret: string } | null>(null);
  const [issue, setIssue] = useState<CheckoutIssue | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    let phase: 'stripe' | 'service' = 'stripe';
    const timer = window.setTimeout(() => { controller.abort(); setIssue({ kind: phase }); }, LOAD_TIMEOUT_MS);

    async function start() {
      // Own both failures *before* mounting Stripe's provider. A rejected script promise or
      // a session rejection during render otherwise leaves nothing for the buyer to interact with.
      const stripe = await loadStripe(publishableKey);
      if (signal.aborted) return;
      if (!stripe) { setIssue({ kind: 'stripe' }); return; }
      phase = 'service';
      const res = await fetch('/api/checkout', {
        method: 'POST', signal, headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(items.map(({ productId, qty }) => ({ productId, qty }))),
      });
      const data = await res.json().catch(() => null);
      if (signal.aborted) return;
      if (res.status === 409) {
        const ids = new Set(Array.isArray(data?.unavailable) ? data.unavailable.map((u: { productId?: string } | null) => u?.productId) : []);
        setIssue({ kind: 'unavailable', titles: items.filter(i => ids.has(i.productId)).map(i => i.title) });
      } else if (res.status === 400) {
        setIssue({ kind: 'cart' });
      } else if (!res.ok || typeof data?.clientSecret !== 'string' || !data.clientSecret.trim()) {
        setIssue({ kind: 'service' });
      } else {
        setSession({ stripe, clientSecret: data.clientSecret });
        trackFunnelEvent('checkout_started');
      }
    }
    void start().catch(() => { if (!signal.aborted) setIssue({ kind: phase }); })
      .finally(() => window.clearTimeout(timer));
    return () => { controller.abort(); window.clearTimeout(timer); };
  }, [items, publishableKey]);

  if (issue) return <CheckoutNotice {...issue} />;
  if (!session) return <CheckoutLoading />;
  return <FormBoundary>
    <CheckoutFormProvider stripe={session.stripe} options={{ clientSecret: session.clientSecret }}>
      <CheckoutPage />
    </CheckoutFormProvider>
  </FormBoundary>;
}

export default function CheckoutEmbed({ publishableKey }: Props) {
  const { items } = useCart();
  const [initialCart] = useState(items);
  if (!items.length) return <CheckoutNotice kind="empty" />;
  // Cart edits (even in another tab) invalidate this form. Re-price only when the buyer
  // proceeds again, not on every +/- click in the drawer.
  if (items !== initialCart) return <CheckoutNotice kind="changed" />;
  return <CheckoutAttempt items={items} publishableKey={publishableKey} />;
}
