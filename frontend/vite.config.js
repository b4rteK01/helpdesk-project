import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // Proxy: przekierowanie /login i /tickets do backendu (port 3000)
    // Pozwala uniknąć problemów CORS podczas developmentu
    proxy: {
      '/login': {
        target: 'http://localhost:3000',
        changeOrigin: true,
      },
      '/tickets': {
        target: 'http://localhost:3000',
        changeOrigin: true,
      },
    },
  },
})
