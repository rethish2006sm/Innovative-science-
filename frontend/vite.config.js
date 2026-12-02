import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import fs from 'node:fs'
import path from 'node:path'

const appLogoPath = path.resolve('src/assets/logo.svg')

const appLogoAsset = () => ({
  name: 'app-logo-asset',
  configureServer(server) {
    server.middlewares.use('/assets/logo.svg', (_request, response) => {
      response.setHeader('Content-Type', 'image/svg+xml')
      response.end(fs.readFileSync(appLogoPath))
    })
  },
  generateBundle() {
    this.emitFile({
      type: 'asset',
      fileName: 'assets/logo.svg',
      source: fs.readFileSync(appLogoPath),
    })
  },
})

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), appLogoAsset()],
  server: {
    headers: {
      'Cross-Origin-Opener-Policy': 'same-origin-allow-popups',
    },
  },
  preview: {
    headers: {
      'Cross-Origin-Opener-Policy': 'same-origin-allow-popups',
    },
  },
})
