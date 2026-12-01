import { useEffect, useRef } from 'react';

/**
 * Calls `onFrame` at most once per animation frame while the page scrolls
 * (and once on mount / resize). Keep `onFrame` free of React state updates
 * unless the value actually changed.
 */
export const useScrollFrame = (onFrame: () => void) => {
  const callbackRef = useRef(onFrame);

  useEffect(() => {
    callbackRef.current = onFrame;
  });

  useEffect(() => {
    let frame: number | null = null;
    const run = () => {
      frame = null;
      callbackRef.current();
    };
    const schedule = () => {
      frame ??= requestAnimationFrame(run);
    };

    run();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      if (frame !== null) cancelAnimationFrame(frame);
    };
  }, []);
};
