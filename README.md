<div align="center">

<img src="docs/banner.svg" alt="Sistema de Inventario — Ferretería El Constructor" width="100%" />

<br />

**Registra productos de ferretería, controla las existencias y consulta los cambios de inventario desde un solo lugar.**

<p>
  <img src="https://img.shields.io/badge/React-19.1.0-162B4D?style=flat-square&logo=react&logoColor=white" alt="React 19.1.0" />
  <img src="https://img.shields.io/badge/Vite-7.3.8-1E293B?style=flat-square&logo=vite&logoColor=white" alt="Vite 7.3.8" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4.1.7-0F766E?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4.1.7" />
  <img src="https://img.shields.io/badge/Lucide_React-0.511.0-475569?style=flat-square" alt="Lucide React" />
</p>

<p>
  <a href="https://0xdiego-dev.github.io/sistema-inventario-adso/">
    <img src="https://img.shields.io/badge/Abrir_aplicaci%C3%B3n-GitHub_Pages-0F766E?style=for-the-badge&logo=githubpages&logoColor=white" alt="Abrir aplicación desplegada en GitHub Pages" />
  </a>
</p>

<p>
  <a href="#pantallas">Pantallas</a> ·
  <a href="#reglas-principales">Reglas principales</a> ·
  <a href="#glosario">Glosario</a> ·
  <a href="#ejecutar-en-tu-equipo">Ejecutar en tu equipo</a> ·
  <a href="#tecnologías">Tecnologías</a>
</p>

</div>

---

## Pantallas

| Pantalla | Qué puedes hacer |
| :--- | :--- |
| **Portada** | Ver un resumen del inventario y entrar al catálogo o a las alertas. |
| **Inventario** | Buscar y filtrar productos, revisar sus precios y existencias, y crear, editar o eliminar artículos. |
| **Alertas** | Encontrar productos agotados o con pocas unidades y abrir su reposición. |
| **Kardex** | Consultar cuándo entraron, salieron o se ajustaron productos, junto con el motivo del cambio. |
| **Guía de exposición** | Repasar las funciones principales al presentar el proyecto. |

### Datos de ejemplo

La aplicación inicia con 30 productos y un historial de movimientos de ejemplo. Los cambios que hagas se guardan solo mientras la página está abierta; al recargarla, vuelven los datos iniciales. No se conecta a una base de datos.

## Reglas principales

- Cada producto debe tener un código único.
- El sistema no permite retirar más unidades de las que hay disponibles.
- Los cambios de existencias quedan anotados en el Kardex.
- Los productos agotados o por debajo de su mínimo aparecen en Alertas.

## Glosario

| Término | Significado |
| :--- | :--- |
| **Kardex** | Historial de entradas, salidas y otros cambios en las existencias. |
| **SKU** | Código único que sirve para identificar un producto. |
| **KPI** | Cifra resumen, por ejemplo, el total de productos o unidades. |
| **CRUD** | Acciones para crear, consultar, modificar y eliminar productos. |
| **Node.js** | Programa necesario para ejecutar el proyecto en tu equipo. |
| **npm** | Herramienta que viene con Node.js e instala lo que el proyecto necesita. |

## Ejecutar en tu equipo

Necesitas Node.js **22.12 o posterior**. Luego sigue estos pasos desde una terminal abierta en la carpeta del proyecto:

1. Instala las herramientas necesarias:
   ```bash
   npm install
   ```
2. Inicia la aplicación:
   ```bash
   npm run dev
   ```
3. Abre en el navegador la dirección que aparece en la terminal, normalmente `http://localhost:5173/`.

Para preparar la versión que se publica, ejecuta `npm run build`. Para verla en tu equipo, ejecuta después `npm run preview`.

## Tecnologías

El proyecto usa React y JavaScript para las pantallas, Tailwind CSS para su apariencia, Lucide React para los iconos y Vite para iniciar y preparar la aplicación.

## Proyecto formativo

Proyecto 6 del programa Tecnólogo en Análisis y Desarrollo de Software (ADSO), Grupo/Ficha 3310115 — SENA Complejo Sur.
