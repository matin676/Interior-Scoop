import * as THREE from 'three';
import { resolvePublicAsset } from '../config/sceneConfig';

export const LOCAL_FALLBACK_IMAGE = resolvePublicAsset(
  'images/fallback-interior.svg'
);

const CURATED_ARCHITECTURAL_BACKUPS: readonly string[] = [
  'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1000&q=80',
  'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1000',
  'https://images.pexels.com/photos/1571468/pexels-photo-1571468.jpeg?auto=compress&cs=tinysrgb&w=1000',
];

export const HERO_IMAGE_SOURCES: string[] = [
  'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=80',
  'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1400&q=80',
  'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1400',
  LOCAL_FALLBACK_IMAGE,
];

export const CALLOUT_IMAGE_SOURCES: string[] = [
  'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1400&q=80',
  'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80',
  'https://images.pexels.com/photos/1571468/pexels-photo-1571468.jpeg?auto=compress&cs=tinysrgb&w=1400',
  LOCAL_FALLBACK_IMAGE,
];

function isValidImageSource(src: string): boolean {
  const trimmed = src.trim();
  if (!trimmed) return false;
  return (
    trimmed.startsWith('https://') ||
    trimmed.startsWith('http://') ||
    trimmed.startsWith('/') ||
    trimmed.startsWith('./')
  );
}

/**
 * Builds an ordered, de-duplicated fallback chain ending with LOCAL_FALLBACK_IMAGE
 * so any failed or hotlink-blocked image advances safely without infinite loops.
 */
export function buildImageFallbackChain(
  primary: string,
  extras: string[] = []
): string[] {
  const seen = new Set<string>();
  const chain: string[] = [];

  const pushUnique = (candidate: string) => {
    if (!isValidImageSource(candidate)) return;
    if (seen.has(candidate) || candidate === LOCAL_FALLBACK_IMAGE) return;
    seen.add(candidate);
    chain.push(candidate);
  };

  pushUnique(primary);
  for (const alt of extras) {
    pushUnique(alt);
  }
  for (const backup of CURATED_ARCHITECTURAL_BACKUPS) {
    if (chain.length >= 4) break;
    pushUnique(backup);
  }

  chain.push(LOCAL_FALLBACK_IMAGE);
  return chain;
}

/**
 * Generates an instant warm-plaster & walnut procedural canvas texture
 * as a last-resort WebGL fallback if external and SVG image loads both fail.
 */
export function createWarmPlasterFallbackTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 512, 512);
    grad.addColorStop(0, '#FAF7F2');
    grad.addColorStop(0.6, '#EFEAE2');
    grad.addColorStop(1, '#DED5C6');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 512);

    ctx.fillStyle = '#D9CBB8';
    ctx.fillRect(0, 360, 512, 152);

    ctx.fillStyle = '#6E523D';
    ctx.fillRect(120, 315, 272, 42);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Loads a Three.js texture through an ordered fallback chain.
 * Returns a cancellation callback that aborts pending updates cleanly on unmount.
 */
export function loadThreeTextureWithFallback(
  sources: string[],
  onLoaded: (tex: THREE.Texture) => void,
  onSettled?: () => void
): () => void {
  let cancelled = false;
  const loader = new THREE.TextureLoader();
  loader.setCrossOrigin('anonymous');

  const tryIndex = (idx: number) => {
    if (cancelled) return;
    if (idx >= sources.length) {
      const procedural = createWarmPlasterFallbackTexture();
      if (cancelled) {
        procedural.dispose();
        return;
      }
      onLoaded(procedural);
      onSettled?.();
      return;
    }

    loader.load(
      sources[idx],
      (tex) => {
        if (cancelled) {
          tex.dispose();
          return;
        }
        tex.minFilter = THREE.LinearFilter;
        tex.magFilter = THREE.LinearFilter;
        tex.colorSpace = THREE.SRGBColorSpace;
        onLoaded(tex);
        onSettled?.();
      },
      undefined,
      () => {
        if (!cancelled) {
          tryIndex(idx + 1);
        }
      }
    );
  };

  tryIndex(0);

  return () => {
    cancelled = true;
  };
}
