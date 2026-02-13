import { useState, useEffect, useRef } from 'react';

/**
 * useCountUp
 * Animates a number from 0 to `target` over `duration` ms
 * whenever `trigger` (in-view boolean) becomes true.
 * Resets and re-animates every time trigger flips to true.
 *
 * @param {number} target    End value
 * @param {number} duration  Animation duration in ms (default 1200)
 * @param {boolean} trigger  Start when true
 * @returns {number}         Current animated value
 */
export function useCountUp(target, duration = 1200, trigger = true) {
  const [value, setValue] = useState(0);
  const rafRef = useRef(null);

  useEffect(() => {
    if (!trigger) {
      setValue(0);
      return;
    }

    const start = performance.now();

    const tick = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [trigger, target, duration]);

  return value;
}
