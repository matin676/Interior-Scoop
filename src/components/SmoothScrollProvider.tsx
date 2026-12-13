import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  type MouseEvent,
  type ReactNode,
} from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { scrollState, useStudioStore } from '../hooks/useScrollStore';
import { scheduleScrollRefresh } from '../utils/scrollRefresh';

gsap.registerPlugin(ScrollTrigger);

interface SmoothScrollContextValue {
  scrollTo: (
    target: number | string | HTMLElement,
    hashToUpdate?: string
  ) => void;
  handleAnchorClick: (e: MouseEvent<HTMLAnchorElement>, href: string) => void;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  scrollTo: () => {},
  handleAnchorClick: () => {},
});

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}

interface SmoothScrollProviderProps {
  children: ReactNode;
}

export function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  const lenisRef = useRef<Lenis | null>(null);
  const activeProjectId = useStudioStore((s) => s.activeProjectId);
  const loaderActive = useStudioStore((s) => s.loaderActive);
  const prefersReducedMotion = useStudioStore((s) => s.prefersReducedMotion);

  useEffect(() => {
    const lenis = new Lenis({
      lerp: prefersReducedMotion ? 1 : 0.085,
      smoothWheel: !prefersReducedMotion,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.4,
    });

    lenisRef.current = lenis;

    lenis.on('scroll', () => {
      ScrollTrigger.update();
      scrollState.velocity = lenis.velocity;
      scrollState.progress = lenis.progress;
      scrollState.scrollY = lenis.scroll;
    });

    const onTicker = (time: number) => {
      lenis.raf(time * 1000);
      scrollState.smoothedVelocity +=
        (scrollState.velocity - scrollState.smoothedVelocity) * 0.12;
      if (Math.abs(lenis.velocity) < 0.01) {
        scrollState.velocity = 0;
      }
    };

    gsap.ticker.add(onTicker);
    gsap.ticker.lagSmoothing(0);

    const onPointerMove = (e: PointerEvent) => {
      scrollState.pointerX = (e.clientX / window.innerWidth) * 2 - 1;
      scrollState.pointerY = -((e.clientY / window.innerHeight) * 2 - 1);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });

    // Refresh ScrollTrigger once web fonts, images, and viewport resize settle (debounced)
    let cancelled = false;
    const refreshTriggers = () => {
      if (!cancelled) {
        scheduleScrollRefresh();
      }
    };

    if (document.fonts?.ready) {
      document.fonts.ready.then(refreshTriggers).catch(() => {});
    }
    window.addEventListener('load', refreshTriggers);
    window.addEventListener('resize', refreshTriggers, { passive: true });

    return () => {
      cancelled = true;
      window.removeEventListener('load', refreshTriggers);
      window.removeEventListener('resize', refreshTriggers);
      window.removeEventListener('pointermove', onPointerMove);
      gsap.ticker.remove(onTicker);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [prefersReducedMotion]);

  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (activeProjectId || loaderActive) {
      lenis.stop();
    } else {
      lenis.start();
      scheduleScrollRefresh();
    }
  }, [activeProjectId, loaderActive]);

  const scrollTo = useCallback(
    (target: number | string | HTMLElement, hashToUpdate?: string) => {
      const lenis = lenisRef.current;
      const store = useStudioStore.getState();

      // Ensure case study modal is closed and Lenis is active before scrolling
      if (store.activeProjectId) {
        store.closeProjectModal();
      }

      if (typeof target === 'number') {
        if (lenis) {
          lenis.start();
          lenis.scrollTo(target, {
            duration: store.prefersReducedMotion ? 0 : 1.15,
            immediate: store.prefersReducedMotion,
            easing: (t: number) => 1 - Math.pow(1 - t, 4),
          });
        } else {
          window.scrollTo({
            top: target,
            behavior: store.prefersReducedMotion ? 'auto' : 'smooth',
          });
        }

        if (hashToUpdate !== undefined && typeof window !== 'undefined') {
          const cleanUrl = hashToUpdate || window.location.pathname;
          window.history.replaceState(null, '', cleanUrl);
        }
        return;
      }

      const el =
        typeof target === 'string'
          ? (document.querySelector(target) as HTMLElement | null)
          : target;
      if (!el) return;

      const isHero =
        (typeof target === 'string' && target === '#hero') || el.id === 'hero';
      const offset = isHero ? 0 : -80;

      if (lenis) {
        lenis.start();
        lenis.scrollTo(el, {
          offset,
          duration: store.prefersReducedMotion ? 0 : 1.15,
          immediate: store.prefersReducedMotion,
          easing: (t: number) => 1 - Math.pow(1 - t, 4),
        });
      } else {
        const top = el.getBoundingClientRect().top + window.scrollY + offset;
        window.scrollTo({ top, behavior: 'auto' });
      }

      if (hashToUpdate && typeof window !== 'undefined') {
        window.history.replaceState(null, '', hashToUpdate);
      }
    },
    []
  );

  const handleAnchorClick = useCallback(
    (e: MouseEvent<HTMLAnchorElement>, href: string) => {
      if (!href.startsWith('#')) return;
      e.preventDefault();
      scrollTo(href, href);
    },
    [scrollTo]
  );

  return (
    <SmoothScrollContext.Provider value={{ scrollTo, handleAnchorClick }}>
      {children}
    </SmoothScrollContext.Provider>
  );
}
