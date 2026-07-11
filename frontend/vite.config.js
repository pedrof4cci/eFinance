import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/auth':     'http://localhost:8080',
      '/expense':  'http://localhost:8080',
      '/deposits': 'http://localhost:8080',
      '/type':     'http://localhost:8080',
      '/economias':'http://localhost:8080',
    }
  }
})
