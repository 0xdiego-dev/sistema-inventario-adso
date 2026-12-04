# Fase 5: QA Funcional y Responsive

- **Proyecto:** Proyecto 6 — Sistema de Inventario para Pequeña Empresa (ADSO Ficha 3310115 — SENA CDMC)
- **Estado:** Completada (`[x]`)
- **Rama:** `fix/qa-y-responsive`
- **Fecha de ejecución:** 2026-12-03

## Alcance

Validación funcional de SKU, stock negativo, reposición rápida y trazabilidad; revisión de encabezado, tarjetas KPI, filtros, tablas y modales en viewports de 375 px y 768 px. Se preservaron el diseño existente, Tailwind CSS y el estado unidireccional de React.

## Resultados responsive

Las mediciones se realizaron con viewports de 375 × 667 px y 768 × 900 px. En ambos tamaños el ancho desplazable del documento coincidió con su ancho visible, sin desbordamiento horizontal de página.

| Área | 375 px | 768 px | Resultado |
| --- | --- | --- | --- |
| Encabezado y navegación | La marca, acción principal y navegación se distribuyen en filas sin salir del viewport. | Navegación dentro del ancho visible. | Sin desbordamiento horizontal. |
| Tarjetas KPI | Una columna. | Dos columnas. | Conservan legibilidad y jerarquía. |
| Barra de filtros | Campos apilados y chips con ajuste de línea. | Campos y filtros se acomodan en el contenedor. | Sin desbordamiento de página. |
| Tabla de productos | El contenido ancho se desplaza dentro de `overflow-x-auto`. | El contenido ancho se desplaza dentro de `overflow-x-auto`. | La tabla no ensancha el documento. |
| Tabla Kardex | El historial se desplaza dentro de su contenedor. | El historial se desplaza dentro de su contenedor. | Sin desbordamiento de página. |
| Formulario de producto | El overlay permite desplazarse hasta las acciones del formulario. | El overlay permite desplazarse y el diálogo permanece dentro del ancho. | Contenido y acciones accesibles. |
| Ajuste de stock | Con un error de validación, el diálogo limita su altura a 635 px y desplaza internamente sus 708 px de contenido. | Diálogo de 480 × 564 px, sin desbordamiento. | Se agregó altura máxima y `overflow-y-auto`. |
| Confirmación de eliminación | Diálogo de 328 × 290 px; cuenta además con desplazamiento interno si su contenido crece. | Dentro del ancho disponible. | Sin recorte de acciones. |
| Alertas | Una columna. | Dos columnas. | Tarjetas y acciones de reposición disponibles. |

## Casos funcionales ejecutados

| Caso | Resultado |
| --- | --- |
| Crear con SKU existente escrito en minúsculas (`mat-0101`) | Rechazado como duplicado; el error identifica el SKU normalizado `MAT-0101`. |
| Crear producto con stock `-1` | Rechazado con “La cantidad no puede ser negativa”; el producto no aparece en la tabla. |
| Descontar una unidad de un producto con stock `0` | Rechazado con mensaje de validación; el stock permanece en `0`. |
| Reponer desde Alertas un producto agotado | Stock aumenta de `0` a `1` y el producto pasa a “Stock Bajo”. |
| Revisar la reposición en Kardex | Se registra una entrada `+1`, stock anterior `0`, stock final `1`, responsable y motivo. |
| Restaurar semilla después de las pruebas | La vista vuelve a 12 productos y 10 movimientos iniciales. |

## Verificaciones técnicas

- `npm run build`: correcto (Vite 7.3.8).
- Build con `GITHUB_ACTIONS=true`: correcto; `dist/index.html` genera recursos bajo `/sistema-inventario-adso/assets/` para GitHub Pages.
- Consola del navegador: sin errores durante las pruebas.
- Búsqueda estática en `src/`: sin `useEffect`, `useContext`, `useRef`, `useReducer`, `createContext`, `localStorage`, `sessionStorage`, `fetch`, `react-router-dom`, `console.error` ni `console.warn`.
- Archivos TypeScript (`.ts` / `.tsx`) bajo `src/`: ninguno.
- `git diff --check`: correcto.

## Ajustes realizados y relevo

- Se limitó la altura máxima y se habilitó el desplazamiento vertical interno en los modales de ajuste y eliminación para evitar recortes en viewports bajos.
- No se modificaron tokens, colores, tipografías ni la estructura visual general.
- La Fase 5 queda cerrada. La auditoría ampliada de accesibilidad, contraste y estados visuales sigue en el alcance de la Fase 6.

## Checklist de Subida a Figma

- [ ] Registrar las capturas responsive y de estados borde en `05 - Prototipo Interactivo`.
