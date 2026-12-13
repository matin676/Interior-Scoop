import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ImgHTMLAttributes,
} from 'react';
import { buildImageFallbackChain } from '../utils/imageFallback';

interface ResilientImageProps
  extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'src'> {
  src: string;
  fallbacks?: string[];
  onSettled?: () => void;
}

/**
 * Multi-tier resilient image element: advances strictly through `src` ->
 * curated external fallbacks -> local warm plaster architectural placeholder,
 * resolving decode() cleanly for immediate cached or network images.
 */
export function ResilientImage({
  src,
  fallbacks = [],
  alt,
  loading = 'lazy',
  decoding = 'async',
  referrerPolicy = 'no-referrer',
  onSettled,
  onLoad,
  onError,
  ...rest
}: ResilientImageProps) {
  const sources = useMemo(
    () => buildImageFallbackChain(src, fallbacks),
    [src, fallbacks]
  );
  const [sourceIndex, setSourceIndex] = useState(0);
  const imgRef = useRef<HTMLImageElement>(null);
  const settledFiredRef = useRef(false);

  useEffect(() => {
    setSourceIndex(0);
    settledFiredRef.current = false;
  }, [src]);

  const notifySettled = useCallback(
    (el?: HTMLImageElement | null) => {
      if (settledFiredRef.current) return;
      settledFiredRef.current = true;
      if (el && typeof el.decode === 'function') {
        el.decode()
          .catch(() => {})
          .finally(() => {
            onSettled?.();
          });
      } else {
        onSettled?.();
      }
    },
    [onSettled]
  );

  // Handle cached images that are already complete before onLoad attaches
  useEffect(() => {
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth > 0) {
      notifySettled(el);
    }
  }, [notifySettled, sourceIndex]);

  const activeSrc = sources[Math.min(sourceIndex, sources.length - 1)];

  return (
    <img
      ref={imgRef}
      {...rest}
      src={activeSrc}
      alt={alt}
      loading={loading}
      decoding={decoding}
      referrerPolicy={referrerPolicy}
      onLoad={(e) => {
        if (
          e.currentTarget.naturalWidth === 0 &&
          sourceIndex < sources.length - 1
        ) {
          setSourceIndex((prev) => prev + 1);
          return;
        }
        onLoad?.(e);
        notifySettled(e.currentTarget);
      }}
      onError={(e) => {
        onError?.(e);
        if (sourceIndex < sources.length - 1) {
          setSourceIndex((prev) => prev + 1);
        } else {
          notifySettled();
        }
      }}
    />
  );
}
