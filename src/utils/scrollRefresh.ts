import { ScrollTrigger } from 'gsap/ScrollTrigger';

let pendingTimer: number | null = null;
let pendingRaf: number | null = null;

/**
 * Coalesces bursts of image/font settle events into a single layout read
 * and ScrollTrigger recalculation, preventing repeated forced reflows.
 */
export function scheduleScrollRefresh(): void {
  if (typeof window === 'undefined') return;
  if (pendingTimer !== null) {
    window.clearTimeout(pendingTimer);
  }
  if (pendingRaf !== null) {
    window.cancelAnimationFrame(pendingRaf);
    pendingRaf = null;
  }
  pendingTimer = window.setTimeout(() => {
    pendingTimer = null;
    pendingRaf = window.requestAnimationFrame(() => {
      pendingRaf = null;
      ScrollTrigger.refresh();
    });
  }, 120);
}
