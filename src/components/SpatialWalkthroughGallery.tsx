import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROJECTS, type ProjectCaseStudy } from "../data/projects";
import { useStudioStore } from "../hooks/useScrollStore";
import { ResilientImage } from "./ResilientImage";
import { scheduleScrollRefresh } from "../utils/scrollRefresh";

gsap.registerPlugin(ScrollTrigger);

export function SpatialWalkthroughGallery() {
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  const prefersReducedMotion = useStudioStore((s) => s.prefersReducedMotion);
  const openProjectModal = useStudioStore((s) => s.openProjectModal);

  useEffect(() => {
    const section = sectionRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    const progressBar = progressBarRef.current;

    if (!section || !viewport || !track) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      gsap.set(track, { x: 0 });
      if (progressBar) {
        gsap.set(progressBar, { scaleX: 0 });
      }

      const getMaxScroll = () =>
        Math.max(0, track.scrollWidth - viewport.clientWidth);

      const tween = gsap.fromTo(
        track,
        { x: 0 },
        {
          x: () => -getMaxScroll(),
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top 75%",
            end: "bottom 85%",
            scrub: prefersReducedMotion ? true : 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (progressBar) {
                progressBar.style.transform = `scaleX(${self.progress})`;
              }
            },
          },
        },
      );

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
        gsap.set(track, { clearProps: "transform" });
      };
    });

    // Native mobile horizontal scroll progress sync (< 768px)
    const onMobileScroll = () => {
      if (window.innerWidth >= 768 || !progressBar) return;
      const maxScroll = Math.max(
        1,
        viewport.scrollWidth - viewport.clientWidth,
      );
      const ratio = Math.min(1, Math.max(0, viewport.scrollLeft / maxScroll));
      progressBar.style.transform = `scaleX(${ratio})`;
    };

    viewport.addEventListener("scroll", onMobileScroll, { passive: true });

    // Refresh ScrollTrigger once web fonts settle (coalesced)
    if (document.fonts?.ready) {
      document.fonts.ready.then(scheduleScrollRefresh).catch(() => {});
    }

    return () => {
      viewport.removeEventListener("scroll", onMobileScroll);
      mm.revert();
    };
  }, [prefersReducedMotion]);

  const handleCardClick = (
    project: ProjectCaseStudy,
    el: HTMLButtonElement,
  ) => {
    const r = el.getBoundingClientRect();
    openProjectModal(project.id, {
      top: r.top,
      left: r.left,
      width: r.width,
      height: r.height,
    });
  };

  return (
    <section
      id="portfolio"
      ref={sectionRef}
      className="relative py-32 md:py-44 hairline-b bg-[#F6F4F0] overflow-x-clip"
    >
      {/* Section Header & Progress Rule aligned to page grid */}
      <div className="max-w-360 mx-auto w-full px-6 md:px-12 lg:px-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5">
          <div>
            <p className="font-mono-spec text-[11px] uppercase tracking-[0.2em] text-[#8E5438] mb-2">
              RECENT PROJECTS
            </p>
            <h2 className="font-serif-display text-3xl sm:text-5xl lg:text-[3.25rem] tracking-tight text-[#1C1B19] max-w-3xl leading-[1.03]">
              A glimpse of the spaces we have had the joy of transforming.
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#1C1B19]/70 max-w-xs leading-relaxed">
            Select any space to explore room-by-room photography and stories.
          </p>
        </div>

        {/* Hairline Horizontal Scroll Progress Bar */}
        <div className="relative h-0.5 w-full bg-[#1C1B19]/12 overflow-hidden mb-8">
          <div
            ref={progressBarRef}
            className="h-full w-full bg-[#8E5438] origin-left scale-x-0"
          />
        </div>
      </div>

      {/* Full-Width Track Viewport (Exact 100% travel so Card 5 stops cleanly at right margin) */}
      <div
        ref={viewportRef}
        className="w-full overflow-x-auto md:overflow-visible snap-x snap-mandatory md:snap-none scroll-smooth"
      >
        <div
          ref={trackRef}
          className="box-border flex flex-nowrap items-stretch gap-7 md:gap-8 w-max will-change-transform pl-6 md:pl-12 lg:pl-16 pr-6 md:pr-12 lg:pr-16 pb-2 md:pb-0"
        >
          {PROJECTS.map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={(e) => handleCardClick(project, e.currentTarget)}
              className="group relative shrink-0 snap-start w-[88vw] max-w-95 h-120 md:max-w-none md:w-100 md:h-[min(68svh,560px)] xl:w-125 xl:h-[min(74svh,640px)] rounded-3xl overflow-hidden bg-[#DFD8CB] text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8E5438] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F6F4F0]"
            >
              {/* Full-bleed edge-to-edge photograph with multi-tier fallback */}
              <ResilientImage
                src={project.coverImage}
                fallbacks={project.fallbackImages}
                alt={`${project.title} - ${project.spaceType}`}
                loading="lazy"
                onSettled={scheduleScrollRefresh}
                className="w-full h-full object-cover transition-transform duration-550 ease-out group-hover:scale-[1.035]"
              />

              {/* Rich bottom gradient scrim */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#1C1B19]/82 via-[#1C1B19]/28 to-transparent"
              />

              {/* Bottom Typography + Hover Pill */}
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7 flex items-end justify-between gap-4">
                <div className="min-w-0">
                  <span className="block font-mono-spec text-[10px] uppercase tracking-[0.18em] text-[#FAF7F2]/82">
                    {project.spaceType}
                  </span>
                  <h3 className="font-serif-display text-2xl sm:text-3xl leading-snug text-[#FAF7F2] mt-1">
                    {project.title}
                  </h3>
                </div>

                <span className="shrink-0 px-3.5 py-1.5 rounded-full bg-[#FAF7F2]/92 text-[#1C1B19] font-mono-spec text-[10px] tracking-[0.06em] opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 group-focus-visible:opacity-100 group-focus-visible:translate-y-0 transition-all duration-300 ease-out">
                  View Photos →
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
