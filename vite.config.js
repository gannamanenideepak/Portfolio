import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'gsap-vendor': ['gsap', 'gsap/ScrollTrigger'],
          'framer-vendor': ['framer-motion'],
          'lenis-vendor': ['lenis'],
          'lucide-vendor': ['lucide-react']
        }
      }
    }
  }
})
