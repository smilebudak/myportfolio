const matches = (query: string) =>
  typeof window !== 'undefined' && typeof window.matchMedia === 'function' && window.matchMedia(query).matches;

export const prefersReducedMotion = () => matches('(prefers-reduced-motion: reduce)');

export const hasFinePointer = () => matches('(pointer: fine)');

export const hasCoarsePointer = () => matches('(pointer: coarse)');
