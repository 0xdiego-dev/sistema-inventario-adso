# PLAN MAESTRO SDLC — Proyecto 6: Sistema de Inventario para Pequeña Empresa

- **Programa:** Tecnólogo en Análisis y Desarrollo de Software (ADSO) — Ficha 3310115
- **Centro:** SENA CDMC
- **Instructora:** Paula Abad
- **Caso de negocio observado en prototipos:** *Ferretería El Constructor*
- **Carpeta de referencia Figma HTML:** [`figma_html/`](./figma_html/) (extraída desde [`files.zip`](./files.zip) sin eliminar el archivo original)

---

## Tablero Maestro de Fases (SDLC)

- [x] **Fase 1: Ideación y Product Discovery** — [`plan/fase-01-discovery.md`](./plan/fase-01-discovery.md)
- [ ] **Fase 2: Diseño y Arquitectura de Componentes** — [`plan/fase-02-diseno-y-arquitectura.md`](./plan/fase-02-diseno-y-arquitectura.md)
- [ ] **Fase 3: Setup del Entorno y Scaffold Base** — [`plan/fase-03-setup-y-scaffold.md`](./plan/fase-03-setup-y-scaffold.md)
- [ ] **Fase 4: Implementación Core (Componentes y Estado en `App.jsx`)** — [`plan/fase-04-implementacion-core.md`](./plan/fase-04-implementacion-core.md)
- [ ] **Fase 5: Integración de Flujos (CRUD, Alertas, Kardex y Modales)** — [`plan/fase-05-integracion-y-flujos.md`](./plan/fase-05-integracion-y-flujos.md)
- [ ] **Fase 6: QA, Validación Funcional y Accesibilidad** — [`plan/fase-06-qa-y-validacion.md`](./plan/fase-06-qa-y-validacion.md)
- [ ] **Fase 7: Operación, Empaquetado Final y Cierre** — [`plan/fase-07-operacion-y-cierre.md`](./plan/fase-07-operacion-y-cierre.md)

---

## Reglas Inviolables de Clase

Estas restricciones técnicas rigen **todas** las fases de implementación, pruebas y revisión del proyecto. Ningún componente o utilidad puede violarlas.

| Categoría | Permitido (Obligatorio / Autorizado) | Prohibido (Estrictamente vetado) |
| :--- | :--- | :--- |
| **Stack y Lenguaje** | Vite + React en **JavaScript puro** (`.jsx` / `.js`) | TypeScript (`.ts` / `.tsx`), `tsconfig.json`, tipos estáticos |
| **Estilos e Iconografía** | Tailwind CSS + librería `lucide-react` | Frameworks UI externos no autorizados (MUI, Bootstrap, Chakra, etc.) |
| **Gestión de Estado** | Exclusivamente `useState` y flujo de `props` unidireccionales desde `App.jsx` | `useEffect`, `useReducer`, `useContext`, `useRef`, Redux, Zustand |
| **Persistencia y Red** | Datos iniciales en memoria (arrays/objetos JS en estado de `App.jsx`) | `localStorage`, `sessionStorage`, `IndexedDB`, `fetch`, Axios, APIs REST/GraphQL |
| **Navegación** | Renderizado condicional de vistas controlado por estado en `App.jsx` | `react-router-dom` o cualquier router basado en URL/historial |
| **Alcance de Fase 1** | Documentación SDLC (`PLAN.md` + `plan/`) y auditoría de `figma_html/` | Crear `package.json`, código `.jsx`/`.js` o iniciar Vite antes de la Fase 3 |

---

## Tabla de Trazabilidad: Prototipos Figma HTML vs. 13 Componentes React

Mapeo completo entre los 5 prototipos HTML auditados en `figma_html/` y la arquitectura objetivo de 13 componentes React en JavaScript puro.

| Componente React | Origen / Trazabilidad en Figma HTML | Responsabilidad funcional y visual |
| :--- | :--- | :--- |
| `App.jsx` | Orquestador global de los 5 HTML (`dashboard-inventario.html`, `formulario-producto.html`, `modal-ajuste-stock.html`, `modal-eliminar-producto.html`, `kardex-movimientos.html`) | Único dueño del `useState` global (productos, movimientos Kardex, vista activa, filtros, producto en edición, modales activos). Distribuye estado y callbacks por `props` unidireccionales. |
| `Navbar.jsx` | Navegación superior implícita para conmutar entre las vistas principales (`dashboard-inventario.html`, `kardex-movimientos.html`, alertas) | Barra de navegación superior con marca (*Ferretería El Constructor*), enlaces de cambio de vista (`Inicio`, `Alertas`, `Kardex`) con contadores/indicadores y acción rápida `+ Nuevo producto`. |
| `Hero.jsx` | `.inventory-header` en `dashboard-inventario.html` y `.kardex-header` en `kardex-movimientos.html` | Encabezado contextual de página con título principal (`Manrope`), subtítulo descriptivo/actualización y botón de acción primaria o secundaria según la vista. |
| `Inicio.jsx` | `dashboard-inventario.html` (estructura integral del dashboard) | Vista principal del inventario: integra `Hero`, las 4 tarjetas KPI (`.metrics-card`: Total, Disponibles, Stock bajo, Agotados), banner de aviso de reposición (`.alert-banner`), `BuscadorFiltro`, `ProductoTabla` y controles de paginación. |
| `BuscadorFiltro.jsx` | `.filter-bar` en `dashboard-inventario.html` y `.filter-bar` en `kardex-movimientos.html` | Barra de búsqueda por texto (nombre, SKU o responsable), selectores (categoría, fecha o tipo de movimiento) y chips de estado con contadores (`Todos`, `Disponible`, `Stock bajo`, `Agotado`). |
| `ProductoTabla.jsx` | `.products-panel` / `.stock-table` en `dashboard-inventario.html` | Tabla/listado de productos con columnas: Producto (imagen/ícono + nombre + SKU), Categoría, Precio (`$`), Stock, Stock mín., Estado (`.status-badge`) y Acciones (Ajustar stock, Editar, Eliminar). |
| `Alertas.jsx` | `.metrics` (tarjetas Low/Out) + `.alert-banner` + filtro de reposición en `dashboard-inventario.html` | Vista dedicada a productos críticos (`stock <= stockMinimo` o `stock === 0`), agrupando y listando elementos que requieren reposición inmediata. |
| `AlertaItem.jsx` | Filas de productos críticos (`stock-value--low`, `stock-value--out`, `.status-badge--low`, `.status-badge--out`) y bloque `.alert-banner` en `dashboard-inventario.html` | Tarjeta o fila individual de alerta para un producto en estado *Stock bajo* o *Agotado*, mostrando déficit respecto al stock mínimo y acceso directo a `ModalAjusteStock`. |
| `Kardex.jsx` | `kardex-movimientos.html` (`.kardex-header`, `.filter-bar`, `.history-panel`, `.history-table`, `.pagination`) | Vista de Historial de Movimientos: filtros por búsqueda/fecha/tipo (`Entradas`, `Salidas`, `Ajustes/Mermas`), tabla de 6 columnas (`Fecha y hora`, `Producto`, `Tipo`, `Cantidad`, `Responsable`, `Stock final`) y badges de movimiento. |
| `ProductoForm.jsx` | `formulario-producto.html` (`.product-form`, `.form-header`, 3 `.form-section`, `.form-actions`) | Formulario controlado para crear o editar un producto en 3 secciones (*Información básica*, *Inventario*, *Precios*), validaciones en línea (ej. cantidad no negativa, obligatorios `*`, prefijo `$`) y botón *Volver al inventario*. |
| `ModalAjusteStock.jsx` | `modal-ajuste-stock.html` (`.modal-overlay`, `.modal` `role="dialog"`) | Modal de ajuste rápido de existencias: muestra nombre/SKU, caja de *Stock actual*, selector *Tipo de movimiento* (`Entrada (Compra)`, `Salida (Merma/Dañado)`, `Ajuste manual`), *Cantidad*, *Nota / Referencia* y confirmación que actualiza stock y registra en Kardex. |
| `ModalEliminarProducto.jsx` | `modal-eliminar-producto.html` (`.modal-overlay`, `.modal` `role="alertdialog"`) | Modal de confirmación destructiva: ícono de advertencia `!`, mensaje con nombre del producto en negrita e irreversibilidad, botones *Cancelar* y *Eliminar*. |
| `Footer.jsx` | Pie institucional complementario para unificar la experiencia SPA de los 5 HTML | Pie de página sobrio con nombre del negocio (*Ferretería El Constructor*), ficha formativa (ADSO 3310115 — SENA CDMC) y resumen de estado del sistema en sesión. |

---

## Bitácora de Relevo (OpenCode <-> Antigravity)

| Fecha | Agente | Fase | Estado | Resumen de lo realizado y siguiente paso |
| :--- | :--- | :--- | :--- | :--- |
| 2026-12-03 | Antigravity | Fase 1 (`Ideacion_y_Product_Discovery`) | Completada (`[x]`) | Se inspeccionó `sistema_inventario/`, se descomprimió `files.zip` en `figma_html/` preservando el `.zip` original, se auditaron los 5 HTML de Figma, se creó `PLAN.md` con reglas de clase y matriz de trazabilidad a los 13 componentes, y se generaron los 7 documentos en `plan/` con `plan/fase-01-discovery.md` completo. **Siguiente paso:** Ejecutar **Fase 2** (`plan/fase-02-diseno-y-arquitectura.md`) para definir el contrato exacto de datos iniciales, estado en `App.jsx`, props unidireccionales y eventos entre los 13 componentes. |
