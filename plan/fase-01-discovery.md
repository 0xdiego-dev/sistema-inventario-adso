# Fase 1: Ideación y Product Discovery

- **Proyecto:** Proyecto 6 — Sistema de Inventario para Pequeña Empresa
- **Programa:** ADSO Ficha 3310115 — SENA CDMC
- **Instructora:** Paula Abad
- **Estado:** Completada (`[x]`)
- **Fecha de ejecución:** 2026-12-03

---

## 1. Problema del Pequeño Negocio (*Ferretería El Constructor*)

Las pequeñas empresas comerciales como **Ferretería El Constructor** suelen gestionar su catálogo y existencias mediante cuadernos físicos o planillas aisladas. Esto genera cuatro dolores operativos críticos observados directamente en los prototipos:

1. **Desabastecimiento silencioso (quiebres de stock):** Productos de alta rotación (ej. *Cemento gris 50 kg*, *Disco de corte 4 1/2"*) llegan a `0` unidades sin aviso previo, causando pérdida de ventas.
2. **Stock crítico sin priorización:** Artículos por debajo de su umbral mínimo (ej. *Martillo de carpintero 16 oz* con 3 vs. mínimo 10; *Pintura vinilo blanco 1 galón* con 4 vs. mínimo 12) pasan desapercibidos hasta que se agotan.
3. **Falta de trazabilidad en movimientos (Kardex):** No existe registro unificado de quién realizó una compra/entrada, una venta/salida o una merma por daño, dificultando auditorías de inventario.
4. **Errores de captura en precios y cantidades:** Al registrar o actualizar productos manualmente se introducen cantidades negativas o se omiten datos clave como SKU, stock mínimo o precio de venta.

---

## 2. Objetivos del Proyecto 6

### Objetivo General
Construir una aplicación web de gestión de inventario en **Vite + React (JavaScript puro)** con **Tailwind CSS** e iconografía **lucide-react**, fiel a los 5 prototipos HTML exportados de Figma, operando con flujo unidireccional de datos desde `App.jsx` exclusivamente mediante `useState` y `props`.

### Objetivos Específicos
1. Centralizar el catálogo de productos con búsqueda por nombre/SKU, filtro por categoría y chips de estado (`Todos`, `Disponible`, `Stock bajo`, `Agotado`).
2. Visibilizar en tiempo real los KPIs de inventario (Total, Disponibles, Stock bajo, Agotados) y destacar productos por reponer mediante alertas dedicadas.
3. Permitir creación y edición controlada de productos con validaciones claras en pantalla.
4. Habilitar ajustes rápidos de existencias (`Entrada (Compra)`, `Salida (Merma/Dañado)`, `Ajuste manual`) con impacto inmediato en el stock y registro automático en el historial Kardex.
5. Proveer confirmación segura para eliminación de productos mediante diálogo de alerta (`role="alertdialog"`).
6. Cumplir al 100 % las **Reglas Inviolables de Clase** (cero TypeScript, cero hooks prohibidos, cero persistencia externa/APIs, cero routers externos).

---

## 3. Sistema de Diseño Compartido (Extraído de los 5 HTML de Figma)

Todos los prototipos comparten las mismas variables CSS (`:root`), tipografía y escala visual:

- **Tipografía (Google Fonts):**
  - Títulos y valores numéricos KPI (`h1`, `h2`, `.metrics-card__value`, `.stock-current__value`): `'Manrope', sans-serif` (pesos `600`, `700`).
  - Cuerpo, formularios, tablas y botones: `'Inter', sans-serif` (pesos `400`, `500`, `600`), base `16px / 24px`.
- **Paleta de Color (`:root`):**
  - Primario: `--primary: #2563EB`, `--primary-hover: #1D4ED8`, `--primary-soft-bg: #DBEAFE`, `--primary-soft-text: #1E40AF`.
  - Neutros y superficies: `--bg: #F8FAFC`, `--surface: #FFFFFF`, `--text: #0F172A`, `--secondary: #475569`, `--border-input: #64748B`, bordes suaves `#E2E8F0`.
  - Semánticos:
    - Éxito / Disponible / Entrada: `--success-bg: #DCFCE7`, `--success-text: #15803D`.
    - Advertencia / Stock bajo: `--warning-bg: #FEF3C7`, `--warning-text: #92400E`.
    - Peligro / Agotado / Merma / Error: `--danger-bg: #FEE2E2`, `--danger-text: #B91C1C`.
- **Contenedor y Accesibilidad:**
  - `.app-container`: ancho máximo `1440px`, padding `32px 40px` (`max-width: 800px` en formulario, `480px` en modales).
  - Foco visible: `:focus-visible { outline: 2px solid var(--primary); outline-offset: 2px; }`.
  - Botones estándar altura `40px`, radio `4px`; tarjetas y paneles radio `8px`.

---

## 4. Inventario Detallado de Elementos en los 5 HTML de Figma

### 4.1 `figma_html/dashboard-inventario.html` (311 líneas)
**Propósito:** Pantalla principal de control de existencias (*Inventario de productos*).

- **Encabezado (`.inventory-header`):**
  - Título `<h1>`: `"Inventario de productos"`.
  - Subtítulo: `"Ferretería El Constructor. Actualizado hoy a las 9:30 a. m."`.
  - Botón primario: `+ Nuevo producto`.
- **Tarjetas KPI (`.metrics`, 4 `.metrics-card`):**
  1. `Total de productos`: valor `48` (con `.icon-box` 40x40).
  2. `Disponibles`: valor `36` (`.metrics-card--ok`).
  3. `Stock bajo`: valor `9` (`.metrics-card--low`, valor en `--warning-text`).
  4. `Agotados`: valor `3` (`.metrics-card--out`, valor en `--danger-text`).
- **Banner de Aviso de Reposición (`.alert-banner`, `role="status"`):**
  - Ícono pequeño (`.icon-box--sm` 32x32).
  - Texto: `"9 productos con stock bajo y 3 agotados necesitan reposición."`.
  - Botón secundario integrado: `"Ver productos por reponer"`.
- **Barra de Búsqueda y Filtros (`.filter-bar`):**
  - Input búsqueda (`#buscar`, `type="search"`, `width: 360px`): label `"Buscar producto"`, placeholder `"Nombre o código SKU"`.
  - Selector de categoría (`#categoria`, `width: 240px`): `"Todas las categorías"` + 9 categorías exactas:
    1. `Abrasivos`
    2. `Eléctricos`
    3. `Fijaciones`
    4. `Herramientas eléctricas`
    5. `Herramientas manuales`
    6. `Materiales de construcción`
    7. `Medición`
    8. `Pinturas`
    9. `Seguridad industrial`
  - Grupo de chips de estado (`role="group"`, `aria-pressed`):
    - `Todos (48)` (`aria-pressed="true"`)
    - `Disponible (36)`
    - `Stock bajo (9)`
    - `Agotado (3)`
- **Tabla de Existencias (`.products-panel` -> `.stock-table`, `role="table"`):**
  - **7 Columnas:**
    1. `Producto` (`.image-placeholder` 56x40 + `.product-info__name` + `.product-info__sku`)
    2. `Categoría`
    3. `Precio` (alineado a la derecha, formato COP con `$` y punto de miles)
    4. `Stock` (alineado a la derecha, negrita, color según estado)
    5. `Stock mín.` (alineado a la derecha)
    6. `Estado` (`.status-badge`: `Disponible`, `Stock bajo`, `Agotado` con ícono)
    7. `Acciones` (botones `Editar` `.btn-secondary` y `Eliminar` `.btn-danger` con `aria-label` específico por producto; además en la integración React se articulará el acceso a `Ajustar existencias`)
  - **10 filas de ejemplo auditadas:**
    - `Martillo de carpintero 16 oz` (`HER-0027`) | Herramientas manuales | `$34.500` | Stock `3` / Mín `10` | `Stock bajo`
    - `Cemento gris 50 kg` (`MAT-0101`) | Materiales de construcción | `$32.800` | Stock `0` / Mín `20` | `Agotado`
    - `Pintura vinilo blanco 1 galón` (`PIN-0007`) | Pinturas | `$74.900` | Stock `4` / Mín `12` | `Stock bajo`
    - `Disco de corte 4 1/2"` (`ABR-0022`) | Abrasivos | `$6.300` | Stock `0` / Mín `30` | `Agotado`
    - `Tornillo drywall 1" (caja x100)` (`FIJ-0045`) | Fijaciones | `$9.700` | Stock `8` / Mín `25` | `Stock bajo`
    - `Llave inglesa 10"` (`HER-0033`) | Herramientas manuales | `$42.600` | Stock `5` / Mín `8` | `Stock bajo`
    - `Taladro percutor 13 mm` (`HER-0012`) | Herramientas eléctricas | `$289.900` | Stock `14` / Mín `5` | `Disponible`
    - `Cinta métrica 5 m` (`MED-0003`) | Medición | `$18.900` | Stock `42` / Mín `15` | `Disponible`
    - `Guantes de seguridad` (`SEG-0018`) | Seguridad industrial | `$12.400` | Stock `60` / Mín `20` | `Disponible`
    - `Cable calibre 12 (rollo 100 m)` (`ELE-0031`) | Eléctricos | `$185.000` | Stock `19` / Mín `6` | `Disponible`
- **Paginación (`.pagination`):**
  - Información: `"Mostrando 1–10 de 48 productos"`.
  - Controles: `Anterior` (disabled), páginas `1` (activa), `2`, `3`, `4`, `5`, `Siguiente`.

---

### 4.2 `figma_html/formulario-producto.html` (169 líneas)
**Propósito:** Formulario dedicado de creación y edición de producto (`max-width: 800px`, `<form novalidate>`).

- **Encabezado (`.form-header`):**
  - Botón enlace superior: `"Volver al inventario"`.
  - Título `<h1>`: `"Nuevo producto"` (reutilizable como `"Editar producto"`).
  - Nota: `"Los campos marcados con asterisco (*) son obligatorios."`.
- **Sección 1 — Información básica (`#sec-basica`):**
  - `Nombre del producto *` (`#nombre`, `text`, obligatorio, ejemplo `"Martillo de carpintero 16 oz"`).
  - `Código / SKU *` (`#sku`, `text`, obligatorio, ejemplo `"HER-0027"`).
  - `Categoría *` (`#categoria`, `select`, obligatorio, opción vacía `"Selecciona una categoría"` + las 9 categorías).
  - `Descripción (opcional)` (`#descripcion`, `textarea`, placeholder `"Material, medidas, marca u otra información útil"`).
- **Sección 2 — Inventario (`#sec-inventario`):**
  - `Cantidad disponible *` (`#cantidad`, `number`, `min="0"`, `step="1"`, obligatorio; incluye ejemplo visual de estado de error `.form-input--error`, `aria-invalid="true"` y mensaje `<span role="alert">La cantidad no puede ser negativa</span>`).
  - `Stock mínimo *` (`#stock-minimo`, `number`, `min="0"`, `step="1"`, obligatorio, ayuda `"Avisaremos cuando el stock llegue a este número"`).
  - `Unidad de medida` (`#unidad`, `select`): `Unidad`, `Caja`, `Kilogramo (kg)`, `Metro`, `Litro`, `Galón`.
- **Sección 3 — Precios (`#sec-precios`):**
  - `Precio de compra (opcional)` (`#precio-compra`, `number`, `min="0"`, `step="100"`, prefijo visual `$`).
  - `Precio de venta *` (`#precio-venta`, `number`, `min="0"`, `step="100"`, obligatorio, prefijo visual `$`).
- **Acciones (`.form-actions`):**
  - Botón secundario: `Cancelar`.
  - Botón primario submit: `Guardar producto`.

---

### 4.3 `figma_html/modal-ajuste-stock.html` (109 líneas)
**Propósito:** Diálogo modal (`role="dialog"`, `aria-modal="true"`, `max-width: 480px`) para registrar entradas, salidas/mermas o ajustes manuales sin salir del flujo.

- **Encabezado (`.modal-header`):**
  - Título `<h2>`: `"Ajustar existencias"`.
  - Producto seleccionado: nombre (`Martillo de carpintero 16 oz`) + SKU (`SKU HER-0027`).
- **Cuerpo (`.modal-body`):**
  - Bloque informativo `.stock-current` (`aria-live="polite"`): etiqueta `"Stock actual"` y valor `"3 unidades"`.
  - `Tipo de movimiento *` (`#tipo-movimiento`, `select`):
    - `Entrada (Compra)`
    - `Salida (Merma/Dañado)`
    - `Ajuste manual`
  - `Cantidad *` (`#cantidad`, `number`, `min="1"`, `step="1"`, `autofocus`, ayuda `"Unidades que entran o salen del inventario"`).
  - `Nota / Referencia (opcional)` (`#nota`, `text`, `maxlength="80"`, placeholder `"Número de factura o motivo del ajuste"`).
- **Acciones (`.modal-actions`):**
  - Botón secundario: `Cancelar`.
  - Botón primario submit: `Confirmar ajuste`.

---

### 4.4 `figma_html/modal-eliminar-producto.html` (61 líneas)
**Propósito:** Diálogo de confirmación destructiva (`role="alertdialog"`, `aria-modal="true"`, `max-width: 480px`).

- **Encabezado (`.modal-header`):**
  - Ícono circular de alerta (`.modal-header__icon` 48x48, fondo `--danger-bg`, texto `!` en `--danger-text`).
  - Título `<h2>`: `"Eliminar producto"`.
- **Cuerpo (`.modal-body`):**
  - Mensaje de confirmación: `"¿Estás seguro de que deseas eliminar el producto [Nombre del producto]? Esta acción no se puede deshacer."` con el nombre del producto resaltado en `<strong>`.
- **Acciones (`.modal-actions`):**
  - Botón secundario (`autofocus`): `Cancelar`.
  - Botón peligro sólido (`.btn-danger`): `Eliminar`.

---

### 4.5 `figma_html/kardex-movimientos.html` (236 líneas)
**Propósito:** Vista de auditoría e historial cronológico de movimientos de inventario (*Historial de Movimientos*).

- **Encabezado (`.kardex-header`):**
  - Título `<h1>`: `"Historial de Movimientos"`.
  - Subtítulo: `"Registro de entradas, salidas y ajustes de inventario."`.
  - Botón secundario: `Exportar`.
- **Barra de Filtros (`.filter-bar`):**
  - `Buscar` (`#buscar`, `width: 360px`): placeholder `"Producto, SKU o responsable"`.
  - `Fecha` (`#fecha`, `type="date"`, `width: 192px`).
  - `Tipo de movimiento` (`#tipo`, `select`, `width: 240px`): `Todos`, `Entradas`, `Salidas`, `Ajustes/Mermas`.
- **Tabla de Movimientos (`.history-panel` -> `.history-table`, `role="table"`):**
  - **6 Columnas:**
    1. `Fecha y hora` (`176px`, formato ej. `26 oct 2026, 09:12`)
    2. `Producto` (nombre + SKU)
    3. `Tipo` (`.movement-badge`: `+ Entrada` verde, `Salida` neutro, `- Merma` rojo)
    4. `Cantidad` (`+40` verde, `-12` neutro, `-6` rojo)
    5. `Responsable` (ej. `Laura Restrepo`, `Andrés Cardona`, `Camila Ospina`)
    6. `Stock final` (negrita, numérico tabular)
  - **10 filas de ejemplo auditadas:** movimientos entre el `22 oct 2026` y el `26 oct 2026` cubriendo los mismos 10 productos del dashboard y reflejando consistencia con sus stocks actuales (`0`, `0`, `60`, `3`, `4`, `14`, `8`, `5`, `19`, `42`).
- **Paginación (`.pagination`):**
  - Información: `"Mostrando 1–10 de 126 movimientos"`.
  - Controles: `Anterior` (disabled), `1` (activa), `2`, `3`, `Siguiente`.

---

## 5. Criterios de Éxito (Fase 1 y Producto)

### Criterios de salida de Fase 1 (Verificados)
- [x] Los 5 archivos HTML de Figma se encuentran extraídos en `figma_html/` sin eliminar `files.zip`.
- [x] No existe ningún archivo `.jsx`, `.js` o configuración de código React creada prematuramente en Fase 1.
- [x] `PLAN.md` existe en la raíz con el tablero maestro de 7 fases, reglas inviolables de clase, tabla de trazabilidad hacia los 13 componentes y bitácora de relevo.
- [x] Existen los 7 archivos de fase dentro de `plan/` (`fase-01-discovery.md` a `fase-07-operacion-y-cierre.md`).
- [x] `plan/fase-01-discovery.md` contiene el análisis real, completo y trazable de los 5 HTML.

### Criterios de éxito del Producto Final (para Fases 2–7)
- Cobertura fiel de los 5 prototipos HTML distribuidos en los 13 componentes React acordados.
- Coherencia numérica en tiempo real: al crear, editar, ajustar stock o eliminar productos, se actualizan simultáneamente los KPIs, las alertas de reposición, los contadores de chips y el historial Kardex.
- Cumplimiento estricto de las restricciones técnicas de la Ficha 3310115 (`useState` + `props` desde `App.jsx`, JS puro, Tailwind CSS, `lucide-react`).
