import { useEffect, useRef, useState } from 'react';
import { useCart } from '../../lib/cart/useCart';
import { saveCart } from '../../lib/cart/cartStore';
import { cartThumb } from '../../lib/cart/cartImage';
import { reportCartVisibility } from '../../lib/cart/visibility';
import ManoSvg from '../ManoSvg';

function money(cents: number) {
  return `$${(cents / 100).toFixed(2)}`;
}

export default function CartDrawer({
  freeShippingThresholdCents,
}: {
  freeShippingThresholdCents?: number | null;
}) {
  const { items, subtotalCents, dispatch } = useCart();
  const [open, setOpen] = useState(false);
  const [storageError, setStorageError] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  const empty = useRef(true);
  empty.current = items.length === 0;

  useEffect(() => {
    const onOpen = () => setOpen(true);
    window.addEventListener('ft-cart-open', onOpen);
    return () => window.removeEventListener('ft-cart-open', onOpen);
  }, []);

  useEffect(() => {
    if (!open) return;
    reportCartVisibility({ open: true });
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        return;
      }
      if (event.key !== 'Tab' || !panelRef.current) return;
      const focusable = [...panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])',
      )];
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!first || !last) return;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
      reportCartVisibility({ open: false, empty: empty.current });
    };
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-labelledby="ft-cart-title">
      <button type="button" className="absolute inset-0 cursor-default bg-ft-ink/40" onClick={() => setOpen(false)} aria-label="Dismiss cart" />
      <aside ref={panelRef} className="relative bg-ft-paper w-full max-w-md h-full p-6 overflow-y-auto border-l-2 border-ft-ink shadow-[-8px_0_0_#1A1A1A]">
        <div className="flex justify-between items-start mb-6">
          <div>
            <p className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-ft-smudge">acquisition staging area</p>
            <h2 id="ft-cart-title" className="font-display text-2xl mt-1">your cart</h2>
          </div>
          <button ref={closeButtonRef} onClick={() => setOpen(false)} aria-label="Close cart" className="border-2 border-ft-ink px-3 py-1 text-ft-smudge hover:bg-ft-splash hover:text-ft-ink text-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ft-shout">×</button>
        </div>

        {items.length === 0 ? (
          <div className="border-2 border-dashed border-ft-smudge bg-white p-5 text-center">
            <ManoSvg mood="exasperated" className="mx-auto mb-2 h-28 w-28" />
            <p className="font-display text-xl text-ft-ink">niente in here yet.</p>
            <p className="mt-2 font-body text-sm leading-relaxed text-ft-smudge">
              Signor M.A.N.O. built this entire cart drawer for nothing, which honestly tracks.
            </p>
            <a
              href="/things"
              onClick={() => setOpen(false)}
              className="mt-4 inline-flex border-2 border-ft-ink bg-ft-splash px-4 py-2 font-display shadow-[4px_4px_0_#1A1A1A] hover:text-ft-shout focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ft-shout"
            >
              browse the catalog →
            </a>
          </div>
        ) : (
          <>
            <ul className="space-y-4">
              {items.map((i) => {
                const thumb = cartThumb(i.image);
                return (
                  <li key={i.productId} className="flex items-center gap-3 border-2 border-ft-ink bg-white p-3 shadow-[3px_3px_0_#1A1A1A]">
                    {thumb ? (
                      <img src={thumb} alt="" width={56} height={56} className="h-14 w-14 shrink-0 border border-ft-ink object-cover" loading="lazy" />
                    ) : (
                      <div aria-hidden="true" className="grid h-14 w-14 shrink-0 place-items-center border border-ft-ink bg-ft-paper font-mono text-lg text-ft-smudge">▧</div>
                    )}
                    <div className="min-w-0 flex-1">
                      <a href={`/things/${i.slug}`} className="font-display text-base text-ft-ink leading-snug hover:text-ft-shout">
                        {i.title}
                      </a>
                      <p className="font-mono text-xs text-ft-smudge mt-0.5">{money(i.priceCents)} each</p>
                    </div>
                    <div className="flex shrink-0 flex-col items-end gap-1.5">
                      <div className="inline-flex items-center border-2 border-ft-ink bg-ft-paper">
                        <button
                          type="button"
                          onClick={() => dispatch({ type: 'setQty', productId: i.productId, qty: Math.max(0, i.qty - 1) })}
                          aria-label={`Decrease quantity for ${i.title}`}
                          className="px-2 py-0.5 font-mono text-sm font-bold hover:bg-ft-splash focus-visible:outline focus-visible:outline-2 focus-visible:outline-ft-shout"
                        >
                          −
                        </button>
                        <span className="min-w-[1.75rem] border-x border-ft-ink px-1.5 text-center font-mono text-xs font-bold tabular-nums" aria-live="polite">
                          {i.qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => dispatch({ type: 'setQty', productId: i.productId, qty: Math.min(50, i.qty + 1) })}
                          aria-label={`Increase quantity for ${i.title}`}
                          className="px-2 py-0.5 font-mono text-sm font-bold hover:bg-ft-splash focus-visible:outline focus-visible:outline-2 focus-visible:outline-ft-shout"
                        >
                          +
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => dispatch({ type: 'remove', productId: i.productId })}
                        aria-label={`Remove ${i.title}`}
                        className="font-mono text-[0.65rem] uppercase tracking-[0.12em] text-ft-smudge underline underline-offset-2 hover:text-ft-shout"
                      >
                        remove
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
            <div className="mt-8 border-t-2 border-ft-ink pt-4">
              {typeof freeShippingThresholdCents === 'number' && freeShippingThresholdCents > 0 && (
                <div className="mb-4 border-2 border-ft-ink bg-white p-3">
                  <div className="flex items-center justify-between gap-2 font-mono text-[0.68rem] uppercase tracking-[0.12em]">
                    {subtotalCents >= freeShippingThresholdCents ? (
                      <span className="font-bold text-ft-olive">free U.S. shipping unlocked ✓</span>
                    ) : (
                      <span className="text-ft-ink">
                        add <strong>{money(freeShippingThresholdCents - subtotalCents)}</strong> for free U.S. shipping
                      </span>
                    )}
                    <span className="tabular-nums text-ft-smudge">
                      {Math.min(100, Math.round((subtotalCents / freeShippingThresholdCents) * 100))}%
                    </span>
                  </div>
                  <div className="mt-2 h-2 w-full border border-ft-ink bg-ft-paper overflow-hidden">
                    <div
                      className={`h-full transition-all duration-300 ${
                        subtotalCents >= freeShippingThresholdCents ? 'bg-ft-olive' : 'bg-ft-shout'
                      }`}
                      style={{ width: `${Math.min(100, Math.round((subtotalCents / freeShippingThresholdCents) * 100))}%` }}
                    />
                  </div>
                </div>
              )}

              <p className="flex justify-between font-display text-xl">
                <span>subtotal</span><span className="tabular-nums">{money(subtotalCents)}</span>
              </p>
              <p className="font-body text-xs text-ft-smudge mt-1">
                {typeof freeShippingThresholdCents === 'number' && freeShippingThresholdCents > 0 && subtotalCents >= freeShippingThresholdCents
                  ? 'U.S. shipping is on us; international calculated at checkout.'
                  : 'Shipping calculated at checkout.'}
              </p>
              <div className="mt-4 border border-dashed border-ft-smudge bg-white p-3 font-body text-xs leading-relaxed text-ft-smudge">
                Secure Stripe checkout. AI helped build the store, but a real human in New Hampshire packs your box.
              </div>
              {storageError && <p role="alert" className="mt-4 font-body text-sm text-ft-ink">This browser couldn’t save your cart. Allow site storage for fattamano, then try checkout again.</p>}
              <a href="/checkout" onClick={(event) => {
                if (!saveCart()) { event.preventDefault(); setStorageError(true); }
              }} className="mt-4 block border-2 border-ft-ink bg-ft-shout text-center text-ft-paper font-display px-6 py-3 text-lg shadow-[4px_4px_0_#1A1A1A] hover:bg-ft-ink transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ft-shout">
                proceed to checkout →
              </a>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
