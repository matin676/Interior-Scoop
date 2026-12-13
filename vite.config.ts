import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const env = (
  globalThis as { process?: { env?: Record<string, string | undefined> } }
).process?.env;
const isGitHubActions = env?.GITHUB_ACTIONS === 'true';
const repoBase = isGitHubActions ? '/Interior-Scoop/' : './';

function githubPagesHtmlPlugin(baseUrl: string): Plugin {
  const normalizedBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;

  return {
    name: 'interior-scoop-github-pages-html',
    transformIndexHtml(html) {
      return html
        .replaceAll('href="./favicon.svg"', `href="${normalizedBase}favicon.svg"`)
        .replaceAll('href="/favicon.svg"', `href="${normalizedBase}favicon.svg"`)
        .replaceAll('href="./llms.txt"', `href="${normalizedBase}llms.txt"`)
        .replaceAll('href="/llms.txt"', `href="${normalizedBase}llms.txt"`);
    },
  };
}

export default defineConfig({
  base: repoBase,
  plugins: [react(), tailwindcss(), githubPagesHtmlPlugin(repoBase)],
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
