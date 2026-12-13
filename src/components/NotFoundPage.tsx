import { useEffect, useRef } from "react";
import { ArrowLeft, ArrowUpRight, Compass } from "lucide-react";

interface NotFoundPageProps {
  onNavigateHome: (hash?: string) => void;
}

export function NotFoundPage({ onNavigateHome }: NotFoundPageProps) {
  const beamRef = useRef<HTMLDivElement>(null);
  const crosshairRef = useRef<HTMLDivElement>(null);
  const rawBase = import.meta.env.BASE_URL ?? "/";
  const baseHref = rawBase.startsWith("/")
    ? rawBase.endsWith("/")
      ? rawBase
      : `${rawBase}/`
    : typeof window !== "undefined" &&
        (window.location.pathname === "/Interior-Scoop" ||
          window.location.pathname.startsWith("/Interior-Scoop/"))
      ? "/Interior-Scoop/"
      : "/";

  // Set 404 document title + robots noindex while this view is mounted
  useEffect(() => {
    const prevTitle = document.title;
    document.title = "404 - Space Not Found | Interior Scoop";

    let meta = document.querySelector(
      'meta[name="robots"]',
    ) as HTMLMetaElement | null;
    const createdMeta = !meta;
    const prevContent = meta?.getAttribute("content") ?? null;

    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "robots";
      document.head.appendChild(meta);
    }
    meta.content = "noindex";

    return () => {
      document.title = prevTitle;
      if (meta) {
        if (createdMeta) {
          meta.remove();
        } else if (prevContent !== null) {
          meta.content = prevContent;
        }
      }
    };
  }, []);

  // Pointer-reactive damped daylight beam & drafting crosshair (zero setState inside rAF)
  useEffect(() => {
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    let rafId = 0;

    const onPointerMove = (e: PointerEvent) => {
      target.x = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      target.y = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
    };

    const tick = () => {
      current.x += (target.x - current.x) * 0.08;
      current.y += (target.y - current.y) * 0.08;

      if (beamRef.current) {
        const shiftX = current.x * 46;
        const shiftY = current.y * 24;
        const rot = -14 + current.x * 5;
        beamRef.current.style.transform = `translate3d(${shiftX}px, ${shiftY}px, 0) rotate(${rot}deg)`;
        beamRef.current.style.opacity = String(
          0.52 + Math.abs(current.x) * 0.14,
        );
      }

      if (crosshairRef.current) {
        crosshairRef.current.style.transform = `translate3d(${current.x * 22}px, ${current.y * 16}px, 0)`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className="relative min-h-svh w-full overflow-hidden bg-[#F6F4F0] text-[#1C1B19] flex flex-col justify-between">
      <div className="pointer-events-none fixed inset-0 paper-grain opacity-45" />

      {/* Pointer-Reactive Daylight Shaft */}
      <div
        ref={beamRef}
        aria-hidden="true"
        className="pointer-events-none absolute -top-1/4 left-1/2 w-80 sm:w-120 h-[150%] -ml-40 sm:-ml-60 bg-linear-to-b from-[#FFFDF8]/90 via-[#EBD6BC]/35 to-transparent blur-2xl will-change-transform"
        style={{
          transform: "translate3d(0, 0, 0) rotate(-14deg)",
          opacity: 0.52,
        }}
      />

      {/* Architectural Hairline Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 max-w-360 mx-auto px-6 md:px-12 lg:px-16 flex justify-between"
      >
        <div className="w-px h-full bg-[#1C1B19]/10" />
        <div className="hidden md:block w-px h-full bg-[#1C1B19]/8" />
        <div className="hidden lg:block w-px h-full bg-[#1C1B19]/8" />
        <div className="w-px h-full bg-[#1C1B19]/10" />
      </div>

      {/* Top Architectural Bar */}
      <header className="relative z-10 w-full max-w-360 mx-auto px-6 md:px-12 lg:px-16 pt-6">
        <div className="flex items-center justify-between py-3 hairline-b">
          <a
            href={baseHref}
            onClick={(e) => {
              e.preventDefault();
              onNavigateHome();
            }}
            className="font-serif-display text-2xl tracking-tight text-[#1C1B19]"
          >
            Interior<span className="text-[#8E5438]">Scoop</span>
          </a>

          <span className="font-mono-spec text-[10px] uppercase tracking-[0.2em] text-[#8E5438]">
            404 · Uncharted Bay
          </span>
        </div>
      </header>

      {/* Main Drafting Elevation Canvas */}
      <main className="relative z-10 flex-1 w-full max-w-360 mx-auto px-6 md:px-12 lg:px-16 py-12 flex items-center">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Copy & Actions */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EFEAE2] hairline-border font-mono-spec text-[10px] uppercase tracking-[0.18em] text-[#8E5438]">
              <Compass className="w-3.5 h-3.5" aria-hidden="true" />
              <span>404 · Uncharted Bay</span>
            </div>

            <h1 className="font-serif-display text-4xl sm:text-6xl lg:text-[4.25rem] leading-[0.98] tracking-tight text-[#1C1B19]">
              This room isn&apos;t on the{" "}
              <em className="italic font-normal text-[#8E5438]">
                drawing board
              </em>{" "}
              yet.
            </h1>

            <p className="max-w-lg text-sm sm:text-base text-[#1C1B19]/78 leading-relaxed">
              The space you&apos;re looking for may have moved, been renamed, or
              never been drawn. Step back into the main studio to browse our
              completed spaces.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href={baseHref}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateHome();
                }}
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#2B231D] hover:bg-[#8E5438] text-[#FAF7F2] text-xs font-medium tracking-wide transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Return Home</span>
              </a>

              <a
                href={`${baseHref}#portfolio`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateHome("#portfolio");
                }}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#EFEAE2] hover:bg-[#E4DDD2] text-[#1C1B19] text-xs font-medium hairline-border transition-colors"
              >
                <span>Explore Projects</span>
              </a>

              <a
                href={`${baseHref}#contact`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateHome("#contact");
                }}
                className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full bg-[#FAF7F2] hover:bg-[#EFEAE2] text-[#1C1B19] text-xs font-medium hairline-border transition-colors"
              >
                <span>Talk to Us</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Open Architectural Elevation Sketch */}
          <div className="lg:col-span-5">
            <div className="relative aspect-4/3 rounded-3xl bg-[#EFEAE2]/65 hairline-border p-6 sm:p-8 flex flex-col justify-between overflow-hidden">
              <div
                ref={crosshairRef}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 flex items-center justify-center will-change-transform"
              >
                <svg
                  viewBox="0 0 360 270"
                  className="w-full h-full opacity-90"
                  fill="none"
                >
                  {/* Dimension Grid & Construction Lines */}
                  <line
                    x1="28"
                    y1="230"
                    x2="332"
                    y2="230"
                    stroke="#1C1B19"
                    strokeOpacity="0.24"
                    strokeWidth="1"
                  />
                  <line
                    x1="96"
                    y1="30"
                    x2="96"
                    y2="245"
                    stroke="#1C1B19"
                    strokeOpacity="0.14"
                    strokeDasharray="4 4"
                  />
                  <line
                    x1="264"
                    y1="30"
                    x2="264"
                    y2="245"
                    stroke="#1C1B19"
                    strokeOpacity="0.14"
                    strokeDasharray="4 4"
                  />

                  {/* Unbuilt Alcove Arch */}
                  <path
                    d="M110 230 V132 A70 70 0 0 1 250 132 V230"
                    stroke="#8E5438"
                    strokeWidth="1.5"
                    strokeDasharray="6 5"
                  />
                  <path
                    d="M128 230 V135 A52 52 0 0 1 232 135 V230"
                    stroke="#1C1B19"
                    strokeOpacity="0.22"
                    strokeWidth="1"
                  />

                  {/* Focal Sun Datum */}
                  <circle
                    cx="180"
                    cy="118"
                    r="14"
                    stroke="#8E5438"
                    strokeWidth="1.25"
                  />
                  <circle cx="180" cy="118" r="3" fill="#8E5438" />
                </svg>
              </div>

              <div className="relative z-10 flex items-center justify-between font-mono-spec text-[10px] uppercase tracking-[0.16em] text-[#1C1B19]/72">
                <span>Elevation · 00</span>
                <span>Open Alcove</span>
              </div>

              <div className="relative z-10 flex items-end justify-between font-mono-spec text-[10px] uppercase tracking-[0.16em] text-[#1C1B19]/72">
                <span>Bay Status: Unassigned</span>
                <span className="text-[#8E5438]">IS · 404</span>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Bottom Rule */}
      <footer className="relative z-10 w-full max-w-360 mx-auto px-6 md:px-12 lg:px-16 pb-6">
        <div className="flex flex-wrap items-center justify-between gap-2 py-3 hairline-t font-mono-spec text-[10px] uppercase tracking-[0.16em] text-[#1C1B19]/72">
          <span>Interior Scoop · Homes &amp; Workspaces</span>
          <span>hello@interiorscoop.com</span>
        </div>
      </footer>
    </div>
  );
}
