# Reporte de Pruebas y Calidad — Sistema de Inventario

Registro de verificación ejecutado sobre la aplicación **Ferretería El Constructor** (`sistema-inventario-adso`).

---

## Resumen de Resultados

| Nivel de Prueba | Herramienta | Alcance | Resultado |
| :--- | :--- | :--- | :--- |
| **Compilación** | Vite (`npm run build`) | Bundling de producción (`dist/`) | **Aprobado** (`3.07s`) |
| **Pruebas Unitarias** | Vitest (`jsdom`) | Lógica de estados, KPIs y catálogo de 30 productos | **3 / 3 aprobadas** |
| **Pruebas de Integración** | Vitest + React Testing Library | Filtros, paginación, validaciones y flujo Kardex | **3 / 3 aprobadas** |
| **Pruebas E2E y Responsive** | Playwright (Chromium) | `1280×800`, `768×800`, `390×844`, scroll `sticky`, tooltip y consola | **3 / 3 aprobadas** (`5.8s`) |

---

## Detalle por Nivel

### 1. Pruebas Unitarias (`3 passed`)
- `calcularEstadoProducto`: validación exacta de estados `Agotado` (`0`), `Stock Bajo` (`<= stockMinimo`) y `Disponible` (`> stockMinimo`).
- `calcularKpisInventario`: conteo total de referencias, unidades acumuladas y valorización en COP.
- `PRODUCTOS_INICIALES`: verificación de **30 productos** con `id` y `sku` únicos, categorías válidas y precios/stocks `>= 0`.

### 2. Pruebas de Integración (`3 passed`)
- **Búsqueda y paginación:** avance a página `2` y reinicio automático a página `1` al filtrar en `BuscadorFiltro`.
- **Validaciones de negocio:** bloqueo de SKU duplicado (`HER-0027`) en `ProductoForm` y rechazo de salida superior al stock disponible en `ModalAjusteStock`.
- **Flujo conectado Portada → Alertas → Kardex:** reposición de stock en producto crítico (`Cemento gris 50 kg`) y verificación del nuevo movimiento registrado en `Kardex`.

### 3. Pruebas E2E y Responsive (`3 passed`)
- **Viewports probados:** Desktop (`1280×800`), Tablet (`768×800`) y Mobile (`390×844`) sobre `http://localhost:5173/`.
- **Barra horizontal `sticky`:** verificación de desbordamiento y sincronización de `scrollLeft` con la tabla en resoluciones `< 980px`.
- **Tooltip de pie de página:** hover sobre el botón de libro en `Footer` mostrando `"Guía de exposición"`.
- **Consola del navegador:** `0` errores de consola y `0` excepciones no controladas.
