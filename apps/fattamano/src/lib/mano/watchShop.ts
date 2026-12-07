import { filterCue, productCue, type ManoCue } from './repertoire';

export type Delivery = 'arrival' | 'action' | 'inspect' | 'ambient' | 'asked';
export type Speak = (cue: ManoCue, delivery: Delivery) => void;

// Listen only for shop affordances. Never inspect text, form values, key
// contents, or cart items. Pointer positions are used by the sprite alone.
export function watchShop(page: ManoCue, speak: Speak, inspectionDelay: () => number) {
  const controller = new AbortController();
  const opts = { signal: controller.signal, passive: true };
  let dwell = 0, idleTimer = 0;
  let card: HTMLAnchorElement | null = null;
  let reachedEnd = false;
  let lastActivity = performance.now();
  const active = () => { lastActivity = performance.now(); };

  document.addEventListener('click', e => {
    const button = e.target instanceof Element ? e.target.closest('button') : null;
    if (!button) return;
    const cue = button.hasAttribute('data-gallery-thumb') ? 'gallery' : filterCue(button.dataset.filter);
    if (cue) speak(cue, 'action');
  }, opts);

  function inspect(target: EventTarget | null) {
    const next = target instanceof Element ? target.closest<HTMLAnchorElement>('a[data-product-card]') : null;
    if (card === next) return;
    clearTimeout(dwell);
    card = next;
    if (next) dwell = window.setTimeout(() => {
      const slug = next.pathname.split('/').filter(Boolean).pop() ?? '';
      speak(productCue(slug, next.dataset.category), 'inspect');
    }, Math.max(700, Math.ceil(inspectionDelay())));
  }
  // A keyboard focus change can scroll a different card underneath a still
  // mouse. Only actual pointer movement should overrule the keyboard shopper.
  let pointerTarget: EventTarget | null = null;
  document.addEventListener('pointermove', e => {
    active();
    if (e.pointerType === 'mouse' && e.target !== pointerTarget) {
      pointerTarget = e.target;
      inspect(e.target);
    }
  }, opts);
  document.addEventListener('pointerout', e => {
    if (pointerTarget && !(e.relatedTarget instanceof Node && card?.contains(e.relatedTarget))) {
      pointerTarget = null; inspect(null);
    }
  }, opts);
  document.addEventListener('focusin', e => { pointerTarget = null; inspect(e.target); }, opts);
  document.addEventListener('focusout', e => inspect(e.relatedTarget), opts);

  window.addEventListener('scroll', () => {
    active();
    if (!reachedEnd && window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 48) {
      reachedEnd = true;
      speak(page === 'reading' ? 'readEnd' : 'footer', 'inspect');
    }
  }, opts);

  // One coffee break per visit, not an interval of escalating pleas. Movement
  // only updates a timestamp; it does not start a timer or trigger a render.
  document.addEventListener('pointerdown', active, opts);
  document.addEventListener('keydown', active, opts);
  const idleMs = 45_000;
  let hadBreak = false;
  function checkIdle() {
    if (document.hidden) return;
    const remaining = lastActivity + idleMs - performance.now();
    if (remaining > 0) idleTimer = window.setTimeout(checkIdle, Math.ceil(remaining));
    else { hadBreak = true; speak('idle', 'ambient'); }
  }
  function startBreakTimer() {
    clearTimeout(idleTimer);
    if (document.hidden || hadBreak) return;
    active();
    idleTimer = window.setTimeout(checkIdle, idleMs);
  }
  // A hidden tab isn't a shopper standing still.
  document.addEventListener('visibilitychange', () => {
    inspect(null);
    startBreakTimer();
  }, opts);
  startBreakTimer();
  return () => { controller.abort(); clearTimeout(dwell); clearTimeout(idleTimer); };
}
