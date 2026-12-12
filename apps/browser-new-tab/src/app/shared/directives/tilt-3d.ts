export interface Tilt3DOptions {
  maxTilt?: number;     // Maximum rotation in degrees (default: 15)
  perspective?: number; // 3D perspective in px (default: 1000)
  scale?: number;       // Hover scale multiplier (default: 1.03)
  glare?: boolean;      // Enable glossy light reflection (default: true)
}

export function attachTilt3D(
  el: HTMLElement,
  options: Tilt3DOptions = {}
): () => void {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return () => {};
  }

  const {
    maxTilt = 15,
    perspective = 1000,
    scale = 1.03,
    glare = true,
  } = options;

  let frameId: number | null = null;
  let rect: DOMRect | null = null;

  el.classList.add('tilt-3d');
  el.style.setProperty('--tilt-perspective', `${perspective}px`);

  const onPointerEnter = (e: PointerEvent) => {
    if (e.pointerType === 'touch') return;
    rect = el.getBoundingClientRect();
    el.classList.add('is-tilting');
  };

  const onPointerMove = (e: PointerEvent) => {
    if (e.pointerType === 'touch' || !rect) return;

    const clientX = e.clientX;
    const clientY = e.clientY;

    if (frameId !== null) cancelAnimationFrame(frameId);

    frameId = requestAnimationFrame(() => {
      if (!rect) return;

      // Normalized cursor position (0 to 1)
      const px = Math.min(Math.max((clientX - rect.left) / rect.width, 0), 1);
      const py = Math.min(Math.max((clientY - rect.top) / rect.height, 0), 1);

      // Push-down tilt math
      const rotateY = (px - 0.5) * 2 * maxTilt;
      const rotateX = (0.5 - py) * 2 * maxTilt;

      el.style.setProperty('--tilt-rx', `${rotateX.toFixed(2)}deg`);
      el.style.setProperty('--tilt-ry', `${rotateY.toFixed(2)}deg`);
      el.style.setProperty('--tilt-scale', `${scale}`);

      if (glare) {
        el.style.setProperty('--glare-x', `${(px * 100).toFixed(1)}%`);
        el.style.setProperty('--glare-y', `${(py * 100).toFixed(1)}%`);
        el.style.setProperty('--glare-opacity', '1');
      }
    });
  };

  const onPointerLeave = () => {
    if (frameId !== null) cancelAnimationFrame(frameId);
    rect = null;
    el.classList.remove('is-tilting');
    el.style.setProperty('--tilt-rx', '0deg');
    el.style.setProperty('--tilt-ry', '0deg');
    el.style.setProperty('--tilt-scale', '1');
    el.style.setProperty('--glare-opacity', '0');
  };

  el.addEventListener('pointerenter', onPointerEnter);
  el.addEventListener('pointermove', onPointerMove);
  el.addEventListener('pointerleave', onPointerLeave);

  // Cleanup function
  return () => {
    if (frameId !== null) cancelAnimationFrame(frameId);
    el.removeEventListener('pointerenter', onPointerEnter);
    el.removeEventListener('pointermove', onPointerMove);
    el.removeEventListener('pointerleave', onPointerLeave);
    el.classList.remove('tilt-3d', 'is-tilting');
  };
}