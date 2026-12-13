import {
  Component,
  Suspense,
  useEffect,
  useMemo,
  useRef,
  type ReactNode,
} from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment } from '@react-three/drei';
import * as THREE from 'three';
import apertureVert from '../shaders/apertureLouvre.vert?raw';
import apertureFrag from '../shaders/apertureLouvre.frag?raw';
import {
  computeSolarHdrFrame,
  HDR_ENV_PATH,
  heroScrollState,
  type SolarHdrFrame,
} from '../config/sceneConfig';
import { getProceduralTextureSet } from '../materials/proceduralTextures';
import { scrollState } from '../hooks/useScrollStore';
import {
  HERO_IMAGE_SOURCES,
  loadThreeTextureWithFallback,
} from '../utils/imageFallback';
import { scheduleScrollRefresh } from '../utils/scrollRefresh';

const LOUVRE_COUNT = 7;
const LOUVRE_INDICES = Array.from({ length: LOUVRE_COUNT }, (_, i) => i);

class HdrErrorBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

function createBeveledLouvreGeometry(
  width: number,
  height: number,
  depth: number
): THREE.ExtrudeGeometry {
  const hw = width / 2;
  const hh = height / 2;
  const shape = new THREE.Shape();
  shape.moveTo(-hw, -hh);
  shape.lineTo(hw, -hh);
  shape.lineTo(hw, hh);
  shape.lineTo(-hw, hh);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.008,
    bevelSize: 0.008,
    bevelSegments: 2,
  });
  geo.center();
  return geo;
}

function ApertureLouvreRig() {
  const { gl, scene, camera, viewport, size } = useThree();
  const louvreGroupRefs = useRef<(THREE.Group | null)[]>([]);
  const louvreAnglesRef = useRef<number[]>(new Array(LOUVRE_COUNT).fill(0));
  const sunLightRef = useRef<THREE.DirectionalLight>(null);
  const moonLightRef = useRef<THREE.DirectionalLight>(null);
  const coveLightRef = useRef<THREE.PointLight>(null);
  const currentHourRef = useRef(heroScrollState.sunHour);
  const currentScrollRef = useRef(0);
  const mouseUvRef = useRef(new THREE.Vector2(0.5, 0.5));
  const photoTexRef = useRef<THREE.Texture | null>(null);
  const backTargetVec = useMemo(() => new THREE.Vector3(0, 0, -0.45), []);
  const louvreTargetVec = useMemo(() => new THREE.Vector3(0, 0, 0.25), []);

  const hdrFrameRef = useRef<SolarHdrFrame>({
    phase: 'day',
    arcProgress: 0.35,
    sunIntensity: 1.4,
    moonIntensity: 0.0,
    coveIntensity: 0.0,
    sunPosition: [2, 5, 3],
    moonPosition: [-2, 4, 3],
    envRotationY: -0.5,
    envRotationX: 0.05,
    envIntensity: 1.0,
    exposure: 1.0,
    tintColor: new THREE.Color('#FFF7EB'),
    moonColor: new THREE.Color('#B8C9E8'),
    louvreAngle: -0.25,
    elevationDeg: 38,
    kelvin: 5200,
    isMoonActive: false,
  });

  const flutedTex = useMemo(() => getProceduralTextureSet('fluted', 1.5, 1), []);

  const sharedGlassGeo = useMemo(
    () => createBeveledLouvreGeometry(0.46, 3.6, 0.024),
    []
  );
  const sharedBrassStileGeo = useMemo(
    () => new THREE.BoxGeometry(0.018, 3.62, 0.038),
    []
  );
  const sharedBackdropGeo = useMemo(
    () => new THREE.PlaneGeometry(1, 1, 20, 14),
    []
  );

  const backdropMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      vertexShader: apertureVert,
      fragmentShader: apertureFrag,
      transparent: true,
      uniforms: {
        uTexture: { value: null },
        uHasTexture: { value: 0.0 },
        uPlaneAspect: { value: 1.5 },
        uImageAspect: { value: 1.5 },
        uArcProgress: { value: 0.35 },
        uSunIntensity: { value: 1.4 },
        uMoonIntensity: { value: 0.0 },
        uSunColor: { value: new THREE.Color('#FFF7EB') },
        uMoonColor: { value: new THREE.Color('#B8C9E8') },
        uMouse: { value: new THREE.Vector2(0.5, 0.5) },
        uScrollOpen: { value: 0.0 },
        uTime: { value: 0.0 },
      },
    });
  }, []);

  const louvreMaterials = useMemo(() => {
    const glass = new THREE.MeshPhysicalMaterial({
      color: '#F7F8F6',
      transmission: 0.9,
      transparent: true,
      opacity: 1.0,
      thickness: 0.28,
      ior: 1.51,
      roughness: 0.08,
      metalness: 0.0,
      bumpMap: flutedTex.bumpMap,
      bumpScale: 0.018,
      attenuationColor: new THREE.Color('#F2ECE2'),
      attenuationDistance: 1.8,
      envMapIntensity: 1.35,
    });

    const brassStile = new THREE.MeshStandardMaterial({
      color: '#B8925A',
      roughness: 0.24,
      metalness: 0.92,
      envMapIntensity: 1.3,
    });

    return { glass, brassStile };
  }, [flutedTex]);

  useEffect(() => {
    const cancelLoad = loadThreeTextureWithFallback(
      HERO_IMAGE_SOURCES,
      (tex) => {
        photoTexRef.current?.dispose();
        photoTexRef.current = tex;
        const img = tex.image as { width?: number; height?: number } | undefined;
        if (img && img.width && img.height) {
          backdropMaterial.uniforms.uImageAspect.value = img.width / img.height;
        }
        backdropMaterial.uniforms.uTexture.value = tex;
        backdropMaterial.uniforms.uHasTexture.value = 1.0;
      },
      scheduleScrollRefresh
    );

    return () => {
      cancelLoad();
      photoTexRef.current?.dispose();
      photoTexRef.current = null;
      sharedGlassGeo.dispose();
      sharedBrassStileGeo.dispose();
      sharedBackdropGeo.dispose();
      backdropMaterial.dispose();
      louvreMaterials.glass.dispose();
      louvreMaterials.brassStile.dispose();
    };
  }, [sharedGlassGeo, sharedBrassStileGeo, sharedBackdropGeo, backdropMaterial, louvreMaterials]);

  useFrame((state, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    const targetHour = heroScrollState.sunHour;
    const targetScroll = THREE.MathUtils.clamp(heroScrollState.openProgress, 0, 1);
    currentHourRef.current = THREE.MathUtils.damp(
      currentHourRef.current,
      targetHour,
      6.5,
      dt
    );
    currentScrollRef.current = THREE.MathUtils.damp(
      currentScrollRef.current,
      targetScroll,
      8.0,
      dt
    );
    if (targetScroll === 0 && currentScrollRef.current < 0.0008) {
      currentScrollRef.current = 0;
    }

    const hdr = computeSolarHdrFrame(
      currentHourRef.current,
      hdrFrameRef.current
    );
    const scrollOpen = currentScrollRef.current;

    const px = scrollState.pointerX;
    const py = scrollState.pointerY;

    scene.environmentRotation.set(
      hdr.envRotationX + py * 0.12,
      hdr.envRotationY + px * 0.18,
      0
    );
    scene.environmentIntensity = THREE.MathUtils.damp(
      scene.environmentIntensity || hdr.envIntensity,
      hdr.envIntensity,
      6,
      dt
    );
    gl.toneMappingExposure = THREE.MathUtils.damp(
      gl.toneMappingExposure,
      hdr.exposure,
      6,
      dt
    );

    if (sunLightRef.current) {
      sunLightRef.current.position.set(
        hdr.sunPosition[0],
        hdr.sunPosition[1],
        hdr.sunPosition[2]
      );
      sunLightRef.current.color.copy(hdr.tintColor);
      sunLightRef.current.intensity = THREE.MathUtils.damp(
        sunLightRef.current.intensity,
        hdr.sunIntensity,
        6.5,
        dt
      );
      sunLightRef.current.visible = sunLightRef.current.intensity > 0.004;
    }

    if (moonLightRef.current) {
      moonLightRef.current.position.set(
        hdr.moonPosition[0],
        hdr.moonPosition[1],
        hdr.moonPosition[2]
      );
      moonLightRef.current.color.copy(hdr.moonColor);
      moonLightRef.current.intensity = THREE.MathUtils.damp(
        moonLightRef.current.intensity,
        hdr.moonIntensity,
        6.5,
        dt
      );
      moonLightRef.current.visible = moonLightRef.current.intensity > 0.004;
    }

    if (coveLightRef.current) {
      coveLightRef.current.intensity = THREE.MathUtils.damp(
        coveLightRef.current.intensity,
        hdr.coveIntensity,
        6.5,
        dt
      );
      coveLightRef.current.visible = coveLightRef.current.intensity > 0.004;
    }

    louvreMaterials.glass.attenuationColor
      .set(hdr.isMoonActive ? '#B8C9E8' : '#F2ECE2')
      .lerp(hdr.isMoonActive ? hdr.moonColor : hdr.tintColor, 0.45);
    louvreMaterials.brassStile.color
      .set('#B8925A')
      .lerp(hdr.isMoonActive ? hdr.moonColor : hdr.tintColor, 0.18);

    const targetUvX = THREE.MathUtils.clamp(px * 0.5 + 0.5, 0.05, 0.95);
    const targetUvY = THREE.MathUtils.clamp(py * 0.5 + 0.5, 0.05, 0.95);
    mouseUvRef.current.x = THREE.MathUtils.damp(
      mouseUvRef.current.x,
      targetUvX,
      7.5,
      dt
    );
    mouseUvRef.current.y = THREE.MathUtils.damp(
      mouseUvRef.current.y,
      targetUvY,
      7.5,
      dt
    );

    backdropMaterial.uniforms.uPlaneAspect.value =
      size.width / Math.max(size.height, 1);
    backdropMaterial.uniforms.uArcProgress.value = hdr.arcProgress;
    backdropMaterial.uniforms.uSunIntensity.value = hdr.sunIntensity;
    backdropMaterial.uniforms.uMoonIntensity.value = hdr.moonIntensity;
    backdropMaterial.uniforms.uSunColor.value.copy(hdr.tintColor);
    backdropMaterial.uniforms.uMoonColor.value.copy(hdr.moonColor);
    backdropMaterial.uniforms.uMouse.value.copy(mouseUvRef.current);
    backdropMaterial.uniforms.uScrollOpen.value = scrollOpen;
    backdropMaterial.uniforms.uTime.value = state.clock.elapsedTime;

    const vpLouvre = viewport.getCurrentViewport(camera, louvreTargetVec);
    const span = Math.min(vpLouvre.width * 0.86, 5.2);
    const step = span / (LOUVRE_COUNT - 1);
    const cursorX = px * (span * 0.55);

    const distances = LOUVRE_INDICES.map((idx) => {
      const lx = -span / 2 + idx * step;
      return { idx, lx, dist: Math.abs(lx - cursorX) };
    }).sort((a, b) => a.dist - b.dist);

    const nearestA = distances[0]?.idx ?? -1;
    const nearestB = distances[1]?.idx ?? -1;

    for (let i = 0; i < LOUVRE_COUNT; i++) {
      const grp = louvreGroupRefs.current[i];
      if (!grp) continue;

      const baseX = -span / 2 + i * step;
      let partAngle = 0;
      let partSlide = 0;

      if (i === nearestA || i === nearestB) {
        const sign = baseX >= cursorX ? 1 : -1;
        const prox = 1 - THREE.MathUtils.clamp(Math.abs(baseX - cursorX) / 1.4, 0, 1);
        partAngle = sign * 0.34 * prox * (1 - scrollOpen);
        partSlide = sign * 0.08 * prox * (1 - scrollOpen);
      }

      const openAngle = Math.PI * 0.44;
      const targetAngle = THREE.MathUtils.lerp(
        hdr.louvreAngle + partAngle,
        openAngle,
        scrollOpen
      );

      louvreAnglesRef.current[i] = THREE.MathUtils.damp(
        louvreAnglesRef.current[i],
        targetAngle,
        7.0,
        dt
      );

      grp.position.x = THREE.MathUtils.damp(grp.position.x, baseX + partSlide, 7.0, dt);
      grp.rotation.y = louvreAnglesRef.current[i];
    }
  });

  const vpBack = viewport.getCurrentViewport(camera, backTargetVec);
  const vpLouvre = viewport.getCurrentViewport(camera, louvreTargetVec);
  const planeW = vpBack.width * 1.06;
  const planeH = vpBack.height * 1.06;
  const louvreScaleY = Math.max(1, (vpLouvre.height * 1.06) / 3.6);

  return (
    <>
      <HdrErrorBoundary>
        <Suspense fallback={null}>
          <Environment files={HDR_ENV_PATH} frames={1} />
        </Suspense>
      </HdrErrorBoundary>

      <directionalLight ref={sunLightRef} position={[2, 5, 3]} intensity={1.4} />

      <directionalLight
        ref={moonLightRef}
        position={[-2, 4, 3]}
        intensity={0}
        color="#B8C9E8"
        visible={false}
      />

      <pointLight
        ref={coveLightRef}
        position={[0, 1.35, 0.9]}
        intensity={0}
        distance={8}
        decay={1.6}
        color="#E3A472"
        visible={false}
      />

      <mesh
        position={[0, 0, -0.45]}
        scale={[planeW, planeH, 1]}
        geometry={sharedBackdropGeo}
        material={backdropMaterial}
      />

      <group position={[0, 0, 0.25]} scale={[1, louvreScaleY, 1]}>
        {LOUVRE_INDICES.map((idx) => (
          <group
            key={idx}
            ref={(el) => {
              louvreGroupRefs.current[idx] = el;
            }}
          >
            <mesh
              geometry={sharedGlassGeo}
              material={louvreMaterials.glass}
            />
            <mesh
              position={[0.23, 0, 0]}
              geometry={sharedBrassStileGeo}
              material={louvreMaterials.brassStile}
            />
          </group>
        ))}
      </group>
    </>
  );
}

export function HeroWebGLCanvas({ isInView }: { isInView: boolean }) {
  return (
    <div className="pointer-events-none absolute inset-0 z-10 w-full h-full">
      <Canvas
        className="w-full h-full block"
        frameloop={isInView ? 'always' : 'never'}
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 4.4], fov: 36, near: 0.1, far: 25 }}
        gl={{
          alpha: true,
          antialias: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.0,
          powerPreference: 'high-performance',
        }}
      >
        <ApertureLouvreRig />
      </Canvas>
    </div>
  );
}
