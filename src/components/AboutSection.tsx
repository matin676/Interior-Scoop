import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { useSmoothScroll } from "./SmoothScrollProvider";
import { useStudioStore } from "../hooks/useScrollStore";

gsap.registerPlugin(ScrollTrigger);

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const verticalRuleRef = useRef<HTMLDivElement>(null);
  const horizontalRuleRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useStudioStore((s) => s.prefersReducedMotion);
  const { handleAnchorClick } = useSmoothScroll();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const reveals = section.querySelectorAll("[data-about-reveal]");

    if (prefersReducedMotion) {
      gsap.set(reveals, { y: 0, opacity: 1 });
      if (verticalRuleRef.current)
        gsap.set(verticalRuleRef.current, { scaleY: 1 });
      if (horizontalRuleRef.current)
        gsap.set(horizontalRuleRef.current, { scaleX: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        reveals,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: section,
            start: "top 82%",
            once: true,
          },
        },
      );

      if (verticalRuleRef.current) {
        gsap.fromTo(
          verticalRuleRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top 75%",
              end: "bottom 65%",
              scrub: true,
            },
          },
        );
      }

      if (horizontalRuleRef.current) {
        gsap.fromTo(
          horizontalRuleRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top 80%",
              end: "bottom 65%",
              scrub: true,
            },
          },
        );
      }
    }, section);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-20 sm:py-28 px-4 sm:px-8 hairline-b bg-[#FAF7F2]"
    >
      <div className="max-w-360 mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
        {/* Left Eyebrow & Editorial Heading */}
        <div className="lg:col-span-5 flex flex-col justify-between">
          <div>
            <p
              data-about-reveal
              className="font-mono-spec text-[11px] uppercase tracking-[0.2em] text-[#8E5438] mb-3"
            >
              ABOUT INTERIOR SCOOP
            </p>
            <h2
              data-about-reveal
              className="font-serif-display text-4xl sm:text-5xl lg:text-6xl tracking-tight text-[#1C1B19] leading-[0.98]"
            >
              Design that tells your story
            </h2>
          </div>

          <div
            data-about-reveal
            className="mt-8 pt-6 hairline-t flex items-center justify-between gap-4"
          >
            <span className="font-serif-display italic text-xl text-[#1C1B19] underline decoration-[#8E5438]/55 decoration-1 underline-offset-8">
              - The Interior Scoop Team
            </span>
          </div>
        </div>

        {/* Mobile Horizontal Scroll-Linked Architectural Rule */}
        <div className="lg:hidden relative h-px w-full bg-[#1C1B19]/12 overflow-hidden">
          <div
            ref={horizontalRuleRef}
            className="absolute inset-0 bg-[#8E5438] origin-left"
          />
        </div>

        {/* Right Narrative & Vertical Scroll-Linked Architectural Hairline */}
        <div className="lg:col-span-7 relative lg:pl-10 space-y-6">
          {/* Desktop Vertical Architectural Progress Hairline */}
          <div className="hidden lg:block absolute left-0 top-0 bottom-0 w-px bg-[#1C1B19]/12">
            <div
              ref={verticalRuleRef}
              className="w-full h-full bg-[#8E5438] origin-top"
            />
          </div>

          <p
            data-about-reveal
            className="text-base sm:text-lg text-[#1C1B19]/86 leading-relaxed"
          >
            We believe every home should reflect the people who live in it. Our
            designers blend comfort, craftsmanship and smart planning to create
            interiors that look stunning and work beautifully every day.
          </p>
          <p
            data-about-reveal
            className="text-base sm:text-lg text-[#1C1B19]/78 leading-relaxed"
          >
            From the first sketch to the final cushion, we handle concept, 3D
            visualisation, material selection, custom furniture and on-site
            execution - so you can simply walk in and feel at home.
          </p>

          <div data-about-reveal className="pt-3">
            <a
              href="#services"
              onClick={(e) => handleAnchorClick(e, "#services")}
              className="group inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#2B231D] text-[#FAF7F2] font-mono-spec text-[11px] uppercase tracking-[0.16em] ring-1 ring-[#1C1B19]/10 hover:bg-[#8E5438] hover:ring-[#8E5438] hover:-translate-y-0.5 transition-all duration-300 shadow-xs"
            >
              <span>EXPLORE SERVICES</span>
              <ArrowUpRight
                className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
