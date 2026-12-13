import { Suspense, lazy, useEffect, useState } from 'react';
import { useViewportVisibility } from '../hooks/useViewportVisibility';
import { useStudioStore } from '../hooks/useScrollStore';
import { ResilientImage } from '../components/ResilientImage';
import { HERO_IMAGE_SOURCES } from '../utils/imageFallback';

const HeroWebGLCanvas = lazy(() =>
  import('./HeroWebGLCanvas').then((m) => ({
    default: m.HeroWebGLCanvas,
  }))
);

export function HeroApertureScene() {
  const webglAvailable = useStudioStore((s) => s.webglAvailable);
  const setHeroImageReady = useStudioStore((s) => s.setHeroImageReady);
  const setHeroSceneReady = useStudioStore((s) => s.setHeroSceneReady);
  const { containerRef, isInView } = useViewportVisibility('200px');
  const [mountWebGL, setMountWebGL] = useState(false);

  // Mark Hero aperture frame mounted immediately and schedule HDR/WebGL after first paint
  useEffect(() => {
    setHeroSceneReady();

    if (!webglAvailable || mountWebGL) return;

    const activate = () => setMountWebGL(true);
    let idleId: number | null = null;
    let fallbackTimer: number | null = null;

    const win = window as Window & {
      requestIdleCallback?: (
        cb: IdleRequestCallback,
        opts?: IdleRequestOptions
      ) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof win.requestIdleCallback === 'function') {
      idleId = win.requestIdleCallback(activate, { timeout: 900 });
    } else {
      fallbackTimer = globalThis.setTimeout(activate, 350);
    }

    return () => {
      if (idleId !== null && typeof win.cancelIdleCallback === 'function') {
        win.cancelIdleCallback(idleId);
      }
      if (fallbackTimer !== null) {
        globalThis.clearTimeout(fallbackTimer);
      }
    };
  }, [webglAvailable, mountWebGL, setHeroSceneReady]);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 w-full h-full overflow-hidden"
    >
      {/* Immediate LCP Hero Photograph with eager high-priority loading */}
      <ResilientImage
        src={HERO_IMAGE_SOURCES[0]}
        fallbacks={HERO_IMAGE_SOURCES.slice(1)}
        loading="eager"
        decoding="sync"
        fetchPriority="high"
        onSettled={setHeroImageReady}
        alt="Sunlit architectural interior viewed through vertical daylight louvres"
        className="absolute inset-0 w-full h-full object-cover scale-105"
      />

      {webglAvailable && mountWebGL && (
        <Suspense fallback={null}>
          <HeroWebGLCanvas isInView={isInView} />
        </Suspense>
      )}
    </div>
  );
}
