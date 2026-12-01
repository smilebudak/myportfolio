import { useRef } from 'react';
import { useScrollFrame } from '../../hooks/useScrollFrame';

export const ScrollProgress = () => {
  const barRef = useRef<HTMLDivElement>(null);

  useScrollFrame(() => {
    const total = document.documentElement.scrollHeight - window.innerHeight;
    const progress = total > 0 ? Math.min(1, Math.max(0, window.scrollY / total)) : 0;
    if (barRef.current) barRef.current.style.transform = `scaleX(${progress})`;
  });

  return <div id="scroll-progress" ref={barRef} />;
};
