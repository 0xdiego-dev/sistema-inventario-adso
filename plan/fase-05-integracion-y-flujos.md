# Fase 5: Integración de Flujos (CRUD, Alertas, Kardex y Modales)

- **Proyecto:** Proyecto 6 — Sistema de Inventario para Pequeña Empresa (ADSO Ficha 3310115 — SENA CDMC)
- **Estado:** Completada (`[x]`)
- **Resultados QA responsive:** [`plan/fase-05-qa.md`](./fase-05-qa.md)
- **Precondición:** Fase 4 (`plan/fase-04-implementacion-core.md`) completada.

---

## 1. Objetivo de la Fase
Conectar de extremo a extremo todos los flujos de negocio en `App.jsx` para que cada acción del usuario actualice el inventario, los KPIs, las alertas de reposición y el historial Kardex de manera coherente e instantánea.

## 2. Alcance y Entregables Esperados
- Flujo completo **Crear producto** (`+ Nuevo producto` -> `ProductoForm` con validaciones -> actualización de tabla, KPIs y registro inicial opcional en Kardex).
- Flujo completo **Editar producto** (`Editar` en `ProductoTabla` -> `ProductoForm` precargado -> actualización reactiva).
- Flujo completo **Ajustar stock** (`ModalAjusteStock` con `Entrada (Compra)`, `Salida (Merma/Dañado)`, `Ajuste manual` -> validación de stock no negativo -> actualización de existencias y creación automática de movimiento en `Kardex`).
- Flujo completo **Eliminar producto** (`Eliminar` -> `ModalEliminarProducto` -> remoción segura).
- Flujo completo **Alertas y Filtros** (clic en `"Ver productos por reponer"`, chips de estado, búsqueda por texto/SKU, selector de categoría y filtros de `Kardex`).

## 3. Checklist de Ejecución (Completado en Fase 5)
- [x] Conectar navegación condicional entre `Inicio`, `Alertas`, `Kardex` y `ProductoForm`.
- [x] Integrar CRUD de productos y validaciones de formulario (incluyendo cantidad negativa y campos `*`).
- [x] Integrar `ModalAjusteStock` con generación automática de entradas en el Kardex.
- [x] Integrar `ModalEliminarProducto` con cierre y confirmación segura.
- [x] Verificar consistencia numérica en KPIs, contadores de chips, alertas y paginación.
- [x] Actualizar `PLAN.md` marcando Fase 5 `[x]` y registrar relevo hacia Fase 6.

## 4. Restricciones Técnicas Aplicables
- Mantener flujo 100 % unidireccional de `props` desde `App.jsx` y uso exclusivo de `useState`.
- Cero llamadas a `localStorage`, `sessionStorage`, `fetch`, `useEffect` o `react-router-dom`.

## 5. Criterios de Salida y Relevo
- Todos los flujos de usuario funcionan sin errores en consola y están listos para auditoría y pruebas en la **Fase 6**.

---

## Checklist de Subida a Figma
*(Página destino en Figma: **`05 - Prototipo Interactivo`**)*

- [ ] Conectar prototipo navegable entre `Inicio`, `Alertas` y `Kardex` desde `Navbar` y banner de reposición.
- [ ] Conectar flujos modales: `+ Nuevo producto` / `Editar` -> `ProductoForm`, `Ajustar` -> `ModalAjusteStock`, `Eliminar` -> `ModalEliminarProducto`.
- [ ] Validar consistencia visual de los estados actualizados tras cada interacción.
