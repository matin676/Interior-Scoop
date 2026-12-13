import { create } from 'zustand';
import type { ProjectEnquiryType, ServiceKey } from '../data/projects';

/**
 * Mutable ref-backed telemetry read directly inside R3F `useFrame` loops.
 * Zero React re-renders during scroll, pointer movement, or solar scrubbing.
 */
export const scrollState = {
  velocity: 0,
  smoothedVelocity: 0,
  progress: 0,
  scrollY: 0,
  pointerX: 0, // normalized -1..1
  pointerY: 0, // normalized -1..1
};

export interface OriginRect {
  top: number;
  left: number;
  width: number;
  height: number;
}

interface StudioStore {
  prefersReducedMotion: boolean;
  webglAvailable: boolean;
  heroImageReady: boolean;
  heroSceneReady: boolean;
  loaderActive: boolean;
  activeService: ServiceKey;
  selectedSwatchId: string;
  selectedEnquiryType: ProjectEnquiryType;
  enquiryFocusSignal: number;
  activeProjectId: string | null;
  activeProjectRect: OriginRect | null;
  setPrefersReducedMotion: (reduced: boolean) => void;
  setWebglAvailable: (available: boolean) => void;
  setHeroImageReady: () => void;
  setHeroSceneReady: () => void;
  setLoaderActive: (active: boolean) => void;
  setActiveService: (service: ServiceKey) => void;
  setSelectedSwatchId: (id: string) => void;
  setSelectedEnquiryType: (type: ProjectEnquiryType) => void;
  triggerEnquiryFocus: (type?: ProjectEnquiryType) => void;
  openProjectModal: (projectId: string, rect?: OriginRect | null) => void;
  closeProjectModal: () => void;
}

export const useStudioStore = create<StudioStore>((set) => ({
  prefersReducedMotion: false,
  webglAvailable: true,
  heroImageReady: false,
  heroSceneReady: false,
  loaderActive: true,
  activeService: 'living',
  selectedSwatchId: 'sw-travertine',
  selectedEnquiryType: 'Full Home Interior',
  enquiryFocusSignal: 0,
  activeProjectId: null,
  activeProjectRect: null,

  setPrefersReducedMotion: (reduced) => set({ prefersReducedMotion: reduced }),

  setWebglAvailable: (available) => set({ webglAvailable: available }),

  setHeroImageReady: () => set({ heroImageReady: true }),

  setHeroSceneReady: () => set({ heroSceneReady: true }),

  setLoaderActive: (active) => set({ loaderActive: active }),

  setActiveService: (service) => set({ activeService: service }),

  setSelectedSwatchId: (id) => set({ selectedSwatchId: id }),

  setSelectedEnquiryType: (type) => set({ selectedEnquiryType: type }),

  triggerEnquiryFocus: (type) =>
    set((state) => ({
      selectedEnquiryType: type ?? state.selectedEnquiryType,
      enquiryFocusSignal: state.enquiryFocusSignal + 1,
    })),

  openProjectModal: (projectId, rect = null) =>
    set({ activeProjectId: projectId, activeProjectRect: rect }),

  closeProjectModal: () =>
    set({ activeProjectId: null, activeProjectRect: null }),
}));
