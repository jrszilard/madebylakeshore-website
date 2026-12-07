import { describe, expect, it } from 'vitest';
import { filterCue, makeLinePicker, productCue, remarks, type ManoCue } from '../../src/lib/mano/repertoire';
import { perch } from '../../src/lib/mano/roam';

describe('M.A.N.O. on the shop floor', () => {
  it('has several distinct lines for *each* situation, without repeats until exhausted', () => {
    const pick = makeLinePicker(() => 0.8);
    const cues = Object.keys(remarks) as ManoCue[];
    for (const cue of cues) {
      const n = remarks[cue].lines.length;
      expect(n).toBeGreaterThanOrEqual(3);
      const cycle = Array.from({ length: n }, () => pick(cue));
      expect(new Set(cycle)).toEqual(new Set(remarks[cue].lines));
      // Changing subjects doesn't reset this subject's place in the script.
      pick(cue === 'about' ? 'catalog' : 'about');
      expect(pick(cue)).not.toBe(cycle[n - 1]);
    }
  });

  it('uses the actual product and department, with a fallback for a future SKU', () => {
    expect(productCue('golden-retriever-coat-hook')).toBe('dog');
    expect(productCue('the-cloud-locally-hosted')).toBe('cloud');
    expect(productCue('new-print', 'sticker')).toBe('sticker');
    expect(productCue('new-print')).toBe('object');
    expect(['all', 'sticker', 'physical', 'real-fake-ads', undefined, 'unknown'].map(filterCue))
      .toEqual(['all', 'stickers', 'objects', 'archive', undefined, undefined]);
  });

  it('keeps the settled perch clear of the cursor and the balloon turned into the viewport', () => {
    for (const [width, height] of [[768, 440], [1280, 800]]) {
      for (const x of [0, width / 2, width - 1]) for (const y of [0, height / 2, height - 1]) {
        const { left, top, bubbleSide, bubbleEdge } = perch(x, y, width, height, 60);
        expect(left).toBeGreaterThanOrEqual(0);
        expect(left + 60).toBeLessThan(width);
        expect(top).toBeGreaterThanOrEqual(76);
        expect(top + 60).toBeLessThan(height);
        expect(bubbleSide === 'right' ? left + 60 + 8 + 224 < width : left - 8 > 224).toBe(true);
        expect(bubbleEdge === 'top' ? top > y : top + 60 < y).toBe(true);
      }
    }
  });
});
