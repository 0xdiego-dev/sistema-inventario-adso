# SPEC-03: Criterios de Aceptación (Gherkin Dado / Cuando / Entonces)

- **Proyecto:** Proyecto 6 — Sistema de Inventario (*Ferretería El Constructor*)
- **Estado:** Congelado para desarrollo paralelo y QA (Fases 4–6)

---

## Escenario 1: Creación de Producto (CRUD + Validación)
- **Dado** que el usuario está en `Inicio` y pulsa `+ Nuevo producto`,
- **Cuando** completa `nombre`, un `sku` no existente, `categoria`, `precioUnitario >= 0`, `stockActual >= 0` y `stockMinimo >= 0`, y pulsa `Guardar producto`,
- **Entonces** el producto se agrega a `productos` en `App.jsx`, se recalculan los KPIs y contadores de chips, se cierra `ProductoForm` y se muestra un `toast` de éxito cerrable con `onClick`.

## Escenario 2: Bloqueo de SKU duplicado o valores negativos en `ProductoForm`
- **Dado** que el modal `ProductoForm` está abierto,
- **Cuando** el usuario intenta guardar un `sku` ya existente (en otro producto) o un valor negativo en `stockActual`, `stockMinimo` o `precioUnitario`,
- **Entonces** no se guarda el producto, los campos inválidos reciben `.form-input--error` y `aria-invalid="true"`, y se renderiza el mensaje de error con `role="alert"`.

## Escenario 3: Edición de Producto existente
- **Dado** que el usuario pulsa `Editar` en una fila de `ProductoTabla`,
- **Cuando** modifica campos en `ProductoForm` (manteniendo o cambiando su SKU sin duplicar otros) y confirma `Guardar producto`,
- **Entonces** el producto se actualiza en memoria mediante `.map()`, se actualiza su badge de estado según la fórmula oficial y se muestra `toast` de confirmación.

## Escenario 4: Filtrado en tiempo real combinado
- **Dado** que existen productos en las 3 categorías de estado (`Disponible`, `Stock Bajo`, `Agotado`),
- **Cuando** el usuario escribe un término en `BuscadorFiltro` (por nombre o SKU), selecciona una categoría y activa un chip de estado,
- **Entonces** `ProductoTabla` muestra únicamente los productos que cumplen las tres condiciones simultáneamente.

## Escenario 5: Ajuste rápido (`-1` / `+1`) y bloqueo de stock negativo
- **Dado** un producto con `stockActual === 0`,
- **Cuando** se visualiza en `ProductoTabla`,
- **Entonces** el botón `-1` permanece deshabilitado (`disabled`) y no permite llevar `stockActual` por debajo de `0`.
- **Cuando** un producto con `stockActual > 0` recibe clic en `-1` o `+1`,
- **Entonces** su stock cambia en `1` unidad y se registra automáticamente un movimiento en `Kardex` (`stockAnterior`, `stockNuevo`, `cantidad: 1`).

## Escenario 6: Ajuste mediante `ModalAjusteStock` y registro en Kardex
- **Dado** que el usuario abre `ModalAjusteStock` para un producto,
- **Cuando** selecciona `Salida`, ingresa una `cantidad` mayor que `stockActual` e intenta confirmar,
- **Entonces** el modal muestra un error y bloquea la operación.
- **Cuando** ingresa una `cantidad` válida (`>= 1` y resultante `>= 0`) y opcionalmente un `motivo`, y pulsa `Confirmar ajuste`,
- **Entonces** el stock del producto se actualiza en `App.jsx`, se inserta el nuevo movimiento en `movimientos` (`Kardex.jsx`) y se muestra un `toast`.

## Escenario 7: Eliminación segura con `ModalEliminarProducto`
- **Dado** que el usuario pulsa `Eliminar` en una fila de `ProductoTabla`,
- **Cuando** confirma en `ModalEliminarProducto` (`role="alertdialog"`),
- **Entonces** el producto se elimina de `productos` con `.filter()`, los KPIs se recalculan y se muestra un `toast`.

## Escenario 8: Vista de `Alertas` y Restauración de datos semilla
- **Dado** que hay productos con `stockActual === 0` o `stockActual <= stockMinimo`,
- **Cuando** el usuario navega a `Alertas` (desde `Navbar` o el banner de reposición),
- **Entonces** visualiza exclusivamente los productos críticos en `AlertaItem` con botón directo para `ModalAjusteStock`.
- **Cuando** pulsa `Restaurar datos de ejemplo`,
- **Entonces** `productos`, `movimientos` y filtros vuelven exactamente a la semilla inicial de `src/data/productos.js` y se muestra un `toast` informativo.
