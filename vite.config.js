
// Importa la función para configurar Vite.
import { defineConfig } from 'vite'

// Importa el complemento para trabajar con React.
import react from '@vitejs/plugin-react'

// Importa el complemento de Tailwind CSS para Vite.
import tailwindcss from '@tailwindcss/vite'

// Configuración principal del proyecto.
export default defineConfig({

  // Define la ruta base según el entorno de ejecución.
  // En GitHub Pages utiliza la ruta del repositorio.
  // En local utiliza la ruta principal (/).
  base:
    process.env.GITHUB_ACTIONS === 'true'
      ? '/sistema-inventario-adso/'
      : '/',

  // Registra los complementos utilizados por el proyecto.
  plugins: [react(), tailwindcss()],
})
