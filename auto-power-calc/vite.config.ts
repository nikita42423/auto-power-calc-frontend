import react from '@vitejs/plugin-react'
import fs from 'node:fs'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

// HTTPS нужен для PWA при открытии по IP с телефона: mkcert create-ca && mkcert create-cert
const certPath = (name: string) => new URL(`./${name}`, import.meta.url)
const https = fs.existsSync(certPath('cert.key'))
  ? { key: fs.readFileSync(certPath('cert.key')), cert: fs.readFileSync(certPath('cert.crt')) }
  : undefined

// https://vite.dev/config/
export default defineConfig({
  server: {
    port: 3000,
    host: true, // слушать 0.0.0.0 — телефон открывает https://<IP ноутбука>:3000
    https,
    // Обратный прокси вместо CORS: браузер ходит только на localhost:3000
    proxy: {
      '/api': 'http://127.0.0.1:8000', // FastAPI
      '/static': 'http://127.0.0.1:8000', // картинка/видео по умолчанию бэкенда (/static/media/...)
      '/s3': { target: 'http://localhost:9000', rewrite: (path) => path.replace(/^\/s3/, '') }, // MinIO
    },
  },
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      devOptions: { enabled: true },
      manifest: {
        name: 'Auto power calc',
        short_name: 'AutoPowerCalc',
        description: 'Каталог автозвука с расчётом мощности',
        start_url: '/auto-power-calc-frontend/',
        display: 'standalone',
        background_color: '#b0c4de',
        theme_color: '#ED1D24',
        orientation: 'portrait-primary',
        icons: [
          { src: 'logo192.png', type: 'image/png', sizes: '192x192' },
          { src: 'logo512.png', type: 'image/png', sizes: '512x512' },
        ],
      },
    }),
  ],
  base: '/auto-power-calc-frontend/',
})
