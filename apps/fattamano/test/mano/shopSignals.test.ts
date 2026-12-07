// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { watchShop } from '../../src/lib/mano/watchShop';
import { followPointer } from '../../src/lib/mano/roam';

let stop = () => {};
beforeEach(() => {
  vi.useFakeTimers();
  const start = Date.now();
  vi.spyOn(performance, 'now').mockImplementation(() => Date.now() - start);
});
afterEach(() => {
  stop(); document.body.replaceChildren();
  vi.useRealTimers(); vi.unstubAllGlobals(); vi.restoreAllMocks();
});

describe('shop signals', () => {
  it('handles nested button content, not unrelated clicks', () => {
    const speak = vi.fn();
    stop = watchShop('catalog', speak, () => 0);
    document.body.innerHTML = '<button data-filter="sticker"><b>S</b></button><button data-gallery-thumb>2</button><button>unrelated</button>';
    document.querySelector<HTMLElement>('b')!.click();
    document.querySelector<HTMLButtonElement>('[data-gallery-thumb]')!.click();
    document.querySelector<HTMLButtonElement>('button:last-child')!.click();
    expect(speak.mock.calls).toEqual([['stickers', 'action'], ['gallery', 'action']]);
  });

  it('waits for a real dwell, respects recent remarks, and cancels stale inspections', () => {
    const speak = vi.fn();
    stop = watchShop('catalog', speak, () => 1500);
    document.body.innerHTML = '<a data-product-card href="/things/golden-retriever-coat-hook/">dog</a><button>leave</button>';
    const card = document.querySelector('a')!;
    card.focus(); vi.advanceTimersByTime(720);
    document.querySelector('button')!.focus(); vi.advanceTimersByTime(1500);
    expect(speak).not.toHaveBeenCalled();
    card.focus(); vi.advanceTimersByTime(1500);
    expect(speak.mock.calls).toEqual([['dog', 'inspect']]);
    stop(); card.blur(); card.focus(); vi.advanceTimersByTime(60_000);
    expect(speak).toHaveBeenCalledTimes(1);
  });

  it('cancels a passing mouse but does not replace a focused card just because the page scrolled', () => {
    const speak = vi.fn(); stop = watchShop('catalog', speak, () => 0);
    document.body.innerHTML = '<a data-product-card href="/things/the-cloud-locally-hosted">cloud</a><a data-product-card href="/things/dog">another</a>';
    const [cloud, other] = document.querySelectorAll('a');
    const mouse = { bubbles: true, pointerType: 'mouse' };
    other.dispatchEvent(new PointerEvent('pointermove', mouse));
    other.dispatchEvent(new PointerEvent('pointerout', { ...mouse, relatedTarget: document.body }));
    vi.advanceTimersByTime(1000); expect(speak).not.toHaveBeenCalled();
    cloud.focus(); other.dispatchEvent(new PointerEvent('pointerover', mouse));
    vi.advanceTimersByTime(1000); expect(speak.mock.calls).toEqual([['cloud', 'inspect']]);
  });

  it('takes just one coffee break after inactivity, not while the visitor is away', () => {
    const speak = vi.fn();
    const hidden = vi.spyOn(document, 'hidden', 'get').mockReturnValue(false);
    stop = watchShop('catalog', speak, () => 0);
    vi.advanceTimersByTime(35_000); document.dispatchEvent(new Event('pointermove'));
    vi.advanceTimersByTime(40_000); expect(speak).not.toHaveBeenCalled();
    hidden.mockReturnValue(true); document.dispatchEvent(new Event('visibilitychange'));
    vi.advanceTimersByTime(90_000); expect(speak).not.toHaveBeenCalled();
    hidden.mockReturnValue(false); document.dispatchEvent(new Event('visibilitychange'));
    vi.advanceTimersByTime(46_000);
    hidden.mockReturnValue(true); document.dispatchEvent(new Event('visibilitychange'));
    hidden.mockReturnValue(false); document.dispatchEvent(new Event('visibilitychange'));
    vi.advanceTimersByTime(90_000);
    expect(speak.mock.calls).toEqual([['idle', 'ambient']]);
  });

  it('docks for touch, keyboard use, or a change to reduced motion', () => {
    const media = Object.assign(new EventTarget(), { matches: true });
    const match = vi.fn(() => media); vi.stubGlobal('matchMedia', match);
    const sprite = document.createElement('div'); document.body.appendChild(sprite);
    stop = followPointer(sprite);
    expect(match.mock.calls[0]).toEqual([expect.stringContaining('prefers-reduced-motion: no-preference')]);
    const move = (pointerType: string) => {
      window.dispatchEvent(new PointerEvent('pointermove', { pointerType, clientX: 80, clientY: 180 }));
      vi.advanceTimersByTime(25);
      return sprite.hasAttribute('data-roaming');
    };
    expect(move('mouse')).toBe(true);
    expect(move('touch')).toBe(false);
    expect(move('mouse')).toBe(true);
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Tab' }));
    expect(sprite.hasAttribute('data-roaming')).toBe(false);
    expect(move('mouse')).toBe(true);
    media.matches = false; media.dispatchEvent(new Event('change'));
    expect(move('mouse')).toBe(false);
  });
});
