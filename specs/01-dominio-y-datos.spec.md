# SPEC-01: Dominio, Esquemas de Datos y Fórmulas de Negocio

- **Proyecto:** Proyecto 6 — Sistema de Inventario (*Ferretería El Constructor*)
- **Estado:** Congelado para desarrollo paralelo (Fases 4–5)
- **Fuente:** `figma_html/` + `plan/fase-02-requisitos.md`

---

## 1. Esquema de `producto`

Cada elemento del arreglo `productos` (almacenado en `useState` dentro de `src/App.jsx` y sembrado desde `src/data/productos.js`) debe respetar exactamente esta estructura:

```js
{
  id: "prod-001",                      // String único (ej. "prod-001" o `prod-${Date.now()}`)
  sku: "HER-0027",                     // String único, mayúsculas (ej. "HER-0027")
  nombre: "Martillo de carpintero 16 oz", // String obligatorio
  categoria: "Herramientas manuales",  // String dentro de CATEGORIAS_PRODUCTO
  precioUnitario: 34500,               // Number >= 0 (pesos colombianos COP)
  stockActual: 3,                      // Number entero >= 0
  stockMinimo: 10                      // Number entero >= 0
}
```

### Catálogo de Categorías Oficiales (`CATEGORIAS_PRODUCTO`)
Extraídas textualmente de `figma_html/dashboard-inventario.html` y `figma_html/formulario-producto.html`:
1. `"Abrasivos"`
2. `"Eléctricos"`
3. `"Fijaciones"`
4. `"Herramientas eléctricas"`
5. `"Herramientas manuales"`
6. `"Materiales de construcción"`
7. `"Medición"`
8. `"Pinturas"`
9. `"Seguridad industrial"`

---

## 2. Esquema de `movimiento` (Kardex)

Cada elemento del arreglo `movimientos` (almacenado en `useState` dentro de `src/App.jsx` y sembrado desde `src/data/productos.js`) debe respetar exactamente esta estructura:

```js
{
  id: "mov-001",                       // String único (ej. "mov-001" o `mov-${Date.now()}`)
  fecha: "2026-10-26 09:12",           // String formato "YYYY-MM-DD HH:mm"
  sku: "MAT-0101",                     // String SKU del producto afectado
  productoNombre: "Cemento gris 50 kg",// String nombre del producto en el movimiento
  tipo: "Salida",                      // "Entrada" | "Salida" | "Ajuste"
  cantidad: 12,                        // Number entero > 0
  stockAnterior: 12,                   // Number entero >= 0
  stockNuevo: 0,                       // Number entero >= 0
  motivo: "Venta mostrador"            // String descriptivo
}
```

### Reglas de Transición de Stock en Movimientos
- `"Entrada"`: `stockNuevo = stockAnterior + cantidad`
- `"Salida"`: `stockNuevo = stockAnterior - cantidad` (bloqueado si `stockNuevo < 0`)
- `"Ajuste"`: según signo o conteo ingresado, siempre validando `stockNuevo >= 0`

---

## 3. Esquema de `toast`

Estado efímero en `App.jsx` para notificaciones de confirmación cerrables por el usuario mediante `onClick` (sin `useEffect` ni timers):

```js
// null cuando está oculto, o un objeto:
{
  tipo: "success", // "success" | "warning" | "danger" | "info"
  mensaje: "Producto guardado correctamente."
}
```

---

## 4. Fórmulas de Estado, Valorización y KPIs

### 4.1 Estado del Producto (`obtenerEstadoProducto(stockActual, stockMinimo)`)
- `stockActual === 0` $\rightarrow$ `"Agotado"`
- `stockActual > 0 && stockActual <= stockMinimo` $\rightarrow$ `"Stock Bajo"`
- `stockActual > stockMinimo` $\rightarrow$ `"Disponible"`

### 4.2 Valorización
- Por ítem: `calcularValorItem(precioUnitario, stockActual) = Number(precioUnitario) * Number(stockActual)`
- Total inventario: `productos.reduce((acc, p) => acc + p.precioUnitario * p.stockActual, 0)`

### 4.3 KPIs del Dashboard (`calcularKPIs(productos)`)
- `totalProductos`: `productos.length`
- `disponibles`: `productos.filter((p) => p.stockActual > p.stockMinimo).length`
- `stockBajo`: `productos.filter((p) => p.stockActual > 0 && p.stockActual <= p.stockMinimo).length`
- `agotados`: `productos.filter((p) => p.stockActual === 0).length`
- `alertas`: `stockBajo + agotados`
- `valorTotal`: suma de `precioUnitario * stockActual`
- `totalUnidades`: `productos.reduce((acc, p) => acc + p.stockActual, 0)`
