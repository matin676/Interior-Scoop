import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDownRight, Moon, Radio, RotateCcw, Sun } from "lucide-react";
import { HeroApertureScene } from "../scenes/HeroApertureScene";
import { useSmoothScroll } from "./SmoothScrollProvider";
import {
  computeSolarHdrFrame,
  formatHourTo12h,
  getLocalTimeSnapshot,
  heroScrollState,
  resolveLocalTimeZone,
  type LocalTimeSnapshot,
} from "../config/sceneConfig";
import { useStudioStore } from "../hooks/useScrollStore";

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const prefersReducedMotion = useStudioStore((s) => s.prefersReducedMotion);
  const triggerEnquiryFocus = useStudioStore((s) => s.triggerEnquiryFocus);
  const { handleAnchorClick } = useSmoothScroll();

  const [detectedZone] = useState<string>(() => resolveLocalTimeZone());
  const [timeMode, setTimeMode] = useState<"live" | "manual">("live");
  const [timeSnapshot, setTimeSnapshot] = useState<LocalTimeSnapshot>(() =>
    getLocalTimeSnapshot(detectedZone),
  );
  const [manualHour, setManualHour] = useState<number>(
    () => timeSnapshot.decimalHour,
  );

  // Tick live local time for the visitor's resolved IANA timezone every second
  useEffect(() => {
    const syncTime = () => {
      const next = getLocalTimeSnapshot(detectedZone);
      setTimeSnapshot(next);
      if (timeMode === "live") {
        heroScrollState.sunHour = next.decimalHour;
      }
    };

    syncTime();
    const timer = globalThis.setInterval(syncTime, 1000);
    return () => globalThis.clearInterval(timer);
  }, [detectedZone, timeMode]);

  const activeHour =
    timeMode === "live" ? timeSnapshot.decimalHour : manualHour;
  const { elevationDeg, kelvin, isMoonActive, phase } =
    computeSolarHdrFrame(activeHour);

  const handleManualScrub = (nextHour: number) => {
    const clamped = Math.max(0, Math.min(23.95, nextHour));
    setTimeMode("manual");
    setManualHour(clamped);
    heroScrollState.sunHour = clamped;
  };

  const handleReturnToLive = () => {
    const snap = getLocalTimeSnapshot(detectedZone);
    setTimeSnapshot(snap);
    setTimeMode("live");
    heroScrollState.sunHour = snap.decimalHour;
  };

  useEffect(() => {
    const lines = lineRefs.current.filter(Boolean) as HTMLSpanElement[];
    if (!lines.length) return;

    if (prefersReducedMotion) {
      gsap.set(lines, { yPercent: 0, opacity: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        lines,
        { yPercent: 108, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.95,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform",
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    heroScrollState.openProgress = 0;

    if (prefersReducedMotion) {
      return;
    }

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "+=25%",
        scrub: true,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          heroScrollState.openProgress = Math.max(
            0,
            Math.min(1, self.progress),
          );
        },
        onLeaveBack: () => {
          heroScrollState.openProgress = 0;
        },
      });
    }, section);

    return () => {
      heroScrollState.openProgress = 0;
      ctx.revert();
    };
  }, [prefersReducedMotion]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative w-full min-h-svh overflow-hidden flex flex-col justify-between bg-[#EFEAE2]"
    >
      {/* Full-Viewport Edge-to-Edge Interactive WebGL Aperture & Photograph */}
      <HeroApertureScene />

      {/* Editorial Daylight Contrast Scrim (Anchored full-bleed inside Hero) */}
      <div className="pointer-events-none absolute inset-0 z-10 bg-linear-to-r from-[#FAF7F2]/92 via-[#FAF7F2]/68 to-[#FAF7F2]/12" />
      <div className="pointer-events-none absolute inset-0 z-10 bg-linear-to-t from-[#1C1B19]/22 via-transparent to-[#FAF7F2]/40" />

      {/* Hero Editorial Overlay & Controls */}
      <div className="relative z-20 max-w-360 w-full mx-auto flex-1 flex flex-col justify-between pt-22 sm:pt-26 pb-6 sm:pb-8 px-6 md:px-12 lg:px-16 gap-6">
        {/* Top Architectural Hairline Metadata Row */}
        <div className="flex flex-wrap items-center justify-between gap-3 py-2.5 border-b border-[#1C1B19]/12">
          <div className="inline-flex items-center gap-3">
            <span className="font-mono-spec text-[10px] uppercase tracking-[0.2em] text-[#8E5438]">
              Interior Scoop
            </span>
            <span className="text-[#1C1B19]/25">/</span>
            <span className="font-mono-spec text-[10px] uppercase tracking-[0.16em] text-[#1C1B19]/75">
              Homes &amp; Workspaces · Daylight Aperture
            </span>
          </div>

          <div className="hidden sm:flex items-center gap-4 font-mono-spec text-[10px] uppercase tracking-[0.16em] text-[#1C1B19]/65">
            <span>Apartments</span>
            <span>·</span>
            <span>Villas</span>
            <span>·</span>
            <span>Modern Offices</span>
          </div>
        </div>

        {/* Main Center Editorial Copy + Interactive Glass/Brass Aperture Window */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center flex-1 gap-8 py-2">
          <div className="lg:col-span-7 flex flex-col items-start">
            <p className="font-mono-spec text-[10px] uppercase tracking-[0.22em] text-[#8E5438] mb-3">
              Interior Scoop · Design Studio
            </p>

            <h1 className="font-serif-display text-4xl sm:text-6xl xl:text-[4.85rem] leading-[0.95] tracking-tight text-[#1C1B19]">
              <span className="block overflow-hidden pb-1">
                <span
                  ref={(el) => {
                    lineRefs.current[0] = el;
                  }}
                  className="block"
                >
                  Spaces that feel
                </span>
              </span>
              <span className="block overflow-hidden pb-1">
                <span
                  ref={(el) => {
                    lineRefs.current[1] = el;
                  }}
                  className="block"
                >
                  like{" "}
                  <em className="italic font-normal text-[#8E5438]">home</em>,
                </span>
              </span>
              <span className="block overflow-hidden pb-1">
                <span
                  ref={(el) => {
                    lineRefs.current[2] = el;
                  }}
                  className="block"
                >
                  designed around you.
                </span>
              </span>
            </h1>

            <p className="mt-6 max-w-lg text-sm sm:text-base text-[#1C1B19]/84 leading-relaxed">
              From cosy apartments to elegant villas and modern offices - we
              turn rooms into warm, functional and beautiful places to live and
              work.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#contact"
                onClick={(e) => {
                  triggerEnquiryFocus();
                  handleAnchorClick(e, "#contact");
                }}
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#2B231D] text-[#FAF7F2] text-xs font-medium tracking-wide hover:bg-[#8E5438] transition-colors shadow-xs"
              >
                <span>Book a Consultation</span>
                <ArrowDownRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <a
                href="#portfolio"
                onClick={(e) => handleAnchorClick(e, "#portfolio")}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#FAF7F2]/88 backdrop-blur-md text-[#1C1B19] text-xs font-medium hairline-border hover:bg-[#EFEAE2] transition-colors"
              >
                View Our Work
              </a>
            </div>
          </div>

          <div className="hidden lg:flex lg:col-span-5 h-full flex-col justify-between items-end py-2 pointer-events-none">
            <span className="px-3.5 py-1.5 rounded-full bg-[#FAF7F2]/88 backdrop-blur-md hairline-border font-mono-spec text-[10px] uppercase tracking-[0.16em] text-[#1C1B19]">
              Glass &amp; Brass Louvres · 2K HDR
            </span>
            <span className="px-3.5 py-1.5 rounded-full bg-[#2B231D]/85 backdrop-blur-md font-mono-spec text-[10px] uppercase tracking-[0.14em] text-[#FAF7F2]">
              Scroll to Open Aperture ↓
            </span>
          </div>
        </div>

        {/* Embedded Minimal Local Time & Sun/Moon Daylight Controller */}
        <div className="pt-3 border-t border-[#1C1B19]/12 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3">
          <div className="w-full rounded-3xl sm:rounded-full bg-[#FAF7F2]/92 backdrop-blur-md hairline-border px-4 sm:px-5 py-2.5 shadow-sm flex flex-col xl:flex-row xl:items-center justify-between gap-3 xl:gap-5">
            {/* Live Indicator / Reset + Clean Local Clock + Sun/Moon Indicator */}
            <div className="flex flex-wrap items-center justify-between sm:justify-start gap-2.5 shrink-0">
              {timeMode === "live" ? (
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#2B231D] text-[#FAF7F2] font-mono-spec text-[10px] uppercase tracking-[0.15em]">
                  <Radio
                    className="w-3 h-3 text-[#8FC79A] animate-pulse"
                    aria-hidden="true"
                  />
                  <span>Live</span>
                </span>
              ) : (
                <button
                  type="button"
                  onClick={handleReturnToLive}
                  aria-label="Return to live local time"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#8E5438] hover:bg-[#7A462D] text-[#FAF7F2] font-mono-spec text-[10px] uppercase tracking-[0.15em] transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" aria-hidden="true" />
                  <span>Live</span>
                </button>
              )}

              <div className="flex items-center gap-2">
                {isMoonActive ? (
                  <Moon
                    className="w-3.5 h-3.5 text-[#5E769B] shrink-0"
                    aria-hidden="true"
                  />
                ) : (
                  <Sun
                    className="w-3.5 h-3.5 text-[#8E5438] shrink-0"
                    aria-hidden="true"
                  />
                )}
                <span className="font-mono-spec text-[11px] font-medium text-[#1C1B19] tabular-nums uppercase">
                  {timeMode === "live"
                    ? timeSnapshot.formatted12h
                    : `${formatHourTo12h(manualHour)} · Manual`}
                </span>
                <span className="hidden sm:inline font-mono-spec text-[10px] text-[#1C1B19]/72 tabular-nums">
                  {isMoonActive
                    ? `· Moon ${elevationDeg}° · Night`
                    : phase === "twilight"
                      ? `· Sun ${elevationDeg}° · Twilight`
                      : `· Sun ${elevationDeg}° · ${kelvin}K`}
                </span>
              </div>
            </div>

            {/* Interactive 24-Hour Time Scrubber */}
            <div className="flex items-center gap-2.5 flex-1 min-w-40">
              <span className="font-mono-spec text-[10px] text-[#1C1B19]/72 shrink-0">
                00:00
              </span>
              <input
                type="range"
                min={0}
                max={23.95}
                step={0.05}
                value={activeHour}
                onChange={(e) => handleManualScrub(parseFloat(e.target.value))}
                aria-label="Scrub daylight and evening hour from 00:00 to 24:00"
                className="architectural-slider w-full"
              />
              <span className="font-mono-spec text-[10px] text-[#1C1B19]/72 shrink-0">
                24:00
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
