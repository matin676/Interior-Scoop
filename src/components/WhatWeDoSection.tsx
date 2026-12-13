import { Suspense, lazy } from "react";
import { ArrowUpRight } from "lucide-react";
import { WHAT_WE_DO_ITEMS, type MaterialSwatch } from "../data/projects";
import { useStudioStore } from "../hooks/useScrollStore";

const CategoryShutterPlane = lazy(() =>
  import("../scenes/CategoryShutterPlane").then((m) => ({
    default: m.CategoryShutterPlane,
  })),
);

export function WhatWeDoSection() {
  const activeServiceKey = useStudioStore((s) => s.activeService);
  const setActiveService = useStudioStore((s) => s.setActiveService);
  const selectedSwatchId = useStudioStore((s) => s.selectedSwatchId);
  const setSelectedSwatchId = useStudioStore((s) => s.setSelectedSwatchId);

  const activeService =
    WHAT_WE_DO_ITEMS.find((c) => c.key === activeServiceKey) ??
    WHAT_WE_DO_ITEMS[0];

  const activeSwatch: MaterialSwatch =
    activeService.swatches.find((s) => s.id === selectedSwatchId) ??
    activeService.swatches[0];

  return (
    <section
      id="services"
      className="relative py-20 sm:py-28 px-4 sm:px-8 hairline-b bg-[#F6F4F0]"
    >
      <div id="what-we-do" className="max-w-360 mx-auto">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 hairline-b">
          <div>
            <p className="font-mono-spec text-[11px] uppercase tracking-[0.2em] text-[#8E5438] mb-2">
              WHAT WE DO
            </p>
            <h2 className="font-serif-display text-4xl sm:text-5xl lg:text-6xl tracking-tight text-[#1C1B19]">
              Every room, thoughtfully designed.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#1C1B19]/75 max-w-md leading-relaxed">
            Complete interior solutions tailored to your lifestyle, space and
            budget.
          </p>
        </div>

        {/* 5 Core Offerings Index + Large-Format GLSL Shutter Photograph */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div className="divide-y divide-[#1C1B19]/12 border-y border-[#1C1B19]/12">
              {WHAT_WE_DO_ITEMS.map((item) => {
                const isSelected = item.key === activeService.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onMouseEnter={() => {
                      setActiveService(item.key);
                      setSelectedSwatchId(item.swatches[0].id);
                    }}
                    onClick={() => {
                      setActiveService(item.key);
                      setSelectedSwatchId(item.swatches[0].id);
                    }}
                    className={`w-full text-left py-4 px-4 transition-colors duration-300 cursor-pointer flex items-start justify-between gap-4 ${
                      isSelected ? "bg-[#EFEAE2]/85" : "hover:bg-[#EFEAE2]/40"
                    }`}
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="font-mono-spec text-[11px] tracking-[0.18em] text-[#8E5438] shrink-0">
                        {item.index}.
                      </span>
                      <div>
                        <div className="font-serif-display text-2xl sm:text-3xl text-[#1C1B19]">
                          {item.title}
                        </div>
                        <p className="text-xs sm:text-sm text-[#1C1B19]/70 mt-1 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>

                    <ArrowUpRight
                      aria-hidden="true"
                      className={`w-4 h-4 shrink-0 mt-2 transition-transform duration-300 ${
                        isSelected
                          ? "text-[#8E5438] translate-x-0.5 -translate-y-0.5"
                          : "text-[#1C1B19]/35"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Curated Material Palette Chips */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono-spec text-[11px] uppercase tracking-[0.18em] text-[#1C1B19]/70">
                  Material &amp; Finish Notes · {activeService.title}
                </span>
                <span className="font-mono-spec text-[10px] text-[#8E5438]">
                  {activeSwatch.specCode}
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {activeService.swatches.map((swatch) => {
                  const isActive = swatch.id === activeSwatch.id;
                  return (
                    <button
                      key={swatch.id}
                      type="button"
                      onClick={() => setSelectedSwatchId(swatch.id)}
                      className={`inline-flex items-center gap-2.5 px-3.5 py-2 rounded-full text-xs font-medium transition-colors cursor-pointer hairline-border ${
                        isActive
                          ? "bg-[#2B231D] text-[#FAF7F2]"
                          : "bg-[#FAF7F2] text-[#1C1B19] hover:bg-[#EFEAE2]"
                      }`}
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-black/15 shrink-0"
                        style={{
                          background: `linear-gradient(135deg, ${swatch.color}, ${swatch.secondaryColor})`,
                        }}
                      />
                      <span>{swatch.name}</span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-3 rounded-2xl bg-[#FAF7F2] hairline-border px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="text-[#1C1B19]/75">
                  {activeSwatch.origin} - {activeSwatch.finish}
                </span>
                <span className="font-mono-spec text-[10px] text-[#1C1B19]/72">
                  {activeService.daylightRatio} · {activeService.acousticTarget}
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Large-Format GLSL Shutter Photography */}
          <div className="lg:col-span-7 relative rounded-3xl hairline-border overflow-hidden">
            <Suspense
              fallback={
                <div className="w-full h-full min-h-96 sm:min-h-135 rounded-3xl bg-[#DFD8CB]" />
              }
            >
              <CategoryShutterPlane
                activeKey={activeService.key}
                imageUrl={activeService.imageUrl}
                fallbackImages={activeService.fallbackImages}
                title={activeService.title}
              />
            </Suspense>

            <div className="pointer-events-none absolute top-4 left-4 right-4 z-20 flex items-center justify-between gap-2">
              <span className="px-3.5 py-1.5 rounded-full bg-[#FAF7F2]/92 backdrop-blur-md hairline-border font-mono-spec text-[10px] uppercase tracking-[0.16em] text-[#1C1B19]">
                {activeService.index} · {activeService.title}
              </span>
              <span className="px-3.5 py-1.5 rounded-full bg-[#2B231D]/88 backdrop-blur-md font-mono-spec text-[10px] uppercase tracking-[0.14em] text-[#FAF7F2]">
                {activeService.elevationSpec}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
