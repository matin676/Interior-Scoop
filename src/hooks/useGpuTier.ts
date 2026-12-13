import { useEffect } from 'react';
import { useStudioStore } from './useScrollStore';

/**
 * Automatically probes OS `prefers-reduced-motion` and WebGL context
 * availability without triggering eager HDR downloads during boot.
 */
export function useGpuTierDetection() {
  const setPrefersReducedMotion = useStudioStore(
    (s) => s.setPrefersReducedMotion
  );
  const setWebglAvailable = useStudioStore((s) => s.setWebglAvailable);

  useEffect(() => {

    const mql =
      typeof window !== 'undefined'
        ? window.matchMedia('(prefers-reduced-motion: reduce)')
        : null;

    if (mql) {
      setPrefersReducedMotion(mql.matches);
    }

    const onMotionChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };
    mql?.addEventListener('change', onMotionChange);

    let webglSupported = true;
    try {
      const canvas = document.createElement('canvas');
      const gl =
        (canvas.getContext('webgl2') as WebGL2RenderingContext | null) ||
        (canvas.getContext('webgl') as WebGLRenderingContext | null);

      if (!gl) {
        webglSupported = false;
      } else {
        const loseExt = gl.getExtension('WEBGL_lose_context');
        loseExt?.loseContext();
      }
    } catch {
      webglSupported = false;
    }

    setWebglAvailable(webglSupported);

    return () => {
      mql?.removeEventListener('change', onMotionChange);
    };
  }, [setPrefersReducedMotion, setWebglAvailable]);
}
