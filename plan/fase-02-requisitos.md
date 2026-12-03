# Fase 2: Ingeniería de Requisitos y Regla Figma

- **Proyecto:** Proyecto 6 — Sistema de Inventario para Pequeña Empresa
- **Programa:** ADSO Ficha 3310115 — SENA CDMC
- **Instructora:** Paula Abad
- **Caso de negocio:** *Ferretería El Constructor*
- **Estado:** Completada (`[x]`)
- **Fecha de ejecución:** 2026-12-03

---

## 1. Contraste de Campos Exactos entre los 5 HTML de Figma y el Alcance React

Antes de redactar los requisitos funcionales se contrastaron los campos visibles en `figma_html/` frente a las necesidades operativas de los 13 componentes React (implementables 100 % con `useState` en `App.jsx`, `props` unidireccionales, eventos, `.map()`, `.filter()`, `.reduce()` y datos semilla en `src/data/productos.js`):

| Prototipo HTML (`figma_html/`) | Campos / Controles observados en HTML | Adaptación / Complemento para React (13 componentes) |
| :--- | :--- | :--- |
| `dashboard-inventario.html` | `Producto` (nombre + SKU), `Categoría`, `Precio` (COP), `Stock`, `Stock mín.`, `Estado` (`Disponible`, `Stock bajo`, `Agotado`), `Acciones` (`Editar`, `Eliminar`). 4 tarjetas KPI (`Total de productos`, `Disponibles`, `Stock bajo`, `Agotados`), banner de reposición, buscador, selector de 9 categorías, 4 chips de estado y paginación. | Se añade columna/cálculo de **Valor total** (`precio * stockActual`) en `ProductoTabla.jsx`, botones de **ajuste rápido (`-1` / `+1`)** y botón para abrir `ModalAjusteStock.jsx`, botón **Restaurar datos de ejemplo** en `Inicio.jsx` / `Hero.jsx`, y cálculo dinámico en vivo con `.filter()` y `.reduce()`. |
| `formulario-producto.html` | `Nombre del producto *` (`nombre`), `Código / SKU *` (`sku`), `Categoría *` (`categoria`, 9 opciones), `Descripción` (`descripcion`, opcional), `Cantidad disponible *` (`stockActual`), `Stock mínimo *` (`stockMinimo`), `Unidad de medida` (`unidad`), `Precio de compra` (`precioCompra`, opcional, `$`), `Precio de venta *` (`precioUnitario`, `$`). | `ProductoForm.jsx` opera como **formulario modal controlado** (reutilizable para crear y editar), cuyo estado y validaciones administra `App.jsx`, validando campos obligatorios, **unicidad de SKU** (insensible a mayúsculas/espacios, excluyendo el ítem en edición), precios `>= 0` y cantidades enteras `>= 0`. |
| `modal-ajuste-stock.html` | Muestra `nombre`, `sku`, `Stock actual`, `Tipo de movimiento *` (`Entrada (Compra)`, `Salida (Merma/Dañado)`, `Ajuste manual`), `Cantidad *` (`min="1"`), `Nota / Referencia` (`motivo`, opcional, máx. 80 caracteres). | `ModalAjusteStock.jsx` impide cualquier salida o ajuste que deje `stockNuevo < 0`, actualiza el producto en `App.jsx` y agrega el registro correspondiente al arreglo de movimientos de `Kardex.jsx`. |
| `modal-eliminar-producto.html` | Diálogo `role="alertdialog"`, ícono `!`, texto de confirmación irreversible con nombre en negrita, botones `Cancelar` y `Eliminar`. | `ModalEliminarProducto.jsx` recibe el producto seleccionado por `props` y ejecuta la eliminación inmutable vía `.filter()` en `App.jsx`. |
| `kardex-movimientos.html` | Filtros (`Buscar` por producto/SKU/responsable, `Fecha`, `Tipo de movimiento`: `Todos`, `Entradas`, `Salidas`, `Ajustes/Mermas`), tabla de 6 columnas (`Fecha y hora`, `Producto`, `Tipo`, `Cantidad`, `Responsable`, `Stock final`), badges `+ Entrada`, `Salida`, `- Merma`. | `Kardex.jsx` consume el arreglo de movimientos almacenado en `useState` de `App.jsx` usando la estructura normalizada `{ id, fecha, sku, productoNombre, tipo, cantidad, stockAnterior, stockNuevo, motivo }` (y responsable opcional por defecto `"Administrador"`). |

---

## 2. Historias de Usuario y Criterios de Aceptación Verificables

### HU-01: Listado de productos y valorización en tabla
**Como** administrador de *Ferretería El Constructor*,  
**quiero** visualizar el listado completo de productos con sus datos clave y valorización,  
**para** conocer de un vistazo existencias, precios y estado de cada referencia.

**Criterios de aceptación:**
1. `ProductoTabla.jsx` renderiza mediante `.map()` cada producto recibido por `props` desde `App.jsx` -> `Inicio.jsx`.
2. Cada fila muestra: **SKU**, **Nombre**, **Categoría**, **Precio unitario en COP** (formateado con `$` y separador de miles, ej. `$34.500`), **Cantidad disponible**, **Stock mínimo**, **Valor total por ítem** (`precio * stockActual` en COP) y **Badge de estado** (`Disponible`, `Stock Bajo` o `Agotado`).
3. Los colores semánticos coinciden con Figma: verde (`Disponible`), ámbar (`Stock Bajo`) y rojo (`Agotado`).
4. Si la lista filtrada está vacía, la tabla muestra un estado vacío claro con opción para limpiar filtros.

---

### HU-02: Búsqueda en tiempo real y filtrado combinado
**Como** vendedor o bodeguero,  
**quiero** buscar productos por nombre o SKU y combinar filtros de categoría y estado,  
**para** localizar cualquier artículo en segundos sin recargar la página.

**Criterios de aceptación:**
1. `BuscadorFiltro.jsx` incluye un campo de texto controlado que filtra en tiempo real (sin botón de enviar, insensible a mayúsculas/minúsculas y espacios extremos) por `nombre` o `sku`.
2. Incluye un selector (`<select>`) con `"Todas las categorías"` y las 9 categorías oficiales de `figma_html/dashboard-inventario.html` (`Abrasivos`, `Eléctricos`, `Fijaciones`, `Herramientas eléctricas`, `Herramientas manuales`, `Materiales de construcción`, `Medición`, `Pinturas`, `Seguridad industrial`).
3. Incluye 4 chips de estado con contadores dinámicos: `Todos`, `Disponible`, `Stock Bajo`, `Agotado`.
4. Los tres filtros (texto + categoría + estado) actúan en conjunto mediante `.filter()` encadenado sobre el estado de `App.jsx`.

---

### HU-03: Registro y edición de productos mediante formulario modal controlado
**Como** encargado de inventario,  
**quiero** registrar nuevos productos y editar los existentes desde un formulario modal validado,  
**para** mantener el catálogo actualizado sin datos inconsistentes.

**Criterios de aceptación:**
1. Al pulsar `+ Nuevo producto` o `Editar` en una fila, `App.jsx` abre `ProductoForm.jsx` en modo modal controlado (cerrable con `Cancelar` o botón de cierre).
2. Todos los inputs reciben su valor y eventos por `props`; `App.jsx` mantiene con `useState` los campos `nombre`, `sku`, `categoria`, `descripcion`, `stockActual`, `stockMinimo`, `unidad`, `precioCompra` y `precioUnitario`.
3. Validaciones obligatorias antes de guardar:
   - `nombre`, `sku`, `categoria`, `stockActual`, `stockMinimo` y `precioUnitario` son obligatorios.
   - El `sku` debe ser único en el catálogo (comparación normalizada `trim().toUpperCase()`, permitiendo conservar su propio SKU al editar).
   - `stockActual >= 0`, `stockMinimo >= 0`, `precio >= 0` y `precioCompra >= 0` (si se diligencia).
4. Cuando hay errores, se muestran mensajes descriptivos bajo cada campo inválido con atributos de accesibilidad (`aria-invalid="true"`, `role="alert"`).
5. Al guardar un producto nuevo, se añade al inicio o final de la lista en `App.jsx` y puede registrar movimiento inicial en `Kardex` si `stockActual > 0`.

---

### HU-04: Ajuste rápido (`-1` / `+1`), modal de ajuste de stock y registro en Kardex
**Como** operador de bodega,  
**quiero** ajustar el stock de forma rápida (`-1` / `+1`) o mediante un modal con tipo y motivo,  
**para** reflejar ventas, compras, mermas o conteos físicos con trazabilidad en el Kardex.

**Criterios de aceptación:**
1. Cada fila de `ProductoTabla.jsx` ofrece botones de ajuste rápido **`-1`** y **`+1`**, además del botón **`Ajustar`** que abre `ModalAjusteStock.jsx`.
2. El botón `-1` está deshabilitado (`disabled`) o bloqueado cuando `stockActual === 0`, impidiendo en todo momento que el stock sea negativo.
3. `ModalAjusteStock.jsx` muestra nombre, SKU y stock actual, y solicita:
   - `tipo`: `"Entrada"` (`Entrada (Compra)`), `"Salida"` (`Salida (Merma/Dañado)`), o `"Ajuste"` (`Ajuste manual`).
   - `cantidad`: entero `>= 1`.
   - `motivo`: texto descriptivo opcional (máx. 80 caracteres; si se omite, se asigna un motivo estándar según el tipo, ej. `"Ajuste rápido +1"` o `"Entrada de inventario"`).
4. En `Salida` o `Ajuste` negativo, si `cantidad > stockActual`, el modal muestra error y bloquea la confirmación para evitar `stockNuevo < 0`.
5. Todo ajuste válido (tanto `-1`/`+1` como desde `ModalAjusteStock.jsx`) actualiza `stockActual` del producto y agrega un nuevo objeto al inicio del historial en `Kardex.jsx`.

---

### HU-05: Eliminación segura de productos
**Como** administrador,  
**quiero** confirmar antes de eliminar un producto del catálogo,  
**para** evitar borrados accidentales de referencias activas.

**Criterios de aceptación:**
1. Al pulsar `Eliminar` en `ProductoTabla.jsx`, `App.jsx` abre `ModalEliminarProducto.jsx` (`role="alertdialog"`, `aria-modal="true"`).
2. El modal muestra el nombre exacto del producto a eliminar y advierte que la acción no se puede deshacer.
3. `Cancelar` cierra el modal sin modificar el estado; `Eliminar` remueve el producto del arreglo en `App.jsx` usando `.filter()` y cierra el modal.

---

### HU-06: Alertas automáticas, vista `Alertas.jsx`, KPIs y restauración de datos semilla
**Como** dueño de *Ferretería El Constructor*,  
**quiero** recibir alertas automáticas de stock bajo o agotado, consultar métricas globales y poder restaurar los datos de ejemplo,  
**para** priorizar compras de reposición y realizar demostraciones limpias del sistema.

**Criterios de aceptación:**
1. El estado de cada producto se calcula automáticamente en tiempo real (sin duplicar estado redundante):
   - `stockActual === 0` $\rightarrow$ **`Agotado`**
   - `stockActual > 0 && stockActual <= stockMinimo` $\rightarrow$ **`Stock Bajo`**
   - `stockActual > stockMinimo` $\rightarrow$ **`Disponible`**
2. `Inicio.jsx` muestra tarjetas KPI calculadas con `.reduce()` / `.filter()`: total de productos, disponibles, stock bajo, agotados y valor total del inventario.
3. Cuando existen productos con `Stock Bajo` o `Agotado`, se muestra el banner de alerta con acceso directo a la vista `Alertas.jsx` (`"Ver productos por reponer"`).
4. `Alertas.jsx` lista cada producto crítico mediante `AlertaItem.jsx`, mostrando unidades faltantes para alcanzar el `stockMinimo` y un botón directo para abrir `ModalAjusteStock.jsx` y reponer stock.
5. Existe un botón **"Restaurar datos de ejemplo"** que restablece los arreglos de productos y movimientos Kardex a la semilla inicial de `src/data/productos.js` y limpia los filtros activos.

---

## 3. Fórmulas Exactas de Negocio y Estructura de Datos

### 3.1 Fórmula de Estado del Producto
Dado un producto `p`:
```text
Si p.stockActual === 0                      -> estado = "Agotado"
Si p.stockActual > 0 && p.stockActual <= p.stockMinimo -> estado = "Stock Bajo"
Si p.stockActual > p.stockMinimo            -> estado = "Disponible"
```

### 3.2 Fórmula de Valorización por Ítem e Inventario
```text
valorTotalItem(p) = Number(p.precioUnitario) * Number(p.stockActual)

valorTotalInventario = productos.reduce(
  (acum, p) => acum + Number(p.precioUnitario) * Number(p.stockActual),
  0
)
```

### 3.3 Fórmulas de Tarjetas KPI y Contadores de Chips
```text
totalProductos    = productos.length
totalUnidades     = productos.reduce((acc, p) => acc + p.stockActual, 0)
disponiblesCount  = productos.filter((p) => p.stockActual > p.stockMinimo).length
stockBajoCount    = productos.filter((p) => p.stockActual > 0 && p.stockActual <= p.stockMinimo).length
agotadosCount     = productos.filter((p) => p.stockActual === 0).length
alertasCount      = stockBajoCount + agotadosCount
```

### 3.4 Fórmula de Déficit de Reposición (`AlertaItem.jsx`)
```text
unidadesFaltantes = Math.max(0, p.stockMinimo - p.stockActual)
// Para Agotado (0 vs mín 20) -> faltan 20 (o al menos llegar a stockMinimo + 1 para volver a Disponible)
```

### 3.5 Estructura Oficial del Objeto de Movimiento Kardex
Cada movimiento almacenado en el estado `movimientos` de `App.jsx` y mostrado en `Kardex.jsx` debe cumplir exactamente esta estructura:

```js
{
  id: "mov-001",                 // String único (ej. `mov-${Date.now()}` o secuencial)
  fecha: "2026-10-26 09:12",     // String legible o ISO corto para filtro por fecha y orden cronológico
  sku: "MAT-0101",               // Código SKU del producto afectado
  productoNombre: "Cemento gris 50 kg", // Nombre del producto en el momento del movimiento
  tipo: "Salida",                // "Entrada" | "Salida" | "Ajuste" (o "Merma")
  cantidad: 12,                  // Entero positivo de unidades movidas
  stockAnterior: 12,             // Stock antes del movimiento (>= 0)
  stockNuevo: 0,                 // Stock resultante después del movimiento (>= 0)
  motivo: "Venta mostrador"      // String con la referencia o razón del ajuste
}
```

**Reglas de transición de stock en ajuste:**
- Si `tipo === "Entrada"`: `stockNuevo = stockAnterior + cantidad`.
- Si `tipo === "Salida"` (incluye merma/dañado o `-1`): `stockNuevo = stockAnterior - cantidad` (solo permitido si `stockNuevo >= 0`).
- Si `tipo === "Ajuste"`: si se ingresa un delta positivo o un nuevo conteo, siempre debe garantizar `stockNuevo >= 0`.

---

## 4. Restricciones de Implementación (Verificación de Viabilidad)
Todas las historias (`HU-01` a `HU-06`) y fórmulas anteriores se implementarán sin excepciones usando:
- **Vite + React** en JavaScript puro (`.jsx` / `.js`).
- **Tailwind CSS** + **`lucide-react`**.
- Estado exclusivo con **`useState`** en `App.jsx` y **`props` unidireccionales**.
- Operadores declarativos: **`.map()`**, **`.filter()`**, **`.reduce()`** y datos semilla en **`src/data/productos.js`**.
- **Cero** TypeScript, `useEffect`, `useReducer`, `useContext`, `useRef`, `localStorage`, `fetch` o `react-router-dom`.

---

## Checklist de Subida a Figma
*(Página destino en Figma: **`02 - Requisitos y Arquitectura Info`**)*

- [ ] Subir tabla/mapa visual de las **6 Historias de Usuario (`HU-01` a `HU-06`)** con sus criterios de aceptación resumidos.
- [ ] Subir diagrama de **Arquitectura de Información** mostrando las 3 vistas (`Inicio`, `Alertas`, `Kardex`), el formulario modal (`ProductoForm`) y los 2 modales (`ModalAjusteStock`, `ModalEliminarProducto`).
- [ ] Subir mapa de **Flujo Unidireccional de Datos (`App.jsx` -> 12 componentes hijos)** indicando dónde vive `useState` y qué `props` bajan.
- [ ] Documentar visualmente las **3 reglas de estado (`Disponible`, `Stock Bajo`, `Agotado`)** con sus badges de color (`#DCFCE7/#15803D`, `#FEF3C7/#92400E`, `#FEE2E2/#B91C1C`) y fórmulas KPI.
- [ ] Incluir el **Diccionario de Campos** contrastado de producto y objeto **Kardex** (`id`, `fecha`, `sku`, `productoNombre`, `tipo`, `cantidad`, `stockAnterior`, `stockNuevo`, `motivo`).
