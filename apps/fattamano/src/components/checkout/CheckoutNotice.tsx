export type CheckoutIssue = { kind: 'empty' | 'changed' | 'cart' | 'unavailable' | 'service' | 'stripe'; titles?: string[] };

const copy = {
  empty: ['Your cart is empty', 'Add an item from the shop. If you already did, check that this browser lets fattamano save your cart.'],
  changed: ['Your cart changed', 'Start checkout again to use your updated items and quantities.'],
  cart: ['Check your cart', 'Remove and re-add any items that don’t look right, then try checkout again.'],
  unavailable: ['Stock changed', 'One or more items are no longer available in that quantity. Reduce the quantity or remove the item, then check out again.'],
  service: ['Checkout couldn’t start', 'We couldn’t verify your order. Your cart hasn’t been cleared. Check your connection and try again.'],
  stripe: ['The payment form didn’t load', 'Check your connection. If your browser blocked Stripe on this page, allow it for this site and retry.'],
} as const;

const primary = 'inline-flex min-h-11 items-center border-2 border-ft-ink bg-ft-splash px-4 py-2 font-display text-ft-ink hover:bg-ft-ink hover:text-ft-paper focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ft-ink';
const link = 'text-ft-ink underline underline-offset-4 hover:decoration-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ft-ink';

export function CheckoutLoading() {
  return <div className="p-3 font-body sm:p-5">
    <p role="status" className="font-display text-xl">Opening secure checkout…</p>
    <p className="mt-2 text-sm text-ft-ink/75">If nothing changes, <a className={link} href="/checkout">reload checkout</a> or <a className={link} href="mailto:hello@fattamano.com">contact fattamano</a>.</p>
  </div>;
}

export default function CheckoutNotice({ kind, titles }: CheckoutIssue) {
  const [title, body] = copy[kind];
  const edit = kind === 'unavailable' || kind === 'cart';
  return <div className="p-3 sm:p-5">
    <div role={kind === 'empty' || kind === 'changed' ? 'status' : 'alert'}>
      <h2 className="font-display text-2xl text-ft-ink">{title}</h2>
      <p className="mt-2 font-body text-ft-ink/75">{body}</p>
      {!!titles?.length && <ul className="mt-2 list-inside list-disc font-body text-sm">{titles.map((name, i) => <li key={i}>{name}</li>)}</ul>}
    </div>
    <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 font-body text-sm">
      {kind === 'empty' ? <a className={primary} href="/things">Browse the shop →</a> : <>
        {edit && <button type="button" className={primary} onClick={() => window.dispatchEvent(new Event('ft-cart-open'))}>Review cart</button>}
        <a className={edit ? link : primary} href="/checkout">{kind === 'changed' ? 'Use updated cart →' : 'Retry checkout'}</a>
        {!edit && <a className={link} href="mailto:hello@fattamano.com">Contact fattamano</a>}
      </>}
    </div>
  </div>;
}
