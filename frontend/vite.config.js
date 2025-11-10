import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',   // listen on all available network interfaces
    port: 3000,
    watch: {
      usePolling: true // needed for Docker/WSL file changes
    }
  },
})
