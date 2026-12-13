import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROCESS_STEPS } from '../data/projects';
import { useStudioStore } from '../hooks/useScrollStore';

gsap.registerPlugin(ScrollTrigger);

export function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useStudioStore((s) => s.prefersReducedMotion);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const cards = section.querySelectorAll('[data-process-card]');
    if (!cards.length) return;

    if (prefersReducedMotion) {
      gsap.set(cards, { y: 0, opacity: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        cards,
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.72,
          stagger: 0.09,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: section,
            start: 'top 82%',
            once: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  const railProgressPct = ((activeIndex + 1) / PROCESS_STEPS.length) * 100;

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative py-20 sm:py-28 px-4 sm:px-8 hairline-b bg-[#FAF7F2]"
    >
      <div className="max-w-360 mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 hairline-b">
          <div>
            <p className="font-mono-spec text-[11px] uppercase tracking-[0.2em] text-[#8E5438] mb-2">
              HOW WE WORK
            </p>
            <h2 className="font-serif-display text-4xl sm:text-5xl lg:text-6xl tracking-tight text-[#1C1B19]">
              A simple, transparent process
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#1C1B19]/75 max-w-md leading-relaxed">
            Clear steps, honest timelines and no surprises along the way.
          </p>
        </div>

        {/* Connected Step-Track Indicator Rail */}
        <div className="relative mt-10 mb-8 md:mb-10 hidden lg:block">
          <div className="pointer-events-none absolute top-1.75 left-0 right-0 h-px bg-[#1C1B19]/12">
            <div
              className="h-full bg-[#8E5438] transition-all duration-500 ease-out"
              style={{ width: `${railProgressPct}%` }}
            />
          </div>
          <div className="relative z-10 grid grid-cols-4 gap-6">
            {PROCESS_STEPS.map((step, idx) => {
              const isActive = idx === activeIndex;
              const isPassed = idx <= activeIndex;
              return (
                <button
                  key={`rail-${step.index}`}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onFocus={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                  className="flex flex-col items-start text-left cursor-pointer group"
                >
                  <span
                    className={`w-3.5 h-3.5 rounded-full shrink-0 border-2 transition-all duration-300 ${
                      isActive
                        ? 'bg-[#8E5438] border-[#FAF7F2] ring-2 ring-[#8E5438]/35 scale-110'
                        : isPassed
                          ? 'bg-[#2B231D] border-[#FAF7F2]'
                          : 'bg-[#FAF7F2] border-[#1C1B19]/30'
                    }`}
                  />
                  <span
                    className={`mt-2.5 bg-[#FAF7F2] px-1 -ml-1 font-mono-spec text-[10px] uppercase tracking-[0.16em] transition-colors ${
                      isActive ? 'text-[#8E5438]' : 'text-[#1C1B19]/72'
                    }`}
                  >
                    Stage {step.index}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 4 Connected Process Cards */}
        <div className="mt-10 lg:mt-0 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {PROCESS_STEPS.map((step, idx) => {
            const isActive = idx === activeIndex;
            return (
              <article
                key={step.index}
                data-process-card
                tabIndex={0}
                onMouseEnter={() => setActiveIndex(idx)}
                onFocus={() => setActiveIndex(idx)}
                className={`relative rounded-3xl overflow-hidden p-6 md:p-7 flex flex-col justify-between gap-8 transition-all duration-300 ease-out outline-none cursor-default border ${
                  isActive
                    ? 'bg-[#FAF8F4] border-[#8E5438]/60 -translate-y-1 shadow-[0_14px_30px_-14px_rgba(28,27,25,0.14)]'
                    : 'bg-[#EFEAE2]/55 border-[#1C1B19]/12 hover:-translate-y-1 hover:bg-[#FAF8F4] hover:border-[#8E5438]/60 hover:shadow-[0_14px_30px_-14px_rgba(28,27,25,0.14)]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`font-mono-spec text-xs tracking-[0.18em] transition-colors ${
                      isActive ? 'text-[#8E5438]' : 'text-[#1C1B19]/72'
                    }`}
                  >
                    {step.index}
                  </span>
                  <span
                    className={`w-2 h-2 rounded-full transition-colors duration-300 ${
                      isActive ? 'bg-[#8E5438]' : 'bg-[#1C1B19]/20'
                    }`}
                  />
                </div>

                <div>
                  <h3 className="font-serif-display text-3xl text-[#1C1B19] mb-3">
                    {step.title}
                  </h3>
                  <p className="text-sm text-[#1C1B19]/78 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
