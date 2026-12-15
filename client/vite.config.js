import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  // One .env.local at the repo root, shared by the client, the API and the DB scripts.
  envDir: '..',
  // Only the Realtime URL reaches the browser; NEON_REALTIME_SECRET stays server-side.
  envPrefix: ['VITE_', 'NEON_REALTIME_URL'],
  plugins: [react(), tailwindcss()],
  server: {
    port: 5180,
    strictPort: true,
    watch: {
      ignored: ['**/.taste-skill/**', '**/dist/**'],
    },
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:3001',
      },
    },
  },
})
