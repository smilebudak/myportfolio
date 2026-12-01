import { useEffect, type RefObject } from 'react';
import { loadGsap, type GsapModules } from '../lib/gsap';
import { hasCoarsePointer, prefersReducedMotion } from '../lib/media';

interface UseGsapOptions {
  /** Skip the animation on touch devices, where scroll-driven effects cost the most. */
  skipOnTouch?: boolean;
}

/**
 * Lazily loads GSAP (shared, loaded once) and runs `setup` inside a gsap.context
 * scoped to `scope`. Everything created in `setup` is reverted on unmount.
 * `setup` runs once per mount; it is not reactive.
 */
export const useGsap = (
  scope: RefObject<HTMLElement | null>,
  setup: (modules: GsapModules) => void,
  { skipOnTouch = true }: UseGsapOptions = {},
) => {
  useEffect(() => {
    if (prefersReducedMotion() || (skipOnTouch && hasCoarsePointer())) return;

    let ctx: { revert: () => void } | null = null;
    let cancelled = false;

    loadGsap().then((modules) => {
      if (cancelled || !scope.current) return;
      ctx = modules.gsap.context(() => setup(modules), scope.current);
    });

    return () => {
      cancelled = true;
      ctx?.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
};
