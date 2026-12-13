import * as THREE from 'three';

export type MaterialSlabKind = 'fluted';

export interface ProceduralTextureSet {
  map: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
}

const textureCache = new Map<string, ProceduralTextureSet>();

function makeCanvas(size = 512): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('2D canvas context unavailable for procedural textures');
  }
  return [canvas, ctx];
}

function configureTexture(
  canvas: HTMLCanvasElement,
  repeatX: number,
  repeatY: number,
  isColor: boolean
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = 4;
  tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function buildFlutedGlassMap(
  repeatX: number,
  repeatY: number
): ProceduralTextureSet {
  const size = 512;
  const [cCol, ctxCol] = makeCanvas(size);
  const [cRgh, ctxRgh] = makeCanvas(size);
  const [cBmp, ctxBmp] = makeCanvas(size);

  const reeds = 18;
  const reedW = size / reeds;

  ctxCol.fillStyle = '#F5F7F5';
  ctxCol.fillRect(0, 0, size, size);

  for (let i = 0; i < reeds; i++) {
    const x = i * reedW;
    const gradBmp = ctxBmp.createLinearGradient(x, 0, x + reedW, 0);
    gradBmp.addColorStop(0.0, '#383838');
    gradBmp.addColorStop(0.5, '#F0F0F0');
    gradBmp.addColorStop(1.0, '#383838');
    ctxBmp.fillStyle = gradBmp;
    ctxBmp.fillRect(x, 0, reedW + 0.5, size);

    const gradRgh = ctxRgh.createLinearGradient(x, 0, x + reedW, 0);
    gradRgh.addColorStop(0.0, '#323232');
    gradRgh.addColorStop(0.5, '#181818');
    gradRgh.addColorStop(1.0, '#323232');
    ctxRgh.fillStyle = gradRgh;
    ctxRgh.fillRect(x, 0, reedW + 0.5, size);
  }

  return {
    map: configureTexture(cCol, repeatX, repeatY, true),
    roughnessMap: configureTexture(cRgh, repeatX, repeatY, false),
    bumpMap: configureTexture(cBmp, repeatX, repeatY, false),
  };
}

export function getProceduralTextureSet(
  kind: MaterialSlabKind,
  repeatX = 1,
  repeatY = 1
): ProceduralTextureSet {
  const key = `${kind}:${repeatX}:${repeatY}`;
  const cached = textureCache.get(key);
  if (cached) return cached;

  const set = buildFlutedGlassMap(repeatX, repeatY);
  textureCache.set(key, set);
  return set;
}

export function disposeProceduralTextureCache(): void {
  for (const set of textureCache.values()) {
    set.map.dispose();
    set.roughnessMap.dispose();
    set.bumpMap.dispose();
  }
  textureCache.clear();
}
