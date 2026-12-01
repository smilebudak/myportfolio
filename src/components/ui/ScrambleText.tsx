import { useCallback, useEffect, useLayoutEffect, useRef } from 'react';
import { prefersReducedMotion } from '../../lib/media';

const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const FRAME_MS = 30;

interface ScrambleTextProps {
  text: string;
  className?: string;
  /** Scramble on mount and whenever `text` changes. */
  scrambleOnChange?: boolean;
}

/**
 * Writes the scrambled frames straight to the DOM so the animation never
 * re-renders the parent section.
 */
export const ScrambleText = ({ text, className, scrambleOnChange = true }: ScrambleTextProps) => {
  const ref = useRef<HTMLSpanElement>(null);
  const frameRef = useRef<number | null>(null);

  const stop = () => {
    if (frameRef.current !== null) {
      cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
    }
  };

  const scramble = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    stop();

    if (prefersReducedMotion()) {
      el.textContent = text;
      return;
    }

    let iterations = 0;
    let last = 0;
    const tick = (now: number) => {
      if (now - last >= FRAME_MS) {
        last = now;
        el.textContent = text
          .split('')
          .map((char, index) => (index < iterations || char === ' ' ? char : LETTERS[Math.floor(Math.random() * 26)]))
          .join('');
        iterations += 1 / 3;
      }

      if (iterations > text.length) {
        el.textContent = text;
        frameRef.current = null;
        return;
      }
      frameRef.current = requestAnimationFrame(tick);
    };
    frameRef.current = requestAnimationFrame(tick);
  }, [text]);

  useLayoutEffect(() => {
    if (ref.current) ref.current.textContent = text;
  }, [text]);

  useEffect(() => {
    if (scrambleOnChange) scramble();
    return stop;
  }, [scramble, scrambleOnChange]);

  return <span ref={ref} className={className} onMouseEnter={scramble} />;
};
