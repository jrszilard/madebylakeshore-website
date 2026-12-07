// A notification from the *mounted* drawer, not the request to open it.
// Consumers need no product IDs, totals, or access to the cart store.
export const cartVisibilityEvent = 'ft-cart-visibility';
export type CartVisibility = { open: true } | { open: false; empty: boolean };

export function reportCartVisibility(detail: CartVisibility) {
  window.dispatchEvent(new CustomEvent(cartVisibilityEvent, { detail }));
}
