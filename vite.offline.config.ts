import path from 'node:path'
import { readFileSync } from 'node:fs'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

/**
 * Offline build: a folder whose index.html opens with a double click (file://), with no server.
 * Browsers refuse module scripts from file://, so the whole app is bundled into one classic
 * (IIFE) script, every path is relative, and there is no service worker.
 * Build with: npm run build:offline
 */
function classicScript(): Plugin {
  return {
    name: 'circuit-lab-classic-script',
    apply: 'build',
    enforce: 'post',
    transformIndexHtml(html) {
      return html
        .replace(/<script type="module" crossorigin src="([^"]+)"><\/script>/g, '<script defer src="$1"></script>')
        .replace(/<link rel="stylesheet" crossorigin /g, '<link rel="stylesheet" ')
        .replace(/<link rel="modulepreload"[^>]*>/g, '')
        .replace(/<link rel="manifest"[^>]*>/g, '')
    },
  }
}

const VERSION = JSON.parse(readFileSync(path.resolve(import.meta.dirname, 'package.json'), 'utf8')).version as string

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss(), classicScript()],
  define: {
    __APP_VERSION__: JSON.stringify(VERSION),
  },
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
  build: {
    outDir: 'dist-offline',
    emptyOutDir: true,
    modulePreload: false,
    chunkSizeWarningLimit: 6000,
    reportCompressedSize: false,
    rolldownOptions: {
      output: {
        format: 'iife',
        codeSplitting: false,
        entryFileNames: 'assets/app.js',
        assetFileNames: 'assets/[name][extname]',
      },
    },
  },
})
