# Documentación del archivo package-lock.json

## Descripción general
El archivo `package-lock.json` registra las dependencias y versiones exactas utilizadas en el proyecto `sistema-inventario-adso`. Su función es garantizar que las instalaciones del proyecto mantengan las mismas versiones de los paquetes.

## Estructura del archivo

- **name:** nombre del proyecto.
- **version:** versión actual del proyecto.
- **lockfileVersion:** versión del formato del archivo de bloqueo.
- **requires:** indica si el proyecto requiere dependencias.
- **packages:** contiene la información de los paquetes instalados.

## Dependencias principales

### dependencies
Contiene las librerías necesarias para el funcionamiento de la aplicación:

- **react:** permite construir interfaces de usuario.
- **react-dom:** permite mostrar los componentes de React en el navegador.
- **lucide-react:** proporciona iconos para la interfaz.

### devDependencies
Contiene las herramientas utilizadas durante el desarrollo:

- **@tailwindcss/vite:** integra Tailwind CSS con Vite.
- **@vitejs/plugin-react:** permite trabajar con React dentro de Vite.
- **tailwindcss:** facilita la aplicación de estilos en la interfaz.

## Importancia
Este archivo permite mantener organizadas las dependencias del proyecto y facilita su instalación en otros equipos, conservando las versiones registradas.

## Comando relacionado
`npm ci`: instala las dependencias utilizando las versiones registradas en el archivo.
