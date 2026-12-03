# Sistema de Inventario — Ferretería El Constructor

> **Proyecto 6:** Sistema de Inventario para Pequeña Empresa  
> **Programa:** Tecnólogo en Análisis y Desarrollo de Software (ADSO) — Ficha `3310115`  
> **Centro:** SENA CDMC · **Instructora:** Paula Abad

![Estado](https://img.shields.io/badge/Estado-App%20React%20Funcional-2563EB)
![Stack](https://img.shields.io/badge/Stack-Vite%20%2B%20React%20JS%20%2B%20Tailwind%20CSS-15803D)
![Iconos](https://img.shields.io/badge/Iconos-lucide--react-0F172A)
![Regla de Estado](https://img.shields.io/badge/Estado-Solo%20useState%20%2B%20props-92400E)

Aplicación web SPA (Single Page Application) funcional diseñada para digitalizar el control de existencias, alertas de reposición e historial de movimientos (**Kardex**) de una pequeña ferretería (*Ferretería El Constructor*), fiel a los prototipos HTML de Figma y construida con los **13 componentes React en JavaScript puro** (más una vista interactiva de **Guía Expo** para sustentación) con flujo unidireccional de datos.

---

## Tabla de Contenido

1. [¿Qué problema resuelve? (Caso de Negocio)](#1-qué-problema-resuelve-caso-de-negocio)
2. [Estado Actual y Hoja de Ruta SDLC (7 Fases)](#2-estado-actual-y-hoja-de-ruta-sdlc-7-fases)
3. [Prototipos Base de Figma (`figma_html/`) y Sistema de Diseño](#3-prototipos-base-de-figma-figma_html-y-sistema-de-diseño)
4. [Arquitectura Objetivo: Los 13 Componentes React](#4-arquitectura-objetivo-los-13-componentes-react)
5. [Historias de Usuario, Fórmulas y Modelo de Datos](#5-historias-de-usuario-fórmulas-y-modelo-de-datos)
6. [Reglas Inviolables de Clase (Restricciones Técnicas)](#6-reglas-inviolables-de-clase-restricciones-técnicas)
7. [Entregables por Página en Figma](#7-entregables-por-página-en-figma)
8. [Estructura del Repositorio](#8-estructura-del-repositorio)
9. [Cómo Visualizar los Prototipos Hoy y Ejecutar el Proyecto](#9-cómo-visualizar-los-prototipos-hoy-y-ejecutar-el-proyecto)
10. [Guía Rápida para Exponer el Proyecto (Paso a Paso)](#10-guía-rápida-para-exponer-el-proyecto-paso-a-paso)

---

## 1. ¿Qué problema resuelve? (Caso de Negocio)

En negocios comerciales pequeños como **Ferretería El Constructor**, llevar el inventario en cuadernos físicos o planillas sueltas provoca cuatro problemas operativos críticos:

1. **Desabastecimiento silencioso (quiebres de stock):** Productos de alta rotación (ej. *Cemento gris 50 kg* o *Disco de corte 4 1/2"*) llegan a `0` unidades sin aviso previo, generando pérdida directa de ventas.
2. **Stock crítico sin priorización:** Productos por debajo de su umbral mínimo (ej. *Martillo de carpintero 16 oz* con `3` unidades frente a un mínimo de `10`) pasan desapercibidos hasta que se agotan por completo.
3. **Falta de trazabilidad en movimientos (Kardex):** No hay un historial unificado que registre quién hizo una entrada por compra, una salida por venta o una merma por producto dañado, ni cómo cambió el stock.
4. **Errores de captura en precios y cantidades:** Al registrar referencias manualmente se omiten datos clave (SKU, stock mínimo, precio de venta) o se digitan cantidades negativas.

### Objetivo del Sistema
Centralizar el catálogo, calcular métricas e indicadores en tiempo real, alertar automáticamente sobre productos críticos y registrar cada ajuste de existencias en un historial **Kardex**, manteniendo el cumplimiento estricto de las restricciones técnicas de la ficha **ADSO 3310115**.

---

## 2. Estado Actual y Hoja de Ruta SDLC (7 Fases)

El proyecto sigue un ciclo de vida de desarrollo de software (**SDLC**) estructurado en **7 fases** documentadas en [`PLAN.md`](./PLAN.md) y la carpeta [`plan/`](./plan/).

> **Estado actual del repositorio:**  
> La aplicación funcional en **Vite + React (JavaScript puro) + Tailwind CSS + `lucide-react`** ya se encuentra implementada y compilando (`npm run build` exitoso) directamente en la raíz del repositorio, cubriendo las **Fases 1 a 6** a nivel de código y documentación técnica (con los checklists visuales de Figma pendientes de carga en `plan/`). Incluye los 13 componentes del plan más [`src/components/GuiaExposicion.jsx`](./src/components/GuiaExposicion.jsx) para sustentar el proyecto en vivo.

| Fase | Nombre | Estado en Código | Documento |
| :--- | :--- | :---: | :--- |
| **Fase 1** | Ideación y Product Discovery | `[x]` Completada | [`plan/fase-01-discovery.md`](./plan/fase-01-discovery.md) |
| **Fase 2** | Ingeniería de Requisitos y Regla Figma | `[x]` Completada | [`plan/fase-02-requisitos.md`](./plan/fase-02-requisitos.md) |
| **Fase 3** | Setup del Entorno y Scaffold Base | `[x]` Implementada en raíz | [`plan/fase-03-setup-y-scaffold.md`](./plan/fase-03-setup-y-scaffold.md) |
| **Fase 4** | Implementación Core (13 Componentes y `App.jsx`) | `[x]` Implementada | [`plan/fase-04-implementacion-core.md`](./plan/fase-04-implementacion-core.md) |
| **Fase 5** | Integración de Flujos (CRUD, Alertas, Kardex y Modales) | `[x]` Implementada | [`plan/fase-05-integracion-y-flujos.md`](./plan/fase-05-integracion-y-flujos.md) |
| **Fase 6** | QA, Validación Funcional y Accesibilidad | `[x]` Build y auditoría OK | [`plan/fase-06-qa-y-validacion.md`](./plan/fase-06-qa-y-validacion.md) |
| **Fase 7** | Operación, Empaquetado Final y Cierre | `[ ]` Pendiente cierre Figma | [`plan/fase-07-operacion-y-cierre.md`](./plan/fase-07-operacion-y-cierre.md) |

---

## 3. Prototipos Base de Figma (`figma_html/`) y Sistema de Diseño

En la carpeta [`figma_html/`](./figma_html/) (extraída desde [`files.zip`](./files.zip), el cual se conserva intacto) residen los **5 prototipos HTML** originales que sirven como fuente visual y funcional para la implementación en React:

| Archivo HTML | Propósito en el Sistema | Elementos principales observados |
| :--- | :--- | :--- |
| [`dashboard-inventario.html`](./figma_html/dashboard-inventario.html) | Pantalla principal de control de existencias | Encabezado con `+ Nuevo producto`, 4 tarjetas KPI (`Total de productos`, `Disponibles`, `Stock bajo`, `Agotados`), banner de alerta de reposición (`Ver productos por reponer`), barra de búsqueda, selector de 9 categorías, 4 chips de estado, tabla de 7 columnas con 10 productos de ejemplo y paginación. |
| [`formulario-producto.html`](./figma_html/formulario-producto.html) | Formulario de creación y edición de producto | 3 secciones (*Información básica*, *Inventario*, *Precios*), campos obligatorios (`*`), prefijo `$` en precios, validación accesible (`aria-invalid="true"`, `role="alert"`) y botón `Volver al inventario`. |
| [`modal-ajuste-stock.html`](./figma_html/modal-ajuste-stock.html) | Diálogo modal para ajustar existencias | `role="dialog"`, resumen de producto y `Stock actual` (`aria-live="polite"`), selector de tipo (`Entrada (Compra)`, `Salida (Merma/Dañado)`, `Ajuste manual`), cantidad (`min="1"`) y nota/referencia (máx. 80 caracteres). |
| [`modal-eliminar-producto.html`](./figma_html/modal-eliminar-producto.html) | Diálogo de confirmación destructiva | `role="alertdialog"`, ícono `!`, advertencia de irreversibilidad resaltando el nombre del producto, botones `Cancelar` y `Eliminar`. |
| [`kardex-movimientos.html`](./figma_html/kardex-movimientos.html) | Historial cronológico de movimientos (Kardex) | Filtros por búsqueda (producto, SKU o responsable), fecha y tipo (`Todos`, `Entradas`, `Salidas`, `Ajustes/Mermas`), tabla de 6 columnas (`Fecha y hora`, `Producto`, `Tipo`, `Cantidad`, `Responsable`, `Stock final`), badges `+ Entrada`, `Salida`, `- Merma` y botón `Exportar`. |

### Sistema de Diseño (Design Tokens)
Todos los prototipos comparten las mismas reglas visuales y de accesibilidad:

- **Tipografía (Google Fonts):**
  - Títulos y valores numéricos KPI (`h1`, `h2`, valores destacados): **`Manrope`** (`600`, `700`).
  - Textos de interfaz, tablas, formularios y botones: **`Inter`** (`400`, `500`, `600`).
- **Paleta de Color:**
  - Primario: `#2563EB` (hover `#1D4ED8`, suave `#DBEAFE` / texto `#1E40AF`).
  - Neutros: fondo `#F8FAFC`, tarjetas `#FFFFFF`, texto principal `#0F172A`, secundario `#475569`, bordes `#E2E8F0` / `#64748B`.
  - Semánticos:
    - **Disponible / Entrada:** fondo `#DCFCE7` · texto `#15803D`
    - **Stock bajo / Advertencia:** fondo `#FEF3C7` · texto `#92400E`
    - **Agotado / Merma / Peligro:** fondo `#FEE2E2` · texto `#B91C1C`
- **Accesibilidad integrada:** foco visible (`outline: 2px solid #2563EB`), roles ARIA (`table`, `dialog`, `alertdialog`, `status`, `alert`), `aria-pressed` en chips de filtro, `aria-live="polite"` y `aria-invalid` en validaciones.

---

## 4. Arquitectura Objetivo: Los 13 Componentes React

Toda la aplicación funcionará con **flujo de datos unidireccional**: `App.jsx` será el único dueño del estado global mediante `useState` (productos, movimientos Kardex, vista activa, filtros, producto seleccionado y modales) y distribuirá datos y funciones manejadoras hacia los 12 componentes hijos por medio de `props`.

```mermaid
flowchart TD
    App["App.jsx<br/>(Estado global con useState: productos, movimientos, vista, filtros, modales)"]

    App --> Navbar["Navbar.jsx<br/>Navegación y botón + Nuevo producto"]
    App --> Inicio["Inicio.jsx<br/>Dashboard KPIs + Banner + Tabla"]
    App --> Alertas["Alertas.jsx<br/>Productos críticos por reponer"]
    App --> Kardex["Kardex.jsx<br/>Historial de movimientos"]
    App --> ProductoForm["ProductoForm.jsx<br/>Modal crear / editar producto"]
    App --> ModalAjuste["ModalAjusteStock.jsx<br/>Modal Entrada / Salida / Ajuste"]
    App --> ModalEliminar["ModalEliminarProducto.jsx<br/>Modal confirmación eliminar"]
    App --> Footer["Footer.jsx<br/>Pie institucional SENA / Negocio"]

    Inicio --> Hero["Hero.jsx<br/>Encabezado contextual"]
    Inicio --> Buscador["BuscadorFiltro.jsx<br/>Texto, categoría y chips"]
    Inicio --> Tabla["ProductoTabla.jsx<br/>Filas, badges y acciones -1/+1"]

    Alertas --> Hero
    Alertas --> AlertaItem["AlertaItem.jsx<br/>Tarjeta crítica + acceso a ajuste"]
```

### Matriz de Trazabilidad (Prototipos Figma HTML vs. 13 Componentes)

| # | Componente | Origen en `figma_html/` | Responsabilidad principal |
| :-: | :--- | :--- | :--- |
| 1 | `App.jsx` | Orquestador de los 5 HTML | Centraliza el `useState` global y coordina vistas, CRUD, filtros, alertas, modales y registros Kardex. |
| 2 | `Navbar.jsx` | Navegación SPA superior | Marca (*Ferretería El Constructor*), pestañas (`Inicio`, `Alertas`, `Kardex`) con contadores y acción rápida `+ Nuevo producto`. |
| 3 | `Hero.jsx` | `.inventory-header` / `.kardex-header` | Encabezado reutilizable con título (`Manrope`), subtítulo contextual y botones de acción. |
| 4 | `Inicio.jsx` | `dashboard-inventario.html` | Vista principal: integra `Hero`, 4 KPIs, banner de aviso de reposición, `BuscadorFiltro`, `ProductoTabla` y paginación. |
| 5 | `BuscadorFiltro.jsx` | `.filter-bar` | Búsqueda en tiempo real (nombre o SKU), selector de categoría y chips de estado con contadores dinámicos. |
| 6 | `ProductoTabla.jsx` | `.products-panel` / `.stock-table` | Renderiza productos con `.map()`, precio en COP, valorización por ítem, badge de estado y acciones (`-1`, `+1`, `Ajustar`, `Editar`, `Eliminar`). |
| 7 | `Alertas.jsx` | Métricas críticas + `.alert-banner` | Vista dedicada que agrupa productos con `Stock Bajo` o `Agotado` para priorizar reposición. |
| 8 | `AlertaItem.jsx` | Filas críticas en dashboard | Tarjeta individual de alerta mostrando déficit respecto al `stockMinimo` y botón directo para abrir `ModalAjusteStock`. |
| 9 | `Kardex.jsx` | `kardex-movimientos.html` | Tabla de 6 columnas del historial de movimientos con filtros por texto, fecha y tipo. |
| 10 | `ProductoForm.jsx` | `formulario-producto.html` | Formulario modal controlado para crear o editar productos con validaciones en línea y unicidad de SKU. |
| 11 | `ModalAjusteStock.jsx` | `modal-ajuste-stock.html` | Modal para registrar `Entrada (Compra)`, `Salida (Merma/Dañado)` o `Ajuste manual`, impidiendo stock negativo. |
| 12 | `ModalEliminarProducto.jsx` | `modal-eliminar-producto.html` | Diálogo `role="alertdialog"` para confirmar la eliminación segura e irreversible de un producto. |
| 13 | `Footer.jsx` | Cierre unificado SPA | Pie de página institucional con datos de *Ferretería El Constructor* y la ficha ADSO `3310115`. |

---

## 5. Historias de Usuario, Fórmulas y Modelo de Datos

### Resumen de Historias de Usuario (`HU-01` a `HU-06`)

| ID | Historia de Usuario | Capacidades clave |
| :---: | :--- | :--- |
| **HU-01** | Listado de productos y valorización en tabla | Columnas de SKU, nombre, categoría, precio COP, stock, stock mínimo, valor total (`precio * stockActual`), badge semántico y estado vacío. |
| **HU-02** | Búsqueda en tiempo real y filtrado combinado | Filtro encadenado con `.filter()` por texto (nombre/SKU), categoría (9 oficiales) y chip de estado (`Todos`, `Disponible`, `Stock Bajo`, `Agotado`). |
| **HU-03** | Registro y edición mediante formulario modal controlado | Validación de campos obligatorios (`*`), unicidad de SKU (insensible a mayúsculas/espacios) y valores no negativos. |
| **HU-04** | Ajuste rápido (`-1`/`+1`), modal de stock y Kardex | Botones `-1` (deshabilitado en `0`) y `+1`, más `ModalAjusteStock` que valida `stockNuevo >= 0` y agrega movimiento al historial Kardex. |
| **HU-05** | Eliminación segura de productos | Confirmación explícita vía `ModalEliminarProducto` (`role="alertdialog"`) ejecutando borrado inmutable con `.filter()`. |
| **HU-06** | Alertas automáticas, KPIs y restauración de semilla | Cálculo en vivo de KPIs con `.reduce()`/`.filter()`, vista `Alertas` con déficit de reposición y botón **"Restaurar datos de ejemplo"**. |

### Reglas y Fórmulas Exactas de Negocio

- **Estado automático del producto:**
  - `stockActual === 0` → **`Agotado`**
  - `stockActual > 0 && stockActual <= stockMinimo` → **`Stock Bajo`**
  - `stockActual > stockMinimo` → **`Disponible`**
- **Valorización:**
  - Por ítem: `Number(p.precioUnitario) * Number(p.stockActual)`
  - Total inventario: `productos.reduce((acum, p) => acum + Number(p.precioUnitario) * Number(p.stockActual), 0)`
- **Déficit de reposición (`AlertaItem.jsx`):**
  - `unidadesFaltantes = Math.max(0, p.stockMinimo - p.stockActual)`
- **Transición de stock en ajustes:**
  - `Entrada`: `stockNuevo = stockAnterior + cantidad`
  - `Salida` / `-1`: `stockNuevo = stockAnterior - cantidad` *(bloqueado si `stockNuevo < 0`)*
  - `Ajuste`: siempre garantiza `stockNuevo >= 0`

### Catálogos Oficiales (Extraídos de `figma_html/`)
- **9 Categorías:** `Abrasivos`, `Eléctricos`, `Fijaciones`, `Herramientas eléctricas`, `Herramientas manuales`, `Materiales de construcción`, `Medición`, `Pinturas`, `Seguridad industrial`.
- **6 Unidades de medida:** `Unidad`, `Caja`, `Kilogramo (kg)`, `Metro`, `Litro`, `Galón`.

### Estructura Oficial de un Movimiento Kardex
```js
{
  id: "mov-001",
  fecha: "2026-10-26 09:12",
  sku: "MAT-0101",
  productoNombre: "Cemento gris 50 kg",
  tipo: "Salida", // "Entrada" | "Salida" | "Ajuste" (o "Merma")
  cantidad: 12,
  stockAnterior: 12,
  stockNuevo: 0,
  motivo: "Venta mostrador"
}
```

---

## 6. Reglas Inviolables de Clase (Restricciones Técnicas)

Para garantizar el dominio de los fundamentos de React, **todas** las fases de implementación cumplen estas reglas sin excepción:

| Categoría | Permitido (Obligatorio / Autorizado) | Prohibido (Estrictamente vetado) |
| :--- | :--- | :--- |
| **Lenguaje y Stack** | Vite + React en **JavaScript puro** (`.jsx` / `.js`) | TypeScript (`.ts` / `.tsx`), `tsconfig.json` |
| **Estilos e Iconos** | Tailwind CSS + `lucide-react` | MUI, Bootstrap, Chakra UI u otros frameworks externos |
| **Gestión de Estado** | Exclusivamente `useState` en `App.jsx` + `props` unidireccionales | `useEffect`, `useReducer`, `useContext`, `useRef`, Redux, Zustand |
| **Persistencia y Red** | Datos iniciales en memoria (arrays/objetos JS en `src/data/`) | `localStorage`, `sessionStorage`, `IndexedDB`, `fetch`, Axios, APIs |
| **Navegación** | Renderizado condicional por estado en `App.jsx` | `react-router-dom` o cualquier router basado en URL |

---

## 7. Entregables por Página en Figma

Cada fase del SDLC mantiene sincronizada su página correspondiente en el archivo maestro de Figma para trazabilidad y sustentación:

| Fase | Página en Figma | Entregable visual |
| :--- | :--- | :--- |
| **Fase 1** | `01 - Discovery y Flujo` | Mapa de dolores de *Ferretería El Constructor*, flujo general y auditoría de los 5 HTML base. |
| **Fase 2** | `02 - Requisitos y Arquitectura Info` | Mapa de `HU-01` a `HU-06`, arquitectura de los 13 componentes, reglas de estado/KPIs y diccionario de campos. |
| **Fase 3** | `03 - Wireframes y Estructura` | Wireframes de baja/media fidelidad para vistas y modales alineados a Tailwind CSS. |
| **Fase 4** | `04 - UI Kit y Design System` | Tokens de color, tipografías (`Manrope` / `Inter`), badges, inputs y set de íconos `lucide-react`. |
| **Fase 5** | `05 - Prototipo Interactivo` | Flujos navegables: CRUD de productos, ajuste rápido (`-1`/`+1`), modal de ajuste → Kardex y eliminación. |
| **Fase 6** | `06 - QA Visual y Estados` | Capturas de estados borde (vacío, error de validación, stock bajo, agotado), responsive y checklist de accesibilidad. |
| **Fase 7** | `07 - Sustentación y Backlog` | Presentación ejecutiva de cierre, métricas, demo guiada y backlog futuro (Phase 2+). |

---

## 8. Estructura del Repositorio

```text
sistema-inventario-adso/
├── index.html                     # Entrada HTML con Google Fonts (Inter y Manrope)
├── package.json                   # Dependencias: react, react-dom, lucide-react, vite, tailwindcss
├── vite.config.js                 # Configuración de Vite + React + @tailwindcss/vite
├── PLAN.md                        # Plan maestro SDLC, reglas de clase, trazabilidad y bitácora
├── README.md                      # Documentación general y guía de exposición del proyecto
├── files.zip                      # Archivo comprimido original con prototipos de Figma (intacto)
├── .gitignore                     # Exclusiones de node_modules, dist, builds y temporales
├── src/                           # Código fuente React en JavaScript puro
│   ├── main.jsx                   # Punto de montaje React
│   ├── index.css                  # Tailwind CSS v4 + tipografías y foco accesible
│   ├── App.jsx                    # Orquestador global (único dueño de useState y flujos)
│   ├── data/
│   │   └── productos.js           # 9 categorías, 6 unidades, 12 productos y 10 movimientos iniciales
│   ├── utils/
│   │   └── inventario.js          # Cálculos de estado, KPIs, moneda COP y formato Kardex
│   └── components/
│       ├── Navbar.jsx             # Barra superior con contadores y pestaña Guía Expo
│       ├── Hero.jsx               # Encabezado contextual reutilizable
│       ├── Inicio.jsx             # Dashboard KPIs, banner de alertas, filtros y tabla
│       ├── BuscadorFiltro.jsx     # Búsqueda, selector de categoría y chips de estado
│       ├── ProductoTabla.jsx      # Tabla con valorización, ajuste rápido (-1/+1) y paginación
│       ├── Alertas.jsx            # Vista priorizada de productos críticos
│       ├── AlertaItem.jsx         # Tarjeta individual con déficit y acceso directo a reposición
│       ├── Kardex.jsx             # Historial de movimientos con filtros por texto/fecha/tipo
│       ├── ProductoForm.jsx       # Formulario modal controlado (crear / editar) con validaciones
│       ├── ModalAjusteStock.jsx   # Modal de Entrada / Salida / Merma / Ajuste manual
│       ├── ModalEliminarProducto.jsx # Confirmación destructiva accesible (role="alertdialog")
│       ├── GuiaExposicion.jsx     # Vista interactiva de documentación y sustentación en vivo
│       └── Footer.jsx             # Pie institucional con resumen de sesión
├── figma_html/                    # Los 5 prototipos HTML auditados de Figma
│   ├── dashboard-inventario.html
│   ├── formulario-producto.html
│   ├── kardex-movimientos.html
│   ├── modal-ajuste-stock.html
│   └── modal-eliminar-producto.html
└── plan/                          # Documentación detallada fase por fase (01 a 07)
```

---

## 9. Cómo Ejecutar el Proyecto y Visualizar los Prototipos

### Opción A: Ejecutar la Aplicación React + Vite (Disponible ahora)
```bash
# 1. Instalar dependencias (si aún no se han instalado)
npm install

# 2. Levantar el servidor local de desarrollo Vite
npm run dev

# 3. Generar compilación de producción
npm run build
```

### Opción B: Visualizar los prototipos estáticos originales (`figma_html/`)
Para comparar la app React contra el diseño base exportado de Figma, abre cualquiera de los HTML directamente en tu navegador:
- [`figma_html/dashboard-inventario.html`](./figma_html/dashboard-inventario.html)
- [`figma_html/formulario-producto.html`](./figma_html/formulario-producto.html)
- [`figma_html/modal-ajuste-stock.html`](./figma_html/modal-ajuste-stock.html)
- [`figma_html/modal-eliminar-producto.html`](./figma_html/modal-eliminar-producto.html)
- [`figma_html/kardex-movimientos.html`](./figma_html/kardex-movimientos.html)

---

## 10. Guía Rápida para Exponer el Proyecto (Paso a Paso)

La aplicación incluye una pestaña interactiva llamada **`Guía Expo`** en la barra superior (`Navbar`) diseñada específicamente para sustentar el proyecto en vivo ante la instructora y tus compañeros:

1. **Contextualiza el problema (30 s):** Empieza en `Guía Expo` o `Inicio` explicando los 4 dolores de *Ferretería El Constructor* (quiebres de stock sin aviso, stock crítico oculto, cero trazabilidad Kardex y errores de captura).
2. **Muestra el método SDLC (30 s):** Enseña [`PLAN.md`](./PLAN.md) y los prototipos base de [`figma_html/`](./figma_html/) como punto de partida.
3. **Demuestra el flujo en vivo (2 min):**
   - Filtra por texto, categoría o chip de estado en **`Inicio`** y prueba los botones **`-1` / `+1`**.
   - Haz clic en el banner **"Ver productos por reponer"** para abrir **`Alertas`** y repón un producto agotado con **`ModalAjusteStock`**.
   - Pasa a **`Kardex`** para evidenciar que el movimiento quedó registrado automáticamente con fecha, responsable y stock final.
   - Abre **`+ Nuevo producto`** para mostrar las validaciones en línea (SKU único, campos `*`, cantidades no negativas).
4. **Explica la arquitectura React y reglas de clase (1 min):** Desde **`Guía Expo`**, muestra la paleta de colores de Figma, las métricas en vivo sincronizadas y confirma el cumplimiento del 100 % de las reglas (`useState` + `props` desde `App.jsx`, JS puro, Tailwind CSS y `lucide-react`, sin `useEffect`, sin `localStorage` y sin `react-router-dom`).

---

**Elaborado para:** Programa ADSO Ficha `3310115` — SENA CDMC · Instructora Paula Abad.
