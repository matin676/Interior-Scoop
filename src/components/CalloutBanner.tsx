import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { useStudioStore } from '../hooks/useScrollStore';
import { useSmoothScroll } from './SmoothScrollProvider';
import { ResilientImage } from './ResilientImage';
import { CALLOUT_IMAGE_SOURCES } from '../utils/imageFallback';

gsap.registerPlugin(ScrollTrigger);

export function CalloutBanner() {
  const sectionRef = useRef<HTMLElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useStudioStore((s) => s.prefersReducedMotion);
  const triggerEnquiryFocus = useStudioStore((s) => s.triggerEnquiryFocus);
  const { handleAnchorClick } = useSmoothScroll();

  useEffect(() => {
    const section = sectionRef.current;
    const backdrop = backdropRef.current;
    if (!section || !backdrop) return;

    if (prefersReducedMotion) {
      gsap.set(backdrop, { yPercent: 0 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        backdrop,
        { yPercent: -8 },
        {
          yPercent: 8,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      aria-label="Design consultation callout"
      className="relative overflow-hidden bg-[#2B231D] text-[#FAF7F2] py-20 sm:py-24 px-4 sm:px-8 border-b border-[#FAF7F2]/12"
    >
      {/* Bounded Parallax Backdrop Layer with Extra Vertical Bleed */}
      <div
        ref={backdropRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-[-14%] left-0 right-0 h-[128%] will-change-transform"
      >
        <ResilientImage
          src={CALLOUT_IMAGE_SOURCES[0]}
          fallbacks={CALLOUT_IMAGE_SOURCES.slice(1)}
          alt=""
          loading="lazy"
          className="w-full h-full object-cover opacity-28"
        />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-linear-to-r from-[#2B231D]/92 via-[#2B231D]/84 to-[#2B231D]/76"
      />

      <div className="relative z-10 max-w-360 mx-auto flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        <div className="max-w-2xl">
          <p className="font-mono-spec text-[11px] uppercase tracking-[0.2em] text-[#D9B48F] mb-3">
            LET&apos;S BEGIN
          </p>
          <h2 className="font-serif-display text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-[0.98]">
            Ready to design the space you&apos;ve always imagined?
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#EFEAE2]/82 leading-relaxed">
            Share your ideas with us and get a free design consultation with one
            of our experts.
          </p>
        </div>

        <div className="shrink-0">
          <a
            href="#contact"
            onClick={(e) => {
              triggerEnquiryFocus();
              handleAnchorClick(e, '#contact');
            }}
            className="group relative overflow-hidden inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-[#8E5438] hover:bg-[#b57750] text-[#FAF7F2] font-mono-spec text-[11px] uppercase tracking-[0.16em] transition-all duration-300 hover:scale-[1.03] active:scale-[0.98] shadow-md"
          >
            <span className="relative z-10">GET FREE CONSULTATION</span>
            <ArrowUpRight className="relative z-10 w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            <span
              aria-hidden="true"
              className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-linear-to-r from-transparent via-white/20 to-transparent"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
