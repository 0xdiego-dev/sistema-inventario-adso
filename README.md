<div align="center">

<img src="docs/banner.svg" alt="Sistema de Inventario — Ferretería El Constructor" width="100%" />

<br />

**Aplicación web frontend para la gestión de catálogo, control de existencias, alertas de reposición y registro de movimientos Kardex.**

<p>
  <img src="https://img.shields.io/badge/React-19.1.0-162B4D?style=flat-square&logo=react&logoColor=white" alt="React 19.1.0" />
  <img src="https://img.shields.io/badge/Vite-7.3.8-1E293B?style=flat-square&logo=vite&logoColor=white" alt="Vite 7.3.8" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4.1.7-0F766E?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4.1.7" />
  <img src="https://img.shields.io/badge/Lucide_React-0.511.0-475569?style=flat-square" alt="Lucide React" />
</p>

<p>
  <a href="https://0xdiego-dev.github.io/sistema-inventario-adso/">
    <img src="https://img.shields.io/badge/Abrir_aplicaci%C3%B3n-GitHub_Pages-0F766E?style=for-the-badge&logo=githubpages&logoColor=white" alt="Abrir aplicación desplegada en GitHub Pages" />
  </a>
</p>

<p>
  <a href="#funcionalidades">Funcionalidades</a> ·
  <a href="#arquitectura">Arquitectura</a> ·
  <a href="#flujo-e-interacción">Flujo e Interacción</a> ·
  <a href="#catálogo-de-vistas-y-datos">Vistas y Datos</a> ·
  <a href="#estructura">Estructura</a> ·
  <a href="#ejecución">Ejecución</a> ·
  <a href="docs/TESTING.md">Resultados de Pruebas</a>
</p>

</div>

---

## Funcionalidades

| Vista / Sección | Objetivo Funcional | Mecanismo en Cliente |
| :--- | :--- | :--- |
| **Portada** (`Portada.jsx`) | Pantalla de bienvenida con métricas globales en vivo y accesos directos | Renderizado condicional desde `App.jsx` conectado a KPIs calculados en memoria |
| **Inicio / Catálogo** (`Inicio.jsx`) | Tablero principal con KPIs, búsqueda, filtros y tabla paginada de productos | Filtrado reactivo por texto, categoría y estado; paginación de 10 ítems y ajuste rápido `±1` |
| **Alertas** (`Alertas.jsx`) | Monitoreo de productos con stock bajo o agotado respecto al mínimo | Cálculo de déficit, barra de progreso en CSS (`<progress>`) y apertura directa de ajuste |
| **Kardex** (`Kardex.jsx`) | Historial cronológico de entradas, salidas, mermas y ajustes de conteo | Registro automático en `movimientos` cada vez que cambia el `stockActual` de un producto |
| **Guía de Exposición** (`GuiaExposicion.jsx`) | Vista de apoyo con pasos guiados para presentar el funcionamiento del sistema | Acceso desde el pie de página (`Footer.jsx`) con tooltip informativo al pasar el cursor |
| **Modales CRUD** (`ProductoForm`, `ModalAjusteStock`, `ModalEliminarProducto`) | Alta, edición, ajuste de stock y eliminación confirmada | Validación de formulario en cliente (SKU único, enteros `>= 0`) y actualización de estado |

---

## Arquitectura

La aplicación opera como una SPA en React donde `App.jsx` centraliza el estado en memoria (`useState`) y distribuye datos y callbacks hacia las vistas y modales, apoyándose en utilidades puras y una hoja global de estilos.

```mermaid
flowchart LR
    HTML["Entrada HTML (index.html)"] --> Main["Punto de Montaje (src/main.jsx)"]
    Main --> App["Orquestador de Estado (src/App.jsx)"]
    Data["Catálogo Inicial (src/data/productos.js)"] --> App
    Utils["Cálculos y Fechas (src/utils/inventario.js)"] --> App

    App --> Nav["Navegación y Pie (Navbar.jsx / Footer.jsx)"]
    App --> Portada["Portada (Portada.jsx)"]
    App --> Inicio["Catálogo (Inicio.jsx / ProductoTabla.jsx)"]
    App --> Alertas["Alertas (Alertas.jsx / AlertaItem.jsx)"]
    App --> Kardex["Kardex (Kardex.jsx)"]
    App --> Modales["Modales (ProductoForm / Ajuste / Eliminar)"]

    CSS["Sistema de Estilos (src/styles/index.css)"] -.-> App
```

---

## Flujo e Interacción

### Secuencia de Ajuste de Stock y Registro en Kardex

```mermaid
sequenceDiagram
    actor Usuario
    participant UI as "ModalAjusteStock / Inicio"
    participant App as "Orquestador (src/App.jsx)"
    participant Util as "Reglas (src/utils/inventario.js)"

    Usuario->>UI: Selecciona tipo (Entrada/Salida/Merma/Ajuste) y cantidad
    UI->>App: Invoca handleConfirmarAjuste()
    App->>App: Valida entero >= 1 y stock suficiente en descuentos
    alt Validación fallida
        App-->>UI: Muestra mensaje de error en el modal
    else Validación correcta
        App->>Util: Solicita timestamp con obtenerFechaActualKardex()
        App->>App: Actualiza productos y agrega registro en movimientos
        App-->>UI: Cierra modal, refresca tabla/alertas y muestra notificación
    end
```

### Estados de Navegación en la Interfaz

```mermaid
stateDiagram-v2
    [*] --> portada: Carga inicial
    portada --> inicio: Clic en "Ir al inventario"
    portada --> alertas: Clic en "Ver alertas"
    inicio --> portada: Clic en logo o "Volver a portada"
    inicio --> alertas: Navegación Navbar
    inicio --> kardex: Navegación Navbar
    inicio --> guia: Navegación Navbar
    alertas --> inicio: Navegación Navbar
    kardex --> inicio: Navegación Navbar
    guia --> inicio: Navegación Navbar
```

---

## Catálogo de Vistas y Datos

| Vista / Componente | Elementos Interactivos | Validaciones o Reglas Aplicadas |
| :--- | :--- | :--- |
| `BuscadorFiltro.jsx` | Campo de búsqueda por nombre/SKU, selector de categoría y estado | Reinicia la paginación a la página `1` al modificar cualquier filtro |
| `ProductoTabla.jsx` | Botones `-1` / `+1`, editar, ajustar stock, eliminar y paginación | Impide decrementar por debajo de `0`; ordena según estado y catálogo |
| `ProductoForm.jsx` | Campos de SKU, nombre, categoría, unidad, precios y stocks | SKU obligatorio y único (insensible a mayúsculas); precios y stocks numéricos `>= 0` |
| `ModalAjusteStock.jsx` | Selector de tipo (`Entrada`, `Salida`, `Merma`, `Ajuste`), cantidad, responsable y motivo | Exige entero `>= 1`; bloquea salidas, mermas o restas mayores al `stockActual` |
| `ModalEliminarProducto.jsx` | Botón de confirmación y cancelación | Requiere confirmación explícita antes de remover el producto del estado |

<details>
<summary>Ver estructura de datos en cliente (extraída de <code>src/data/productos.js</code>)</summary>

```js
// Estructura de un producto en estado (PRODUCTOS_INICIALES)
{
  id: 'prod-001',
  sku: 'HER-0027',
  nombre: 'Martillo de carpintero 16 oz',
  categoria: 'Herramientas manuales',
  descripcion: 'Cabeza en acero forjado de alto carbono y mango ergonómico antideslizante.',
  precioCompra: 21000,
  precioUnitario: 34500,
  stockActual: 3,
  stockMinimo: 10,
  unidad: 'Unidad',
}

// Estructura de un movimiento en el Kardex (MOVIMIENTOS_INICIALES)
{
  id: 'mov-006',
  fecha: '2026-10-24 14:30',
  sku: 'HER-0012',
  productoNombre: 'Taladro percutor 13 mm',
  tipo: 'Entrada',
  cantidad: 10,
  stockAnterior: 4,
  stockNuevo: 14,
  responsable: 'Laura Restrepo',
  motivo: 'Reposición mensual herramienta eléctrica',
}
```

</details>

---

## Estructura

```text
sistema_inventario/
├── docs/
│   ├── banner.svg                     # Banner SVG minimalista del repositorio
│   └── TESTING.md                     # Reporte de resultados de pruebas unitarias, integración y E2E
├── public/
│   └── favicon.svg                    # Favicon institucional en formato SVG
├── src/
│   ├── assets/
│   │   └── logo.svg                   # Logotipo de Ferretería El Constructor
│   ├── components/
│   │   ├── AlertaItem.jsx             # Tarjeta individual de alerta con barra de nivel
│   │   ├── Alertas.jsx                # Vista de productos agotados y con stock bajo
│   │   ├── BuscadorFiltro.jsx         # Barra de búsqueda y filtros por categoría/estado
│   │   ├── Footer.jsx                 # Pie de página institucional
│   │   ├── GuiaExposicion.jsx         # Guía interactiva de presentación del sistema
│   │   ├── Hero.jsx                   # Encabezado e indicadores KPI del tablero
│   │   ├── Inicio.jsx                 # Vista principal del catálogo de inventario
│   │   ├── Kardex.jsx                 # Tabla de historial de movimientos
│   │   ├── ModalAjusteStock.jsx       # Modal para registrar entradas, salidas y mermas
│   │   ├── ModalEliminarProducto.jsx  # Modal de confirmación de eliminación
│   │   ├── Navbar.jsx                 # Barra de navegación entre vistas
│   │   ├── Portada.jsx                # Pantalla inicial de bienvenida y resumen
│   │   ├── ProductoForm.jsx           # Modal para crear y editar productos
│   │   └── ProductoTabla.jsx          # Tabla paginada con acciones rápidas
│   ├── data/
│   │   └── productos.js               # Catálogo inicial, categorías, unidades y movimientos
│   ├── styles/
│   │   └── index.css                  # Tema Tailwind CSS v4, tokens base y estilos de portada
│   ├── utils/
│   │   └── inventario.js              # Cálculo de estado, KPIs, moneda COP y fecha Kardex
│   ├── App.jsx                        # Orquestador de estado global y enrutamiento de vistas
│   └── main.jsx                       # Punto de montaje de React en #root
├── index.html                         # Documento HTML5 base y carga de fuentes Google Fonts
├── package.json                       # Dependencias y scripts de Vite
└── vite.config.js                     # Configuración de Vite, Tailwind y base path
```

---

## Ejecución

1. **Instalar dependencias del proyecto:**
   ```bash
   npm install
   ```

2. **Iniciar el servidor de desarrollo local:**
   ```bash
   npm run dev
   ```

3. **Abrir en el navegador:**
   Ingresa a la URL local que muestra Vite en consola (por defecto `http://localhost:5173/`).

4. **Generar compilación de producción (opcional):**
   ```bash
   npm run build
   npm run preview
   ```

> [!NOTE]
> Todos los datos iniciales provienen de `src/data/productos.js` (30 productos distribuidos en 9 categorías y movimientos iniciales del Kardex) y se gestionan en memoria durante la sesión del navegador. Al recargar la página se restablece el estado inicial.

> [!TIP]
> Para probar rápidamente el flujo completo, navega desde la portada hacia **Alertas**, ejecuta un ajuste de entrada sobre un producto agotado y verifica el registro automático en la pestaña **Kardex**. Consulta el detalle de verificación en [Resultados de Pruebas](docs/TESTING.md).
