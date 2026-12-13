import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const env = (
  globalThis as { process?: { env?: Record<string, string | undefined> } }
).process?.env;
const isGitHubActions = env?.GITHUB_ACTIONS === 'true';
const repoBase = isGitHubActions ? '/Interior-Scoop/' : './';
const appBuildId = env?.GITHUB_SHA
  ? env.GITHUB_SHA.slice(0, 7)
  : String(Date.now());

function githubPagesHtmlPlugin(baseUrl: string, buildId: string): Plugin {
  const normalizedBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  const encodedBuild = encodeURIComponent(buildId);

  return {
    name: 'interior-scoop-github-pages-html',
    transformIndexHtml(html) {
      let next = html
        .replaceAll(
          'href="./favicon.svg"',
          `href="${normalizedBase}favicon.svg?v=${encodedBuild}"`
        )
        .replaceAll(
          'href="/favicon.svg"',
          `href="${normalizedBase}favicon.svg?v=${encodedBuild}"`
        )
        .replaceAll('href="./llms.txt"', `href="${normalizedBase}llms.txt"`)
        .replaceAll('href="/llms.txt"', `href="${normalizedBase}llms.txt"`);

      if (!next.includes('name="app-build"')) {
        next = next.replace(
          '<meta name="viewport" content="width=device-width, initial-scale=1.0" />',
          `<meta name="viewport" content="width=device-width, initial-scale=1.0" />\n  <meta name="app-build" content="${buildId}" />`
        );
      }
      return next;
    },
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'version.json',
        source: JSON.stringify({ build: buildId }),
      });
    },
  };
}

export default defineConfig({
  base: repoBase,
  define: {
    __APP_BUILD_ID__: JSON.stringify(appBuildId),
  },
  plugins: [react(), tailwindcss(), githubPagesHtmlPlugin(repoBase, appBuildId)],
  assetsInclude: ['**/*.vert', '**/*.frag', '**/*.glsl'],
  build: {
    chunkSizeWarningLimit: 900,
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-react': ['react', 'react-dom', 'zustand'],
          'vendor-three': ['three', '@react-three/fiber', '@react-three/drei'],
          'vendor-motion': ['gsap', 'lenis'],
          'vendor-icons': ['lucide-react'],
        },
      },
    },
  },
});
