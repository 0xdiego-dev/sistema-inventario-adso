# Acerca de `package-lock.json`

`package-lock.json` es un archivo que npm mantiene para que el proyecto instale las mismas versiones de sus herramientas en distintos equipos. No hace falta editarlo a mano: npm lo actualiza cuando cambian las dependencias.

## Herramientas del proyecto

- **React:** ayuda a construir las pantallas de la aplicación.
- **React DOM:** muestra esas pantallas en el navegador.
- **Lucide React:** ofrece los iconos que aparecen en la interfaz.
- **Tailwind CSS:** permite aplicar los estilos visuales.
- **Vite:** inicia la aplicación durante el desarrollo y prepara los archivos para publicarla.
- **Complemento de React para Vite:** permite que Vite prepare las pantallas hechas con React.
- **Complemento de Tailwind CSS para Vite:** conecta Tailwind CSS con Vite.

## Instalar las herramientas

Para instalar el proyecto por primera vez, ejecuta `npm install`. El comando `npm ci` también instala las versiones guardadas en este archivo y suele usarse en automatizaciones.
