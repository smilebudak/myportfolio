import type { gsap as Gsap } from 'gsap';
import type { ScrollTrigger as ScrollTriggerType } from 'gsap/ScrollTrigger';

export interface GsapModules {
  gsap: typeof Gsap;
  ScrollTrigger: typeof ScrollTriggerType;
}

let loader: Promise<GsapModules> | null = null;

export const loadGsap = (): Promise<GsapModules> => {
  loader ??= Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(
    ([{ gsap }, { ScrollTrigger }]) => {
      gsap.registerPlugin(ScrollTrigger);
      return { gsap, ScrollTrigger };
    },
  );
  return loader;
};
