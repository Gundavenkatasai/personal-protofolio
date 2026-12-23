import { reactive } from 'vue';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText);

export const isCoarsePointer =
  typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches;

export const prefersReducedMotion =
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const scrollState = reactive({
  y: 0,
  max: 1,
  progress: 0,
  velocity: 0,
});

let lenisInstance: Lenis | null = null;

export function initLenis(): Lenis | null {
  if (lenisInstance) return lenisInstance;

  if (prefersReducedMotion) {
    window.addEventListener('scroll', () => {
      scrollState.y = window.scrollY;
      scrollState.max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollState.progress = Math.min(1, scrollState.y / scrollState.max);
    });
  } else {
    lenisInstance = new Lenis({
      lerp: 0.09,
      smoothWheel: true,
    });

    lenisInstance.on('scroll', (e: Lenis) => {
      scrollState.y = e.scroll;
      scrollState.max = e.limit || 1;
      scrollState.progress = e.progress || 0;
      scrollState.velocity = e.velocity || 0;
      ScrollTrigger.update();
    });

    gsap.ticker.add((time) => {
      lenisInstance?.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);
  }

  const syncBounds = () => {
    scrollState.max = Math.max(1, ScrollTrigger.maxScroll(window) || document.documentElement.scrollHeight - window.innerHeight);
    scrollState.progress = Math.min(1, window.scrollY / scrollState.max);
  };

  ScrollTrigger.addEventListener('refresh', syncBounds);
  window.addEventListener('resize', syncBounds);
  syncBounds();

  return lenisInstance;
}

export function getLenis(): Lenis | null {
  return lenisInstance;
}

export function scrollToTarget(target: string | number, options: { duration?: number; immediate?: boolean } = {}) {
  if (lenisInstance) {
    lenisInstance.scrollTo(target, { duration: 1.4, ...options });
    return;
  }
  const top =
    typeof target === 'number'
      ? target
      : (document.querySelector(target) as HTMLElement | null)?.offsetTop ?? 0;
  window.scrollTo({
    top,
    behavior: options.immediate ? 'auto' : 'smooth',
  });
}

const activeSplits: SplitText[] = [];

export function registerSplit(split: SplitText) {
  activeSplits.push(split);
}

export function revertAllSplits() {
  while (activeSplits.length) {
    const s = activeSplits.pop();
    try {
      s?.revert();
    } catch {
      // ignore
    }
  }
}

export function animateSplitHeading(el: HTMLElement | null) {
  if (!el || prefersReducedMotion) return;
  const split = new SplitText(el, { type: 'lines,chars', linesClass: 'sl' });
  activeSplits.push(split);
  gsap.set(split.lines, { overflow: 'hidden' });
  gsap.from(split.chars, {
    yPercent: 110,
    rotate: 6,
    duration: 1,
    stagger: 0.022,
    ease: 'expo.out',
    scrollTrigger: {
      trigger: el,
      start: 'top 85%',
    },
  });
}
