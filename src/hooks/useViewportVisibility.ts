import { useEffect, useRef, useState } from 'react';

/**
 * Tracks whether a 3D canvas container is near/within the viewport so offscreen
 * R3F render loops can pause (`frameloop="never"`) and conserve GPU budget.
 */
export function useViewportVisibility(rootMargin = '240px') {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(true);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setIsInView(entry.isIntersecting);
        }
      },
      { rootMargin, threshold: 0.01 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [rootMargin]);

  return { containerRef, isInView };
}
