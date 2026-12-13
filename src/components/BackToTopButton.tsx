import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowUp } from 'lucide-react';
import { scrollState, useStudioStore } from '../hooks/useScrollStore';
import { useSmoothScroll } from './SmoothScrollProvider';

const RING_RADIUS = 19;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

export function BackToTopButton() {
  const { scrollTo } = useSmoothScroll();
  const prefersReducedMotion = useStudioStore((s) => s.prefersReducedMotion);
  const activeProjectId = useStudioStore((s) => s.activeProjectId);
  const loaderActive = useStudioStore((s) => s.loaderActive);

  const [visible, setVisible] = useState(false);
  const visibleRef = useRef(false);
  const lastProgressRef = useRef(-1);
  const progressCircleRef = useRef<SVGCircleElement>(null);

  useEffect(() => {
    const syncFromScroll = () => {
      const maxDocScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const y = scrollState.scrollY > 0 ? scrollState.scrollY : window.scrollY;
      const ratio = Math.min(
        1,
        Math.max(0, scrollState.progress > 0 ? scrollState.progress : y / maxDocScroll)
      );

      // Update SVG progress stroke directly without per-pixel React re-renders
      if (
        progressCircleRef.current &&
        Math.abs(ratio - lastProgressRef.current) > 0.0015
      ) {
        lastProgressRef.current = ratio;
        const offset = RING_CIRCUMFERENCE * (1 - ratio);
        progressCircleRef.current.style.strokeDashoffset = `${offset}`;
      }

      const shouldShow = y >= 450 || ratio >= 0.12;
      if (shouldShow !== visibleRef.current) {
        visibleRef.current = shouldShow;
        setVisible(shouldShow);
      }
    };

    syncFromScroll();
    gsap.ticker.add(syncFromScroll);
    window.addEventListener('scroll', syncFromScroll, { passive: true });
    window.addEventListener('resize', syncFromScroll, { passive: true });

    return () => {
      gsap.ticker.remove(syncFromScroll);
      window.removeEventListener('scroll', syncFromScroll);
      window.removeEventListener('resize', syncFromScroll);
    };
  }, []);

  const isShown = visible && !activeProjectId && !loaderActive;

  const handleBackToTop = () => {
    scrollTo(0, window.location.pathname);
  };

  return (
    <div
      className={`fixed bottom-6 right-6 md:bottom-8 md:right-8 z-40 ${
        prefersReducedMotion
          ? 'transition-opacity duration-200'
          : 'transition-all duration-400 ease-out'
      } ${
        isShown
          ? 'opacity-100 translate-y-0 scale-100 pointer-events-auto'
          : 'opacity-0 translate-y-4 scale-95 pointer-events-none'
      }`}
    >
      <button
        type="button"
        onClick={handleBackToTop}
        aria-label="Back to top"
        tabIndex={isShown ? 0 : -1}
        className="group relative flex items-center gap-0 hover:gap-2.5 focus-visible:gap-2.5 p-1.5 hover:pr-4 focus-visible:pr-4 rounded-full bg-[#FAF8F4]/95 backdrop-blur-md border border-[#1C1B19]/12 hover:border-[#8E5438]/55 shadow-[0_12px_28px_-12px_rgba(28,27,25,0.18)] text-[#1C1B19] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A46A46] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F6F4F0] transition-all duration-300 ease-out"
      >
        {/* Architectural Elevation Progress Dial */}
        <span className="relative w-11 h-11 rounded-full flex items-center justify-center shrink-0">
          <svg
            viewBox="0 0 44 44"
            aria-hidden="true"
            className="absolute inset-0 w-full h-full -rotate-90"
          >
            <circle
              cx="22"
              cy="22"
              r={RING_RADIUS}
              fill="none"
              stroke="rgba(28, 27, 25, 0.12)"
              strokeWidth="1.25"
            />
            <circle
              ref={progressCircleRef}
              cx="22"
              cy="22"
              r={RING_RADIUS}
              fill="none"
              stroke="#A46A46"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeDasharray={RING_CIRCUMFERENCE}
              strokeDashoffset={RING_CIRCUMFERENCE}
            />
          </svg>

          {/* Architectural Horizon Notch + Plumb Arrow */}
          <span
            aria-hidden="true"
            className="relative flex flex-col items-center justify-center"
          >
            <span className="w-2.5 h-px bg-[#1C1B19]/35 group-hover:bg-[#8E5438] mb-0.5 transition-colors duration-300" />
            <ArrowUp className="w-3.5 h-3.5 text-[#1C1B19] group-hover:text-[#8E5438] group-hover:-translate-y-0.5 transition-all duration-300" />
          </span>
        </span>

        {/* Expanded Micro-Caption on Hover / Focus */}
        <span className="max-w-0 overflow-hidden whitespace-nowrap font-mono-spec text-[10px] uppercase tracking-[0.2em] text-[#8E5438] opacity-0 group-hover:max-w-14 group-hover:opacity-100 group-focus-visible:max-w-14 group-focus-visible:opacity-100 transition-all duration-300 ease-out">
          Top
        </span>
      </button>
    </div>
  );
}
