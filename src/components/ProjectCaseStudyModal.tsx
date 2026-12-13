import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { Flip } from 'gsap/Flip';
import {
  ArrowLeft,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  X,
} from 'lucide-react';
import {
  OFFICE_AREAS,
  PROJECTS,
  RESIDENTIAL_AREAS,
  type AreaLabel,
} from '../data/projects';
import { useStudioStore } from '../hooks/useScrollStore';
import { useSmoothScroll } from './SmoothScrollProvider';
import { ResilientImage } from './ResilientImage';

gsap.registerPlugin(Flip);

type FilterValue = 'All Areas' | AreaLabel;

export function ProjectCaseStudyModal() {
  const activeProjectId = useStudioStore((s) => s.activeProjectId);
  const originRect = useStudioStore((s) => s.activeProjectRect);
  const closeProjectModal = useStudioStore((s) => s.closeProjectModal);
  const triggerEnquiryFocus = useStudioStore((s) => s.triggerEnquiryFocus);
  const prefersReducedMotion = useStudioStore((s) => s.prefersReducedMotion);
  const { scrollTo } = useSmoothScroll();

  const project = PROJECTS.find((p) => p.id === activeProjectId) ?? null;

  const modalShellRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const [selectedArea, setSelectedArea] = useState<FilterValue>('All Areas');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Reset area filter, lightbox, and move focus cleanly whenever a project opens
  useEffect(() => {
    if (project) {
      setSelectedArea('All Areas');
      setLightboxIndex(null);
      const timer = window.setTimeout(() => {
        closeButtonRef.current?.focus({ preventScroll: true });
      }, 60);
      return () => window.clearTimeout(timer);
    }
  }, [project]);

  // Build ordered area filter tabs for Apartment/Villa vs Office
  const areaTabs: FilterValue[] = useMemo(() => {
    if (!project) return ['All Areas'];
    const baseList =
      project.spaceType === 'Office' ? OFFICE_AREAS : RESIDENTIAL_AREAS;
    const available = baseList.filter((a) =>
      project.areas.some((item) => item.area === a)
    );
    return ['All Areas', ...available];
  }, [project]);

  const visiblePhotos = useMemo(() => {
    if (!project) return [];
    if (selectedArea === 'All Areas') return project.areas;
    return project.areas.filter((item) => item.area === selectedArea);
  }, [project, selectedArea]);

  // Smooth GSAP Flip drawer entrance from clicked card rect
  useLayoutEffect(() => {
    if (!project || !modalShellRef.current) return;

    const shell = modalShellRef.current;
    const backdrop = backdropRef.current;

    if (backdrop) {
      gsap.fromTo(
        backdrop,
        { opacity: 0 },
        { opacity: 1, duration: 0.3, ease: 'power2.out' }
      );
    }

    if (originRect && !prefersReducedMotion) {
      const targetRect = shell.getBoundingClientRect();
      const dx = originRect.left - targetRect.left;
      const dy = originRect.top - targetRect.top;
      const sx = originRect.width / Math.max(1, targetRect.width);
      const sy = originRect.height / Math.max(1, targetRect.height);

      Flip.getState(shell);
      gsap.fromTo(
        shell,
        {
          x: dx,
          y: dy,
          scaleX: sx,
          scaleY: sy,
          transformOrigin: 'top left',
          borderRadius: '20px',
          opacity: 0.9,
        },
        {
          x: 0,
          y: 0,
          scaleX: 1,
          scaleY: 1,
          borderRadius: '0px',
          opacity: 1,
          duration: 0.52,
          ease: 'power3.out',
          clearProps: 'transform,borderRadius',
        }
      );
    } else {
      gsap.fromTo(
        shell,
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.32, ease: 'power2.out' }
      );
    }
  }, [project, originRect, prefersReducedMotion]);

  // Keyboard navigation for Lightbox & Drawer
  useEffect(() => {
    if (!project) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex !== null && visiblePhotos.length > 0) {
        if (e.key === 'Escape') {
          e.preventDefault();
          setLightboxIndex(null);
          return;
        }
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          setLightboxIndex((prev) =>
            prev === null ? 0 : (prev + 1) % visiblePhotos.length
          );
          return;
        }
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          setLightboxIndex((prev) =>
            prev === null
              ? 0
              : (prev - 1 + visiblePhotos.length) % visiblePhotos.length
          );
          return;
        }
      } else if (e.key === 'Escape') {
        closeProjectModal();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, lightboxIndex, visiblePhotos.length, closeProjectModal]);

  if (!project) return null;

  const activeLightboxPhoto =
    lightboxIndex !== null ? visiblePhotos[lightboxIndex] ?? null : null;

  const handleBookConsultation = () => {
    const enquiryType = project.enquiryType;
    closeProjectModal();
    triggerEnquiryFocus(enquiryType);
    window.setTimeout(() => {
      scrollTo('#contact', '#contact');
    }, 60);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} room-by-room gallery`}
    >
      {/* Backdrop */}
      <div
        ref={backdropRef}
        onClick={closeProjectModal}
        className="absolute inset-0 bg-[#1C1B19]/45 backdrop-blur-sm"
      />

      {/* Full-Screen Room Tour Drawer */}
      <div
        ref={modalShellRef}
        data-lenis-prevent
        className="relative z-10 w-full h-full bg-[#FAF7F2] overflow-y-auto overscroll-contain"
      >
        {/* Sticky Top Bar */}
        <div className="sticky top-0 z-30 bg-[#FAF7F2]/94 backdrop-blur-md hairline-b px-4 sm:px-8 py-4 flex items-center justify-between gap-4">
          <button
            ref={closeButtonRef}
            type="button"
            onClick={closeProjectModal}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#EFEAE2] hover:bg-[#E4DDD2] text-[#1C1B19] text-xs font-medium transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to Projects</span>
          </button>

          <span className="font-mono-spec text-[10px] uppercase tracking-[0.18em] text-[#8E5438]">
            {project.spaceType}
          </span>
        </div>

        {/* Content Body */}
        <div className="max-w-330 mx-auto px-4 sm:px-8 py-10 sm:py-14 space-y-10">
          {/* Project Header */}
          <header className="max-w-3xl space-y-4">
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#EFEAE2] font-mono-spec text-[10px] uppercase tracking-[0.16em] text-[#8E5438]">
              {project.spaceType}
            </span>
            <h2 className="font-serif-display text-4xl sm:text-6xl tracking-tight text-[#1C1B19] leading-[0.98]">
              {project.title}
            </h2>
            <p className="text-base sm:text-lg text-[#1C1B19]/80 leading-relaxed">
              {project.story}
            </p>
          </header>

          {/* Area Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter photos by room or area"
            className="flex flex-wrap items-center gap-2 pb-2"
          >
            {areaTabs.map((tab) => {
              const isSelected = selectedArea === tab;
              return (
                <button
                  key={tab}
                  role="tab"
                  aria-selected={isSelected}
                  type="button"
                  onClick={() => {
                    setSelectedArea(tab);
                    setLightboxIndex(null);
                  }}
                  className={`px-4 py-2 rounded-full text-xs font-medium transition-colors cursor-pointer hairline-border ${
                    isSelected
                      ? 'bg-[#2B231D] text-[#FAF7F2] border-[#2B231D]'
                      : 'bg-[#F6F4F0] text-[#1C1B19]/80 hover:bg-[#EFEAE2]'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          {/* Alternating Editorial Room Photo Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {visiblePhotos.map((item, idx) => {
              const isWideFeature =
                selectedArea === 'All Areas' && (idx === 0 || idx === 3);
              return (
                <figure
                  key={`${item.area}-${idx}`}
                  className={isWideFeature ? 'md:col-span-2' : ''}
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    className={`group relative w-full overflow-hidden rounded-2xl bg-[#EFEAE2] cursor-zoom-in block focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8E5438] ${
                      isWideFeature ? 'aspect-16/10' : 'aspect-4/3'
                    }`}
                  >
                    <ResilientImage
                      src={item.imageUrl}
                      fallbacks={item.fallbackImages}
                      alt={item.caption}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </button>
                  <figcaption className="mt-3 text-sm text-[#1C1B19]/78 leading-relaxed">
                    {item.caption}
                  </figcaption>
                </figure>
              );
            })}
          </div>

          {/* Simple Closing CTA Banner */}
          <div className="mt-8 rounded-3xl bg-[#2B231D] text-[#FAF7F2] p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <p className="font-mono-spec text-[10px] uppercase tracking-[0.2em] text-[#D9B48F] mb-2">
                {project.spaceType} Interiors
              </p>
              <h3 className="font-serif-display text-3xl sm:text-4xl tracking-tight">
                Want a similar feel for your space?
              </h3>
            </div>

            <button
              type="button"
              onClick={handleBookConsultation}
              className="shrink-0 inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#8E5438] hover:bg-[#b57750] text-[#FAF7F2] font-mono-spec text-[11px] uppercase tracking-[0.14em] transition-colors cursor-pointer"
            >
              <span>Book a Consultation</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Full-Screen Photo Lightbox */}
      {activeLightboxPhoto && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-60 bg-[#1C1B19]/94 backdrop-blur-md flex flex-col justify-between p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label="Enlarged room photo viewer"
        >
          {/* Lightbox Top Bar */}
          <div className="flex items-center justify-between gap-4 text-[#FAF7F2]">
            <span className="font-mono-spec text-xs tracking-[0.16em] text-[#FAF7F2]/80">
              {lightboxIndex + 1} / {visiblePhotos.length}
            </span>

            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close photo lightbox"
              className="w-10 h-10 rounded-full bg-[#FAF7F2]/12 hover:bg-[#FAF7F2]/22 flex items-center justify-center text-[#FAF7F2] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          {/* Center Photo & Prev/Next Controls */}
          <div className="relative flex-1 min-h-0 flex items-center justify-center my-4">
            {visiblePhotos.length > 1 && (
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex(
                    (lightboxIndex - 1 + visiblePhotos.length) %
                      visiblePhotos.length
                  )
                }
                aria-label="Previous photo"
                className="absolute left-1 sm:left-4 z-10 w-11 h-11 rounded-full bg-[#1C1B19]/70 hover:bg-[#8E5438] text-[#FAF7F2] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>
            )}

            <ResilientImage
              src={activeLightboxPhoto.imageUrl}
              fallbacks={activeLightboxPhoto.fallbackImages}
              alt={activeLightboxPhoto.caption}
              loading="eager"
              fetchPriority="high"
              className="max-h-full max-w-full rounded-2xl object-contain"
            />

            {visiblePhotos.length > 1 && (
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((lightboxIndex + 1) % visiblePhotos.length)
                }
                aria-label="Next photo"
                className="absolute right-1 sm:right-4 z-10 w-11 h-11 rounded-full bg-[#1C1B19]/70 hover:bg-[#8E5438] text-[#FAF7F2] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            )}
          </div>

          {/* Lightbox Caption */}
          <p className="text-center text-sm text-[#FAF7F2]/88 max-w-2xl mx-auto">
            {activeLightboxPhoto.caption}
          </p>
        </div>
      )}
    </div>
  );
}
