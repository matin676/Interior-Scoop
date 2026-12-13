import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const env = (
  globalThis as { process?: { env?: Record<string, string | undefined> } }
).process?.env;
const isGitHubActions = env?.GITHUB_ACTIONS === 'true';
const repoBase = isGitHubActions ? '/Interior-Scoop/' : '/';

function githubPagesHtmlPlugin(baseUrl: string): Plugin {
  return {
    name: 'interior-scoop-github-pages-html',
    transformIndexHtml(html) {
      return html
        .replace('href="/favicon.svg"', `href="${baseUrl}favicon.svg"`)
        .replace('href="/favicon.svg"', `href="${baseUrl}favicon.svg"`)
        .replace('href="/llms.txt"', `href="${baseUrl}llms.txt"`);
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
