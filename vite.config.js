import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  // Repo is served from https://<user>.github.io/referbridge/
  base: '/referbridge/',
  plugins: [react()],
})
