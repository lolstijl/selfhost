export interface BouncePressOptions {
  pressScale?: number;   // How far down it squishes on press (default: 0.92)
  overshoot?: number;    // How far past normal it bounces back (default: 1.04)
  pressDuration?: number; // Downward squish time in ms (default: 100)
  releaseDuration?: number; // Spring rebound time in ms (default: 350)
}

export function attachBouncePress(
  el: HTMLElement,
  options: BouncePressOptions = {}
): () => void {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return () => {};
  }

  const {
    pressScale = 0.92,
    overshoot = 1.04,
    pressDuration = 200,
    releaseDuration = 700,
  } = options;

  let isPressed = false;
  let currentAnimation: Animation | null = null;

  const animateScale = (
    keyframes: Keyframe[],
    duration: number,
    easing: string
  ) => {
    currentAnimation?.cancel();
    currentAnimation = el.animate(keyframes, {
      duration,
      easing,
      fill: 'forwards',
    });
  };

  const pressDown = () => {
    if (isPressed) return;
    isPressed = true;

    animateScale(
      [{ scale: '1' }, { scale: `${pressScale}` }],
      pressDuration,
      'cubic-bezier(0.2, 0, 0.4, 1)'
    );
  };

  const bounceBack = () => {
    if (!isPressed) return;
    isPressed = false;

    animateScale(
      [
        { scale: `${pressScale}` },
        { scale: `${overshoot}`, offset: 0.45 },
        { scale: `${1 - (overshoot - 1) * 0.35}`, offset: 0.75 },
        { scale: '1' },
      ],
      releaseDuration,
      'cubic-bezier(0.22, 1, 0.36, 1)'
    );
  };

  const onPointerDown = (e: PointerEvent) => {
    // Only trigger on left-click or touch
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    pressDown();
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if ((e.key === 'Enter' || e.key === ' ') && !e.repeat) {
      pressDown();
    }
  };

  const onKeyUp = (e: KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      bounceBack();
    }
  };

  el.addEventListener('pointerdown', onPointerDown);
  el.addEventListener('pointerup', bounceBack);
  el.addEventListener('pointerleave', bounceBack);
  el.addEventListener('pointercancel', bounceBack);
  el.addEventListener('keydown', onKeyDown);
  el.addEventListener('keyup', onKeyUp);

  return () => {
    currentAnimation?.cancel();
    el.removeEventListener('pointerdown', onPointerDown);
    el.removeEventListener('pointerup', bounceBack);
    el.removeEventListener('pointerleave', bounceBack);
    el.removeEventListener('pointercancel', bounceBack);
    el.removeEventListener('keydown', onKeyDown);
    el.removeEventListener('keyup', onKeyUp);
  };
}