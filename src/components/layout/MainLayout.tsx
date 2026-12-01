import { type ReactNode, useEffect } from 'react';
import type Lenis from 'lenis';
import { Navbar } from '../ui/Navbar';
import { Footer } from './Footer';
import { hasFinePointer, prefersReducedMotion } from '../../lib/media';
import { setLenis } from '../../lib/scroll';

interface MainLayoutProps {
  children: ReactNode;
}

const useSmoothScroll = () => {
  useEffect(() => {
    // Smooth wheel scrolling only makes sense for mouse users; touch devices scroll natively.
    if (!hasFinePointer() || prefersReducedMotion()) return;

    let lenis: Lenis | null = null;
    let cancelled = false;

    import('lenis').then(({ default: LenisCtor }) => {
      if (cancelled) return;
      lenis = new LenisCtor({
        duration: 1.2,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        autoRaf: true,
      });
      setLenis(lenis);
    });

    return () => {
      cancelled = true;
      setLenis(null);
      lenis?.destroy();
    };
  }, []);
};

export const MainLayout = ({ children }: MainLayoutProps) => {
  useSmoothScroll();

  return (
    <div className="relative min-h-screen bg-[#F5E6D3] text-gray-900 overflow-x-hidden">
      <div className="relative z-10">
        <Navbar />
        <main className="w-full">
          {children}
        </main>
        <Footer />
      </div>
    </div>
  );
};
