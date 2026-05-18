import { defineConfig } from 'vite';
import { readFileSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));

/** Replaces <!-- include: ./path/to/fragment.html --> with actual file content. */
function htmlAssemblePlugin() {
  const INCLUDE_RE = /<!--\s*include:\s*(.+?)\s*-->/g;

  return {
    name: 'html-assemble',
    transformIndexHtml(html) {
      return html.replace(INCLUDE_RE, (_, filePath) => {
        const fullPath = resolve(__dirname, filePath.trim());
        try {
          return readFileSync(fullPath, 'utf-8');
        } catch (e) {
          console.warn(`[html-assemble] Cannot include "${filePath}": ${e.message}`);
          return `<!-- missing: ${filePath} -->`;
        }
      });
    },
  };
}

export default defineConfig({
  plugins: [htmlAssemblePlugin()],
  base: process.env.NODE_ENV === 'production' ? '/vite-page/' : '/',
  server: {
    port: 8080,
  },
  build: {
    outDir: 'dist',
    rollupOptions: {
      output: {
        manualChunks: {
          core: ['./src/core/main.js'],
        },
      },
    },
  },
});
