import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

/**
 * China mainland builds: bundle is self-contained (no Google Fonts/CDN).
 * To document a BootCDN mirror for optional runtime script tags, set in `.env.production.cn`:
 *   VITE_PUBLIC_CDN_BASE=https://cdn.bootcdn.net/ajax/libs
 * and read `import.meta.env.VITE_PUBLIC_CDN_BASE` only if you add external scripts (not used by default).
 */
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/framer-motion')) return 'motion'
        },
      },
    },
  },
})
