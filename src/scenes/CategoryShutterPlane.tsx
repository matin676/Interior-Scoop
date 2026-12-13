import { useEffect, useMemo, useRef, type MutableRefObject } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import shutterVert from '../shaders/shutterReveal.vert?raw';
import shutterFrag from '../shaders/shutterReveal.frag?raw';
import { WHAT_WE_DO_ITEMS, type ServiceKey } from '../data/projects';
import { useViewportVisibility } from '../hooks/useViewportVisibility';
import { scrollState, useStudioStore } from '../hooks/useScrollStore';
import { ResilientImage } from '../components/ResilientImage';
import {
  buildImageFallbackChain,
  loadThreeTextureWithFallback,
} from '../utils/imageFallback';

interface ShutterPlaneProps {
  activeKey: ServiceKey;
  mouseNormRef: MutableRefObject<{ x: number; y: number }>;
}

function ShutterPlaneMesh({ activeKey, mouseNormRef }: ShutterPlaneProps) {
  const { viewport } = useThree();
  const texMapRef = useRef<Partial<Record<ServiceKey, THREE.Texture>>>({});
  const currentKeyRef = useRef<ServiceKey>(activeKey);
  const progressRef = useRef(1);

  const material = useMemo(() => {
    return new THREE.ShaderMaterial({
      vertexShader: shutterVert,
      fragmentShader: shutterFrag,
      transparent: true,
      uniforms: {
        uTextureA: { value: null },
        uTextureB: { value: null },
        uLoadedA: { value: 0.0 },
        uLoadedB: { value: 0.0 },
        uProgress: { value: 1.0 },
        uVelocity: { value: 0.0 },
        uMouse: { value: new THREE.Vector2(0.5, 0.5) },
        uTime: { value: 0.0 },
      },
    });
  }, []);

  useEffect(() => {
    const cancelCallbacks = WHAT_WE_DO_ITEMS.map((item) => {
      const chain = buildImageFallbackChain(item.imageUrl, item.fallbackImages);
      return loadThreeTextureWithFallback(chain, (tex) => {
        texMapRef.current[item.key]?.dispose();
        texMapRef.current[item.key] = tex;

        if (item.key === currentKeyRef.current) {
          material.uniforms.uTextureB.value = tex;
          material.uniforms.uLoadedB.value = 1.0;
          if (!material.uniforms.uTextureA.value) {
            material.uniforms.uTextureA.value = tex;
            material.uniforms.uLoadedA.value = 1.0;
          }
        }
      });
    });

    return () => {
      cancelCallbacks.forEach((cancel) => cancel());
      Object.values(texMapRef.current).forEach((t) => t?.dispose());
      texMapRef.current = {};
      material.dispose();
    };
  }, [material]);

  useEffect(() => {
    if (activeKey === currentKeyRef.current) return;

    const prevTex = texMapRef.current[currentKeyRef.current] ?? null;
    const nextTex = texMapRef.current[activeKey] ?? null;

    currentKeyRef.current = activeKey;

    if (prevTex) {
      material.uniforms.uTextureA.value = prevTex;
      material.uniforms.uLoadedA.value = 1.0;
    }
    if (nextTex) {
      material.uniforms.uTextureB.value = nextTex;
      material.uniforms.uLoadedB.value = 1.0;
    } else {
      material.uniforms.uLoadedB.value = 0.0;
    }
    progressRef.current = 0;
  }, [activeKey, material]);

  useFrame((state, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    if (progressRef.current < 1) {
      progressRef.current = Math.min(1, progressRef.current + dt * 1.75);
    }

    material.uniforms.uProgress.value = progressRef.current;
    material.uniforms.uVelocity.value = scrollState.smoothedVelocity;
    material.uniforms.uTime.value = state.clock.elapsedTime;
    material.uniforms.uMouse.value.lerp(
      new THREE.Vector2(mouseNormRef.current.x, mouseNormRef.current.y),
      1 - Math.exp(-dt * 8)
    );
  });

  return (
    <mesh material={material}>
      <planeGeometry args={[viewport.width, viewport.height, 24, 16]} />
    </mesh>
  );
}

export function CategoryShutterPlane({
  activeKey,
  imageUrl,
  fallbackImages,
  title,
}: {
  activeKey: ServiceKey;
  imageUrl: string;
  fallbackImages?: string[];
  title: string;
}) {
  const webglAvailable = useStudioStore((s) => s.webglAvailable);
  const { containerRef, isInView } = useViewportVisibility('240px');
  const mouseNormRef = useRef({ x: 0.5, y: 0.5 });

  return (
    <div
      ref={containerRef}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        mouseNormRef.current = {
          x: (e.clientX - rect.left) / Math.max(1, rect.width),
          y: 1 - (e.clientY - rect.top) / Math.max(1, rect.height),
        };
      }}
      className="relative w-full h-full min-h-96 sm:min-h-135 rounded-3xl overflow-hidden bg-[#DFD8CB]"
    >
      <ResilientImage
        src={imageUrl}
        fallbacks={fallbackImages}
        alt={title}
        className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500"
      />

      {/* WebGL Shutter Dissolve Canvas overlaid when WebGL is available */}
      {webglAvailable && (
        <div className="pointer-events-none absolute inset-0 z-10 w-full h-full">
          <Canvas
            className="w-full h-full block"
            frameloop={isInView ? 'always' : 'never'}
            dpr={[1, 1.5]}
            camera={{ position: [0, 0, 5], fov: 45, near: 0.1, far: 20 }}
            gl={{
              alpha: true,
              antialias: true,
              toneMapping: THREE.ACESFilmicToneMapping,
              toneMappingExposure: 1.0,
              powerPreference: 'high-performance',
            }}
          >
            <ShutterPlaneMesh
              activeKey={activeKey}
              mouseNormRef={mouseNormRef}
            />
          </Canvas>
        </div>
      )}
    </div>
  );
}
