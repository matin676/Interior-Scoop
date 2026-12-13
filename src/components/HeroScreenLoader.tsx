import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useStudioStore } from '../hooks/useScrollStore';

const LOUVRE_SLATS = [0, 1, 2, 3, 4, 5];
const FAILSAFE_TIMEOUT_MS = 2800;

export function HeroScreenLoader() {
  const heroImageReady = useStudioStore((s) => s.heroImageReady);
  const heroSceneReady = useStudioStore((s) => s.heroSceneReady);
  const prefersReducedMotion = useStudioStore((s) => s.prefersReducedMotion);
  const setLoaderActive = useStudioStore((s) => s.setLoaderActive);

  const [safetyExpired, setSafetyExpired] = useState(false);
  const [exiting, setExiting] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  const rootRef = useRef<HTMLDivElement>(null);
  const centerGroupRef = useRef<HTMLDivElement>(null);
  const apertureRuleRef = useRef<HTMLDivElement>(null);
  const plumbRuleRef = useRef<HTMLDivElement>(null);
  const slatRefs = useRef<(HTMLDivElement | null)[]>([]);
  const hasExitedRef = useRef(false);

  const isHeroReady = (heroImageReady && heroSceneReady) || safetyExpired;

  // Hard safety timeout so stalled image hosts or WebGL never hang the screen
  useEffect(() => {
    const timer = globalThis.setTimeout(() => {
      setSafetyExpired(true);
    }, FAILSAFE_TIMEOUT_MS);

    return () => globalThis.clearTimeout(timer);
  }, []);

  // Gentle initial aperture drafting progress as Hero mounts
  useEffect(() => {
    const rule = apertureRuleRef.current;
    const plumb = plumbRuleRef.current;
    if (!rule || !plumb || prefersReducedMotion) return;

    const targetScale = heroSceneReady ? 0.68 : 0.28;
    gsap.to(rule, {
      scaleX: targetScale,
      duration: 0.45,
      ease: 'power2.out',
    });
    gsap.to(plumb, {
      scaleY: heroSceneReady ? 1 : 0.45,
      duration: 0.5,
      ease: 'power2.out',
    });
  }, [heroSceneReady, prefersReducedMotion]);

  // Smooth GSAP louvre-slat & curtain exit once Hero is ready (or safety timeout fires)
  useEffect(() => {
    if (!isHeroReady || hasExitedRef.current) return;
    hasExitedRef.current = true;
    setExiting(true);

    const root = rootRef.current;
    if (!root) {
      setLoaderActive(false);
      setDismissed(true);
      return;
    }

    const finalize = () => {
      setLoaderActive(false);
      setDismissed(true);
    };

    if (prefersReducedMotion) {
      const tween = gsap.to(root, {
        opacity: 0,
        duration: 0.22,
        ease: 'power2.out',
        onComplete: finalize,
      });
      return () => {
        tween.kill();
      };
    }

    const slats = slatRefs.current.filter(Boolean) as HTMLDivElement[];
    const tl = gsap.timeline({ onComplete: finalize });

    if (apertureRuleRef.current) {
      tl.to(
        apertureRuleRef.current,
        {
          scaleX: 1,
          duration: 0.34,
          ease: 'power3.out',
        },
        0
      );
    }

    if (centerGroupRef.current) {
      tl.to(
        centerGroupRef.current,
        {
          y: -14,
          opacity: 0,
          duration: 0.42,
          ease: 'power3.inOut',
        },
        0.16
      );
    }

    if (slats.length) {
      tl.to(
        slats,
        {
          scaleX: 0,
          duration: 0.56,
          stagger: { amount: 0.16, from: 'center' },
          ease: 'power3.inOut',
        },
        0.2
      );
    }

    tl.to(
      root,
      {
        opacity: 0,
        yPercent: -3,
        duration: 0.56,
        ease: 'power3.inOut',
      },
      0.24
    );

    return () => {
      tl.kill();
    };
  }, [isHeroReady, prefersReducedMotion, setLoaderActive]);

  if (dismissed) return null;

  return (
    <div
      ref={rootRef}
      role="status"
      aria-live="polite"
      aria-label="Preparing Interior Scoop daylight studio"
      className={`fixed inset-0 z-50 bg-[#F6F4F0] text-[#1C1B19] flex flex-col justify-between overflow-hidden select-none ${
        exiting ? 'pointer-events-none' : ''
      }`}
    >
      <div className="pointer-events-none absolute inset-0 paper-grain opacity-45" />

      {/* Architectural Louvre-Slat Reveal Mask (GPU transform only) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 grid grid-cols-6"
      >
        {LOUVRE_SLATS.map((idx) => (
          <div
            key={idx}
            ref={(el) => {
              slatRefs.current[idx] = el;
            }}
            className="h-full bg-[#EFEAE2]/65 border-r border-[#1C1B19]/10 last:border-r-0 will-change-transform"
            style={{
              transformOrigin: idx < 3 ? 'left center' : 'right center',
            }}
          />
        ))}
      </div>

      {/* Top Architectural Drafting Metadata Hairline */}
      <div className="relative z-10 w-full max-w-360 mx-auto px-6 md:px-12 lg:px-16 pt-6">
        <div className="flex items-center justify-between py-2.5 hairline-b font-mono-spec text-[10px] uppercase tracking-[0.2em] text-[#1C1B19]/72">
          <span>Interior Scoop</span>
          <span>Daylight Aperture</span>
        </div>
      </div>

      {/* Centered Architectural Drafting Lockup */}
      <div
        ref={centerGroupRef}
        className="relative z-10 px-6 flex flex-col items-center justify-center text-center"
      >
        <div
          ref={plumbRuleRef}
          aria-hidden="true"
          className="w-px h-10 bg-[#1C1B19]/18 mb-5 origin-top will-change-transform"
          style={{ transform: 'scaleY(0.4)' }}
        />

        <p className="font-serif-display text-4xl sm:text-6xl tracking-tight text-[#1C1B19] leading-none">
          Interior<span className="text-[#8E5438]">Scoop</span>
        </p>

        {/* Expanding Horizontal Aperture Rule */}
        <div
          aria-hidden="true"
          className="relative mt-5 w-48 sm:w-64 h-px bg-[#1C1B19]/14 overflow-hidden"
        >
          <div
            ref={apertureRuleRef}
            className="h-full w-full bg-[#8E5438] origin-center will-change-transform"
            style={{ transform: 'scaleX(0.24)' }}
          />
        </div>

        <p className="mt-4 font-mono-spec text-[10px] uppercase tracking-[0.22em] text-[#1C1B19]/72">
          Preparing space
        </p>
      </div>

      {/* Bottom Drafting Scale Hairline */}
      <div className="relative z-10 w-full max-w-360 mx-auto px-6 md:px-12 lg:px-16 pb-6">
        <div className="flex items-center justify-between py-2.5 hairline-t font-mono-spec text-[10px] uppercase tracking-[0.18em] text-[#1C1B19]/72">
          <span>Homes &amp; Workspaces</span>
          <span>Tactile Daylight Study</span>
        </div>
      </div>
    </div>
  );
}
