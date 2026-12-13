import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HERO_STATS } from '../data/projects';
import { useStudioStore } from '../hooks/useScrollStore';

gsap.registerPlugin(ScrollTrigger);

export function StatsStrip() {
  const sectionRef = useRef<HTMLElement>(null);
  const numberRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const prefersReducedMotion = useStudioStore((s) => s.prefersReducedMotion);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    if (prefersReducedMotion) {
      HERO_STATS.forEach((stat, idx) => {
        const el = numberRefs.current[idx];
        if (el) el.textContent = `${stat.value}${stat.suffix}`;
      });
      return;
    }

    const ctx = gsap.context(() => {
      HERO_STATS.forEach((stat, idx) => {
        const el = numberRefs.current[idx];
        if (!el) return;

        const counter = { val: 0 };
        gsap.to(counter, {
          val: stat.value,
          duration: 1.4,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 88%',
            once: true,
          },
          onUpdate: () => {
            el.textContent = `${Math.round(counter.val)}${stat.suffix}`;
          },
        });
      });
    }, section);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      aria-label="Studio track record"
      ref={sectionRef}
      className="bg-[#2B231D] text-[#FAF7F2] border-y border-[#1C1B19]/20 px-4 sm:px-8 py-10 sm:py-12"
    >
      <div className="max-w-360 mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x lg:divide-[#FAF7F2]/14">
        {HERO_STATS.map((stat, idx) => (
          <div
            key={stat.label}
            className="flex flex-col items-start lg:px-8 first:lg:pl-0 last:lg:pr-0"
          >
            <span
              ref={(el) => {
                numberRefs.current[idx] = el;
              }}
              className="font-serif-display text-4xl sm:text-5xl lg:text-6xl text-[#D9B48F] tabular-nums leading-none"
            >
              {stat.value}
              {stat.suffix}
            </span>
            <span className="mt-2.5 font-mono-spec text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-[#EFEAE2]/75">
              {stat.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
