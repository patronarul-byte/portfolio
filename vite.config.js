import { defineConfig } from 'vite'

export default defineConfig({
  // relative base so the production build in dist/ works when opened
  // directly from the filesystem or hosted in a sub-directory
  base: './',
  build: {
    outDir: 'dist',
    assetsInlineLimit: 0
  },
  server: {
    port: 3000,
    open: true
  }
})
