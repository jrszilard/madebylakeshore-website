import { useCallback, useEffect, useRef, useState } from 'react';
import ManoSvg from './ManoSvg';
import { cartVisibilityEvent, type CartVisibility } from '../lib/cart/visibility';
import { makeLinePicker, remarks, type ManoCue } from '../lib/mano/repertoire';
import { followPointer } from '../lib/mano/roam';
import { watchShop, type Speak } from '../lib/mano/watchShop';
import '../styles/mano-companion.css';

const breakKey = 'ft_mano_on_break';
function onBreak() {
  try { return localStorage.getItem(breakKey) === '1'; } catch { return false; }
}

export default function ManoCompanion({ page }: { page: ManoCue }) {
  const [quiet, setQuiet] = useState(onBreak);
  const [inCart, setInCart] = useState(false);
  const [line, setLine] = useState<{ cue: ManoCue; text: string } | null>(null);
  const [announcement, setAnnouncement] = useState('');
  const [atDesk, setAtDesk] = useState(page === 'welcome');
  const wakeRequested = useRef(false);
  const [pick] = useState(() => makeLinePicker());
  const topic = useRef(page);
  const sprite = useRef<HTMLDivElement>(null);
  const more = useRef<HTMLButtonElement>(null);
  const hideTimer = useRef(0);
  const lastSpoke = useRef(-Infinity);
  const nextInspection = useRef(0);

  const speak = useCallback<Speak>((cue, delivery) => {
    const now = performance.now();
    if (document.hidden || (delivery === 'inspect' && now < nextInspection.current) ||
        (delivery === 'ambient' && now - lastSpoke.current < 12_000)) return;
    lastSpoke.current = now;
    nextInspection.current = delivery === 'arrival' ? now : now + 3_500;
    topic.current = cue;
    const text = pick(cue);
    setAtDesk(false);
    setLine({ cue, text });
    // Don't narrate shopping to a screen reader. Only announce a requested line.
    setAnnouncement(delivery === 'asked' ? text : '');
    clearTimeout(hideTimer.current);
    hideTimer.current = window.setTimeout(() => setLine(null), 9_000);
  }, [pick]);

  useEffect(() => {
    const controller = new AbortController();
    const opts = { signal: controller.signal };
    // The drawer and the companion hydrate independently.
    setInCart(Boolean(document.querySelector('[aria-labelledby="ft-cart-title"]')));
    window.addEventListener(cartVisibilityEvent, e => {
      const state = (e as CustomEvent<CartVisibility>).detail;
      if (!state.open) topic.current = state.empty ? 'emptyCart' : 'holdingCart';
      setInCart(state.open);
    }, opts);
    // Back/forward cache or another tab: respect a more recent request for quiet.
    window.addEventListener('pageshow', e => { if (e.persisted) setQuiet(onBreak()); }, opts);
    window.addEventListener('storage', e => { if (e.key === breakKey || e.key === null) setQuiet(onBreak()); }, opts);
    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (quiet || inCart || !sprite.current) return;
    const began = performance.now();
    const entrance = new AbortController();
    const opts = { passive: true, signal: entrance.signal };
    const greet = () => {
      if (lastSpoke.current < began) speak(topic.current, wakeRequested.current ? 'asked' : 'arrival');
      wakeRequested.current = false;
    };
    let arrival = 0;
    if (page === 'welcome' && topic.current === page && lastSpoke.current === -Infinity && !wakeRequested.current) {
      // The large personnel portrait already introduces him. Leave the desk on
      // the first stroll, not with a second speech on top of the first one.
      const stroll = (e: Event) => {
        if (e.target instanceof Element && e.target.closest('[data-mano-desk], [data-mano-controls]')) return;
        entrance.abort(); greet();
      };
      window.addEventListener('pointermove', stroll, opts);
      window.addEventListener('scroll', stroll, opts);
    } else arrival = window.setTimeout(greet, 550);
    const stopFollowing = followPointer(sprite.current);
    const stopWatching = watchShop(page, speak, () => nextInspection.current - performance.now());
    const dismiss = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { entrance.abort(); clearTimeout(arrival); setLine(null); }
    };
    window.addEventListener('keydown', dismiss);
    return () => {
      entrance.abort(); stopFollowing(); stopWatching();
      window.removeEventListener('keydown', dismiss);
      clearTimeout(arrival); clearTimeout(hideTimer.current);
      setLine(null); setAnnouncement('');
    };
  }, [quiet, inCart, page, speak]);

  function takeBreak(value: boolean) {
    wakeRequested.current = !value;
    setQuiet(value);
    try {
      if (value) localStorage.setItem(breakKey, '1');
      else localStorage.removeItem(breakKey);
    } catch { /* Quiet still works for this visit if storage is unavailable. */ }
    more.current?.focus({ preventScroll: true });
  }

  return (
    <aside aria-label="M.A.N.O. shop assistant" className="mano-companion" hidden={inCart}>
      {!quiet && <div ref={sprite} className="mano-sprite" data-at-desk={atDesk || undefined}>
        <div aria-hidden="true"><ManoSvg mood={remarks[line?.cue ?? page].mood} className="mano-cutout" /></div>
        {line && <div className="mano-speech" data-cue={line.cue}>
          <span className="mano-byline">M.A.N.O. / floor staff</span>
          <p>{line.text}</p>
        </div>}
      </div>}
      <div data-mano-controls className="mano-controls">
        <button ref={more} type="button" onClick={() => quiet ? takeBreak(false) : speak(topic.current, 'asked')}
          aria-label={quiet ? 'Wake M.A.N.O.' : 'Ask M.A.N.O. for another remark'}>
          {quiet ? 'Wake M.A.N.O.' : <><span aria-hidden="true">↻ </span>Ask M.A.N.O.</>}
        </button>
        {!quiet && <button type="button" onClick={() => takeBreak(true)} aria-label="Quiet: send M.A.N.O. on break">Quiet</button>}
      </div>
      <span role="status" className="sr-only">{announcement}</span>
    </aside>
  );
}
