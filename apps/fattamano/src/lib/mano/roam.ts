const finePointer = '(hover: hover) and (pointer: fine) and (min-width: 768px) and (min-height: 440px) and (prefers-reduced-motion: no-preference)';

// Anchor the sprite, not the varying-width speech balloon. The balloon opens
// into the viewport; both stay on the same vertical side of the pointer.
export function perch(x: number, y: number, width: number, height: number, size: number) {
  const lower = y > height / 2;
  const left = Math.max(12, Math.min(x + 22, width - size - 12));
  return {
    left,
    top: Math.max(76, Math.min(lower ? y - size - 28 : y + 28, height - size - 12)),
    bubbleSide: left + size / 2 > width / 2 ? 'left' : 'right',
    bubbleEdge: lower ? 'bottom' : 'top',
  };
}

export function followPointer(sprite: HTMLElement) {
  const media = window.matchMedia(finePointer);
  const controller = new AbortController();
  const options = { passive: true, signal: controller.signal };
  let frame = 0;
  let x = 0, y = 0;
  let size = sprite.offsetWidth;

  function dock() {
    cancelAnimationFrame(frame);
    frame = 0;
    // These also reset the balloon's orientation at the stationary dock.
    delete sprite.dataset.roaming;
    delete sprite.dataset.bubbleSide;
    delete sprite.dataset.bubbleEdge;
  }
  function move(e: PointerEvent) {
    if (!media.matches || e.pointerType !== 'mouse' || e.buttons ||
        (e.target instanceof Element && e.target.closest('[data-mano-controls], [data-mano-desk]'))) {
      if (frame || sprite.hasAttribute('data-roaming')) dock();
      return;
    }
    x = e.clientX;
    y = e.clientY;
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      const p = perch(x, y, document.documentElement.clientWidth, window.innerHeight, size);
      sprite.style.setProperty('--mano-x', `${p.left}px`);
      sprite.style.setProperty('--mano-y', `${p.top}px`);
      sprite.dataset.bubbleSide = p.bubbleSide;
      sprite.dataset.bubbleEdge = p.bubbleEdge;
      sprite.dataset.roaming = '';
    });
  }
  window.addEventListener('pointermove', move, options);
  window.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') dock(); }, options);
  document.addEventListener('pointerout', e => { if (!e.relatedTarget) dock(); }, options);
  window.addEventListener('keydown', dock, options);
  window.addEventListener('blur', dock, options);
  window.addEventListener('resize', () => { dock(); size = sprite.offsetWidth; }, options);
  media.addEventListener('change', dock, options);
  return () => { controller.abort(); dock(); };
}
