import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig, type Plugin } from 'vite';
import tailwindcss from '@tailwindcss/vite';
import { viteSingleFile } from 'vite-plugin-singlefile';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function emitStandaloneRootAndDist(): Plugin {
  return {
    name: 'emit-standalone-root-and-dist',
    apply: 'build',
    closeBundle() {
      const builtHtml = path.resolve(__dirname, 'dist/src/template.html');
      const distIndex = path.resolve(__dirname, 'dist/index.html');
      const rootIndex = path.resolve(__dirname, 'index.html');
      if (!fs.existsSync(builtHtml)) return;

      let html = fs.readFileSync(builtHtml, 'utf-8');
      // Clean non-standard attributes emitted by singlefile inliner
      html = html.replace(/<style[^>]*>/g, '<style>');

      // Extract the inline module bundle and move it to the very end of <body>
      // as a classic IIFE script so CSS paints first and the full DOM already exists
      // on GitHub Pages, Telegram WebView (iOS/Android/Desktop), and local file://.
      let inlineCode = '';
      html = html.replace(
        /<script type="module"[^>]*>([\s\S]*?)<\/script>/,
        (_match, code: string) => {
          inlineCode = code;
          return '';
        }
      );

      if (inlineCode) {
        // Guard against any literal </script> inside bundled strings
        const safeCode = inlineCode.replace(/<\/script>/gi, '<\\/script>');
        const scriptTag = `\n  <script>(function(){"use strict";\n${safeCode}\n})();</script>\n</body>`;
        html = html.replace(/<\/body>/i, () => scriptTag);
      }

      fs.writeFileSync(distIndex, html, 'utf-8');
      fs.writeFileSync(rootIndex, html, 'utf-8');
      fs.rmSync(path.resolve(__dirname, 'dist/src'), { recursive: true, force: true });
    },
  };
}

export default defineConfig(({ command }) => ({
  base: './',
  plugins: [
    tailwindcss(),
    ...(command === 'build' ? [viteSingleFile(), emitStandaloneRootAndDist()] : []),
  ],
  build: {
    target: 'es2018',
    minify: 'esbuild',
    cssMinify: true,
    modulePreload: false,
    rollupOptions: {
      input: path.resolve(__dirname, 'src/template.html'),
    },
  },
  server: {
    port: 3000,
    host: '0.0.0.0',
    hmr: false,
  },
  preview: {
    port: 3000,
    host: '0.0.0.0',
  },
}));
