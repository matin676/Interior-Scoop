import { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { useGpuTierDetection } from './hooks/useGpuTier';
import { useStudioStore } from './hooks/useScrollStore';
import { disposeProceduralTextureCache } from './materials/proceduralTextures';
import {
  SmoothScrollProvider,
  useSmoothScroll,
} from './components/SmoothScrollProvider';
import { HeroScreenLoader } from './components/HeroScreenLoader';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { StatsStrip } from './components/StatsStrip';
import { AboutSection } from './components/AboutSection';
import { WhatWeDoSection } from './components/WhatWeDoSection';
import { SpatialWalkthroughGallery } from './components/SpatialWalkthroughGallery';
import { ProcessSection } from './components/ProcessSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { CalloutBanner } from './components/CalloutBanner';
import { ContactSection } from './components/ContactSection';
import { FooterSection } from './components/FooterSection';
import { BackToTopButton } from './components/BackToTopButton';

const ProjectCaseStudyModal = lazy(() =>
  import('./components/ProjectCaseStudyModal').then((m) => ({
    default: m.ProjectCaseStudyModal,
  }))
);

const NotFoundPage = lazy(() =>
  import('./components/NotFoundPage').then((m) => ({
    default: m.NotFoundPage,
  }))
);

function getAppBasePath(): string {
  const raw = import.meta.env.BASE_URL ?? '/';
  if (raw.startsWith('/')) {
    return raw.endsWith('/') ? raw : `${raw}/`;
  }
  if (typeof window !== 'undefined') {
    const p = window.location.pathname;
    if (p === '/Interior-Scoop' || p.startsWith('/Interior-Scoop/')) {
      return '/Interior-Scoop/';
    }
  }
  return '/';
}

function isKnownHomePath(pathname: string): boolean {
  const base = getAppBasePath();
  const baseNoSlash = base === '/' ? '' : base.slice(0, -1);
  return (
    pathname === '/' ||
    pathname === '/index.html' ||
    pathname === '' ||
    pathname === '/Interior-Scoop' ||
    pathname === '/Interior-Scoop/' ||
    pathname === '/Interior-Scoop/index.html' ||
    pathname === base ||
    pathname === baseNoSlash ||
    pathname === `${base}index.html`
  );
}

function PendingHashScroller({
  pendingHash,
  onConsumed,
}: {
  pendingHash: string | null;
  onConsumed: () => void;
}) {
  const { scrollTo } = useSmoothScroll();
  const triggerEnquiryFocus = useStudioStore((s) => s.triggerEnquiryFocus);

  useEffect(() => {
    if (!pendingHash) return;
    const timer = globalThis.setTimeout(() => {
      if (pendingHash === '#contact') {
        triggerEnquiryFocus();
      }
      scrollTo(pendingHash, pendingHash);
      onConsumed();
    }, 120);
    return () => globalThis.clearTimeout(timer);
  }, [pendingHash, scrollTo, triggerEnquiryFocus, onConsumed]);

  return null;
}

export default function App() {
  useGpuTierDetection();
  const activeProjectId = useStudioStore((s) => s.activeProjectId);
  const setLoaderActive = useStudioStore((s) => s.setLoaderActive);

  const [pathname, setPathname] = useState<string>(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/'
  );
  const [pendingHash, setPendingHash] = useState<string | null>(null);
  const [skipLoader, setSkipLoader] = useState<boolean>(
    () => !isKnownHomePath(pathname)
  );

  const isHomeRoute = isKnownHomePath(pathname);

  useEffect(() => {
    if (!isHomeRoute) {
      setLoaderActive(false);
    }
  }, [isHomeRoute, setLoaderActive]);

  useEffect(() => {
    const onPopState = () => {
      setPathname(window.location.pathname);
    };
    window.addEventListener('popstate', onPopState);
    return () => {
      window.removeEventListener('popstate', onPopState);
      disposeProceduralTextureCache();
    };
  }, []);

  const handleNavigateHome = useCallback(
    (hash?: string) => {
      const base = getAppBasePath();
      const targetUrl = hash ? `${base}${hash}` : base;
      window.history.pushState(null, '', targetUrl);
      setSkipLoader(true);
      setLoaderActive(false);
      setPathname(base);
      setPendingHash(hash ?? '#hero');
    },
    [setLoaderActive]
  );

  if (!isHomeRoute) {
    return (
      <Suspense fallback={null}>
        <NotFoundPage onNavigateHome={handleNavigateHome} />
      </Suspense>
    );
  }

  return (
    <SmoothScrollProvider>
      <PendingHashScroller
        pendingHash={pendingHash}
        onConsumed={() => setPendingHash(null)}
      />
      <div className="min-h-screen bg-[#FAF7F2] text-[#1C1B19]">
        {!skipLoader && <HeroScreenLoader />}
        <Navbar />
        <main>
          <HeroSection />
          <StatsStrip />
          <AboutSection />
          <WhatWeDoSection />
          <SpatialWalkthroughGallery />
          <ProcessSection />
          <TestimonialsSection />
          <CalloutBanner />
          <ContactSection />
        </main>
        <FooterSection />
        <BackToTopButton />
        {activeProjectId && (
          <Suspense fallback={null}>
            <ProjectCaseStudyModal />
          </Suspense>
        )}
      </div>
    </SmoothScrollProvider>
  );
}
