import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    modulePreload: {
      // Never preload lazy desktop 3D chunks on mobile or reduced-motion sessions
      resolveDependencies: (_filename, deps) =>
        deps.filter(dep => !dep.includes('three-vendor') && !dep.includes('WorldScene3D'))
    },
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
          'motion-vendor': ['framer-motion', 'gsap', 'lenis'],
          'three-vendor': ['three']
        }
      }
    }
  }
})
