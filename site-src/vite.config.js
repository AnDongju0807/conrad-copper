import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { rmSync } from 'node:fs'
import { resolve } from 'node:path'

const root = import.meta.dirname

// The build is written straight into the repository root, because GitHub Pages
// serves this repository from the root of main with no build step.
// Only index.html and assets/build/ are produced; everything else at the root
// (assets/images, classic/, README) is left alone.
export default defineConfig({
  base: './',
  publicDir: false,
  plugins: [
    react(),
    {
      name: 'clean-build-dir',
      apply: 'build',
      buildStart() { rmSync(resolve(root, '../assets/build'), { recursive: true, force: true }) },
    },
  ],
  resolve: {
    // react-three-fiber imports the whole 'three' namespace. Point it at the
    // WebGPU build so the page ships one copy of three.js instead of two.
    alias: [{ find: /^three$/, replacement: 'three/webgpu' }],
  },
  build: {
    outDir: '..',
    emptyOutDir: false,
    assetsDir: 'assets/build',
    target: 'es2022',
    chunkSizeWarningLimit: 1600,
  },
})
