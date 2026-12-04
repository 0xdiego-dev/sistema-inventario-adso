# Sistema de Inventario — Ferretería El Constructor

Aplicación web para administrar el inventario de una ferretería. Permite controlar productos y existencias, revisar alertas de reposición y consultar los movimientos del inventario. Los precios se manejan en pesos colombianos (COP).

**Despliegue:** [https://0xdiego-dev.github.io/sistema-inventario-adso/](https://0xdiego-dev.github.io/sistema-inventario-adso/)

## Funcionalidades

- Crear, consultar, editar y eliminar productos.
- Validar datos y SKU únicos, sin distinguir entre mayúsculas y minúsculas.
- Controlar entradas y salidas de stock, bloqueando operaciones que dejarían existencias negativas.
- Consultar el Kardex con la trazabilidad de los movimientos.
- Identificar productos con stock bajo o agotado y realizar reposiciones rápidas.
- Buscar y filtrar productos en tiempo real por nombre, SKU, categoría y estado.
- Restaurar el catálogo y los movimientos de datos semilla.

## Tecnologías

- React
- Vite
- JavaScript
- Tailwind CSS
- Lucide React

## Ejecución local

Requiere Node.js y npm instalados.

```bash
npm install
npm run dev
```

Vite mostrará en la terminal la dirección local para abrir la aplicación en el navegador. Para generar la compilación de producción:

```bash
npm run build
```

## Proyecto formativo

Proyecto 6 del programa Tecnólogo en Análisis y Desarrollo de Software (ADSO), Grupo/Ficha 3310115 — SENA Complejo Sur.
