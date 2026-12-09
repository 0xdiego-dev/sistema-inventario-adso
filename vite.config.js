
import { defineConfig } from 'vite'

import react from '@vitejs/plugin-react'

import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  // Ajusta las rutas para que la aplicación cargue en el equipo y en GitHub Pages.
  base:
    process.env.GITHUB_ACTIONS === 'true'
      ? '/sistema-inventario-adso/'
      : '/',

  plugins: [react(), tailwindcss()],
})
