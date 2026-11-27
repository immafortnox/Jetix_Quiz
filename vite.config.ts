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
      // Convert inline module script (zero external imports) to classic IIFE script
      // so it works identically on GitHub Pages, Telegram WebView, and local file://
      html = html.replace(
        /<script type="module"[^>]*>([\s\S]*?)<\/script>/,
        (_match, code: string) => `<script>(function(){"use strict";\n${code}\n})();</script>`
      );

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
