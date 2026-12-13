import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TESTIMONIALS } from '../data/projects';
import { useStudioStore } from '../hooks/useScrollStore';

gsap.registerPlugin(ScrollTrigger);

export function TestimonialsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useStudioStore((s) => s.prefersReducedMotion);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const cards = section.querySelectorAll('[data-testimonial-card]');
    if (!cards.length) return;

    if (prefersReducedMotion) {
      gsap.set(cards, { y: 0, opacity: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        cards,
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.12,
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

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      className="relative py-20 sm:py-24 px-4 sm:px-8 hairline-b bg-[#EFEAE2]/55"
    >
      <div className="max-w-360 mx-auto">
        <div className="pb-10 hairline-b flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="font-mono-spec text-[11px] uppercase tracking-[0.2em] text-[#8E5438] mb-2">
              KIND WORDS
            </p>
            <h2 className="font-serif-display text-4xl sm:text-5xl lg:text-6xl tracking-tight text-[#1C1B19]">
              What our clients say
            </h2>
          </div>
          <span className="font-mono-spec text-[10px] uppercase tracking-[0.16em] text-[#1C1B19]/72">
            98% Client Satisfaction
          </span>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((item, idx) => (
            <blockquote
              key={item.attribution}
              data-testimonial-card
              tabIndex={0}
              className="group rounded-3xl bg-[#FAF7F2] border border-[#1C1B19]/12 p-6 sm:p-8 flex flex-col justify-between gap-8 outline-none transition-all duration-300 ease-out hover:bg-[#FFFFFF] focus:bg-[#FFFFFF] hover:-translate-y-1 focus:-translate-y-1 hover:border-[#8E5438]/40 focus:border-[#8E5438]/40 hover:shadow-[0_14px_32px_-12px_rgba(28,27,25,0.10)] focus:shadow-[0_14px_32px_-12px_rgba(28,27,25,0.10)]"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono-spec text-[10px] tracking-[0.18em] text-[#8E5438]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span
                    aria-hidden="true"
                    className="font-serif-display text-4xl leading-none text-[#8E5438]/45 group-hover:text-[#8E5438] group-focus:text-[#8E5438] transition-colors duration-300"
                  >
                    &ldquo;
                  </span>
                </div>
                <p className="font-serif-display text-2xl sm:text-[1.75rem] leading-snug text-[#1C1B19]">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <footer className="pt-4 hairline-t flex items-center justify-between gap-2 font-mono-spec text-[10px] uppercase tracking-[0.16em] text-[#1C1B19]/65">
                <span>{item.attribution}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#8E5438]/45 group-hover:bg-[#8E5438] transition-colors" />
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
