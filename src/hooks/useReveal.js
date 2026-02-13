import { useRef, useEffect } from 'react';

/**
 * useReveal
 * Attaches an IntersectionObserver that ADDS 'in-view' when element enters
 * the viewport and REMOVES it when it exits — so the animation replays
 * every time the user scrolls the element back into view.
 *
 * @param {object} options  IntersectionObserver options
 * @returns {React.RefObject}
 */
export function useReveal(options = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        el.classList.add('in-view');
      } else {
        // Remove so animation re-triggers next time it scrolls into view
        el.classList.remove('in-view');
      }
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -40px 0px',
      ...options,
    });

    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return ref;
}
