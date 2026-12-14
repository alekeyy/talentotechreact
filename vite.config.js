import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/talentotechreact/',
  build: {
    rolldownOptions: {
      output: {
        // Separamos las librerías grandes en archivos propios: se descargan en paralelo
        // y el navegador las mantiene en caché aunque cambie el código de la app
        codeSplitting: {
          groups: [
            { name: 'firebase-firestore', test: /node_modules[\\/]@?firebase[\\/]firestore/ },
            { name: 'firebase-auth', test: /node_modules[\\/]@?firebase[\\/]auth/ },
            { name: 'firebase-core', test: /node_modules[\\/]@?firebase[\\/]/ },
            { name: 'react', test: /node_modules[\\/](react|react-dom|react-router|react-router-dom|scheduler)[\\/]/ },
          ],
        },
      },
    },
  },
})
