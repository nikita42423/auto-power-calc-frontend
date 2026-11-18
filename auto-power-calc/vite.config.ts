import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  server: {
    port: 3000,
    // Обратный прокси вместо CORS: браузер ходит только на localhost:3000
    proxy: {
      '/api': 'http://127.0.0.1:8000', // FastAPI
      '/static': 'http://127.0.0.1:8000', // картинка/видео по умолчанию бэкенда (/static/media/...)
      '/s3': { target: 'http://localhost:9000', rewrite: (path) => path.replace(/^\/s3/, '') }, // MinIO
    },
  },
  plugins: [react()],
})
