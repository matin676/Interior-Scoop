import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';
import { AppErrorBoundary } from './components/AppErrorBoundary';
import { resolvePublicAsset } from './config/sceneConfig';

function reloadOnceForBuild(targetBuild: string): void {
  try {
    const key = `interior_scoop_reloaded_${targetBuild}`;
    if (window.sessionStorage.getItem(key)) return;
    window.sessionStorage.setItem(key, '1');
  } catch {
    // Ignore storage access errors in private browsing modes
  }
  window.location.reload();
}

function initCacheFreshnessGuard(): void {
  if (typeof window === 'undefined') return;

  // Unregister any lingering legacy service workers so fresh deploys serve immediately
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker
      .getRegistrations()
      .then((regs) => {
        regs.forEach((reg) => {
          void reg.unregister();
        });
      })
      .catch(() => {});
  }

  // Automatic one-time recovery when Vite fails to preload an old hashed chunk
  window.addEventListener('vite:preloadError', (event) => {
    event.preventDefault();
    reloadOnceForBuild(__APP_BUILD_ID__);
  });

  // Guard against failed dynamic script/CSS chunk fetches after a fresh deployment
  window.addEventListener(
    'error',
    (event) => {
      const target = event.target as HTMLElement | null;
      const isChunkAsset =
        target instanceof HTMLScriptElement ||
        (target instanceof HTMLLinkElement && target.rel === 'stylesheet');
      const errMsg =
        event instanceof ErrorEvent ? event.message ?? '' : '';
      const isModuleMismatch =
        /ChunkLoadError|Failed to fetch dynamically imported module|Importing a module script failed/i.test(
          errMsg
        );

      if (isChunkAsset || isModuleMismatch) {
        reloadOnceForBuild(__APP_BUILD_ID__);
      }
    },
    true
  );

  // Check lightweight version.json on bfcache restore or long-idle tab refocus
  if (import.meta.env.PROD) {
    let lastCheckedAt = Date.now();

    const checkForNewDeployment = async () => {
      try {
        const versionUrl = resolvePublicAsset(
          'version.json',
          String(Date.now())
        );
        const res = await fetch(versionUrl, { cache: 'no-store' });
        if (!res.ok) return;
        const data = (await res.json()) as { build?: string };
        if (data?.build && data.build !== __APP_BUILD_ID__) {
          reloadOnceForBuild(data.build);
        }
      } catch {
        // Ignore transient offline/network errors
      }
    };

    window.addEventListener('pageshow', (event) => {
      if (event.persisted) {
        void checkForNewDeployment();
      }
    });

    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState !== 'visible') return;
      const now = Date.now();
      if (now - lastCheckedAt < 60_000) return;
      lastCheckedAt = now;
      void checkForNewDeployment();
    });
  }
}

initCacheFreshnessGuard();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppErrorBoundary>
      <App />
    </AppErrorBoundary>
  </StrictMode>
);
