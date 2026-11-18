import { Api } from './Api'

// Api.ts сгенерирован из swagger (npm run generate-api). baseURL '/' — тот же адрес, запросы /api проксирует Vite
export const api = new Api({ baseURL: '/' })

// Ссылки MinIO (http://localhost:9000/...) открываем через прокси /s3, чтобы не было CORS
export const s3 = (url: string) => url.replace('http://localhost:9000', '/s3')
