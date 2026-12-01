import type Lenis from 'lenis';

let lenis: Lenis | null = null;

export const setLenis = (instance: Lenis | null) => {
  lenis = instance;
};

const navOffset = () => (window.innerWidth >= 640 ? 80 : 64);

export const scrollToId = (id: string) => {
  const element = document.getElementById(id.replace(/^#/, ''));
  if (!element) return;

  if (lenis) {
    lenis.scrollTo(element, { offset: -navOffset() });
  } else {
    element.scrollIntoView({ behavior: 'smooth' });
  }
};

export const scrollToTop = () => {
  if (lenis) {
    lenis.scrollTo(0);
  } else {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
};
